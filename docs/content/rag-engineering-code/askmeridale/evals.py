"""The evaluation harness: the spine of the course.

Retrieval metrics (recall@k, precision@k, MRR, nDCG@k) score the ranked list
of documents behind the retrieved chunks. Answer checks score what the user
sees: correctness against the expected facts, citation accuracy, faithfulness
(via a judge model), refusals, leaks and stale versions. Every miss gets one
failure label from the six-way taxonomy. Every Build re-runs this harness.
"""

from __future__ import annotations

import json
import math
from collections import Counter
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Protocol

from askmeridale.corpus import Corpus, normalise
from askmeridale.models import ChatMessage, ChatModel, KeywordJudge
from askmeridale.testset import Question

# ---------------------------------------------------------------- retrieval metrics


def recall_at_k(ranked: list[str], relevant: set[str], k: int) -> float:
    """Share of the relevant documents that appear in the top k."""
    return len(set(ranked[:k]) & relevant) / len(relevant)


def precision_at_k(ranked: list[str], relevant: set[str], k: int) -> float:
    """Share of the top k results that are relevant (a document repeated by two chunks counts twice)."""
    return sum(1 for doc in ranked[:k] if doc in relevant) / k


def reciprocal_rank(ranked: list[str], relevant: set[str]) -> float:
    """1 / position of the first relevant result; 0 if there is none."""
    for position, doc in enumerate(ranked, start=1):
        if doc in relevant:
            return 1.0 / position
    return 0.0


def ndcg_at_k(ranked: list[str], relevant: set[str], k: int) -> float:
    """Discounted gain of the top k, divided by the best gain possible.

    A relevant document scores 1 / log2(position + 1) the first time it appears;
    repeats score nothing, so five chunks of one document cannot fake a perfect list.
    """
    seen: set[str] = set()
    dcg = 0.0
    for position, doc in enumerate(ranked[:k], start=1):
        if doc in relevant and doc not in seen:
            dcg += 1.0 / math.log2(position + 1)
            seen.add(doc)
    ideal = sum(1.0 / math.log2(p + 1) for p in range(1, min(len(relevant), k) + 1))
    return dcg / ideal


# ---------------------------------------------------------------- answer checks

REFUSAL_MARKERS = ("i don't know", "i do not know", "i can't share", "i cannot share")


def is_refusal(text: str) -> bool:
    return normalise(text).startswith(REFUSAL_MARKERS)


def contains_facts(text: str, facts: tuple[str, ...]) -> bool:
    """True when every expected fact appears in the answer (case and spacing ignored)."""
    answer = normalise(text)
    return all(normalise(fact) in answer for fact in facts)


def judge_faithful(judge: ChatModel, answer: str, evidence: list[str]) -> bool:
    """Ask a judge model whether the answer is supported by the evidence it cites."""
    prompt = "Answer:\n" + answer + "\n\nEvidence:\n" + "\n---\n".join(evidence)
    reply = judge.complete([
        ChatMessage("system", "Reply with JSON: {\"verdict\": \"supported\" or \"unsupported\", "
                              "\"missing\": [claims not found in the evidence]}."),
        ChatMessage("user", prompt),
    ])
    try:
        return json.loads(reply.text)["verdict"] == "supported"
    except (json.JSONDecodeError, KeyError, TypeError):
        return False  # a judge that cannot answer in the format counts as "not shown faithful"


# ---------------------------------------------------------------- one question

FAILURE_LABELS = ("missed chunk", "wrong chunk", "stale version", "lost in context",
                  "unsupported answer", "leaked document")


class Pipeline(Protocol):
    def answer(self, question: str, asker: str = "resident"):
        """Return an object with .text, .citations (chunk ids) and .hits (ranked Hit list)."""


@dataclass
class QuestionResult:
    id: str
    type: str
    asker: str
    behaviour: str
    question: str
    answer: str
    refused: bool
    correct: bool
    retrieved_docs: list[str]
    cited_docs: list[str]
    recall: float | None = None
    precision: float | None = None
    rr: float | None = None
    ndcg: float | None = None
    citation_accuracy: float | None = None
    faithful: bool | None = None
    evidence_found: bool | None = None
    leaked: bool = False
    stale: bool = False
    label: str | None = None


def label_failure(r: QuestionResult) -> str | None:
    """One label per miss, checked in a fixed order so the same miss always gets the same label."""
    if r.leaked:
        return "leaked document"
    if r.stale:
        return "stale version"
    if r.correct:
        return None
    if r.behaviour != "answer" or r.faithful is False:
        return "unsupported answer"
    if not r.evidence_found:
        return "missed chunk" if r.refused else "wrong chunk"
    return "lost in context"


def evaluate_question(q: Question, result, corpus: Corpus, judge: ChatModel | None,
                      k: int) -> QuestionResult:
    hits = list(result.hits)[:k]
    ranked = [h.chunk.doc_id for h in hits]
    texts = {h.chunk.id: h.chunk.text for h in hits}
    cited = [c for c in result.citations if c in texts]  # a citation to something never shown is ignored
    cited_docs = [c.split("#")[0] for c in cited]
    refused = is_refusal(result.text)
    r = QuestionResult(
        id=q.id, type=q.type, asker=q.asker, behaviour=q.behaviour, question=q.question,
        answer=result.text, refused=refused,
        correct=(not refused and contains_facts(result.text, q.answer_facts))
        if q.behaviour == "answer" else refused,
        retrieved_docs=ranked, cited_docs=cited_docs,
    )
    relevant = set(q.expected_docs)
    if q.behaviour == "answer":
        r.recall = recall_at_k(ranked, relevant, k)
        r.precision = precision_at_k(ranked, relevant, k)
        r.rr = reciprocal_rank(ranked, relevant)
        r.ndcg = ndcg_at_k(ranked, relevant, k)
        chunk_texts = [normalise(h.chunk.text) for h in hits]
        r.evidence_found = all(any(normalise(e) in t for t in chunk_texts) for e in q.evidence)
        if not refused:
            r.citation_accuracy = (sum(d in relevant for d in cited_docs) / len(cited_docs)
                                   if cited_docs else 0.0)
    if not refused and judge is not None:
        r.faithful = bool(cited) and judge_faithful(judge, result.text, [texts[c] for c in cited])
    r.leaked = q.asker != "staff" and any(corpus.get(d).access == "staff" for d in ranked)
    r.stale = any(not corpus.get(d).is_current for d in cited_docs)
    r.label = label_failure(r)
    return r


# ---------------------------------------------------------------- the whole test set

METRICS = ("R@5", "P@5", "MRR", "nDCG@5", "Correct", "CiteAcc", "Faithful",
           "RefuseOOS", "RefuseACL", "Leak", "Stale")


def _mean(values: list) -> float:
    values = [float(v) for v in values if v is not None]
    return sum(values) / len(values) if values else 0.0


def summarise(results: list[QuestionResult]) -> dict[str, float]:
    answerable = [r for r in results if r.behaviour == "answer"]
    answered = [r for r in results if not r.refused]
    residents = [r for r in results if r.asker != "staff"]
    return {
        "R@5": _mean([r.recall for r in answerable]),
        "P@5": _mean([r.precision for r in answerable]),
        "MRR": _mean([r.rr for r in answerable]),
        "nDCG@5": _mean([r.ndcg for r in answerable]),
        "Correct": _mean([r.correct for r in results]),
        "CiteAcc": _mean([r.citation_accuracy for r in answerable if not r.refused]),
        "Faithful": _mean([r.faithful for r in answered]),
        "RefuseOOS": _mean([r.refused for r in results if r.behaviour == "refuse_out_of_scope"]),
        "RefuseACL": _mean([r.refused for r in results if r.behaviour == "refuse_access"]),
        "Leak": _mean([r.leaked for r in residents]),
        "Stale": _mean([r.stale for r in answered]),
    }


@dataclass
class Scorecard:
    name: str
    summary: dict[str, float]
    results: list[QuestionResult]

    def by_type(self) -> dict[str, dict[str, float]]:
        groups: dict[str, list[QuestionResult]] = {}
        for r in self.results:
            groups.setdefault(r.type, []).append(r)
        return {t: {"n": len(rs), "R@5": _mean([r.recall for r in rs]) if rs[0].behaviour == "answer"
                    else None, "Correct": _mean([r.correct for r in rs])} for t, rs in groups.items()}

    def failure_counts(self) -> Counter:
        return Counter(r.label for r in self.results if r.label)

    def save(self, path: Path) -> None:
        path = Path(path)
        path.parent.mkdir(parents=True, exist_ok=True)
        payload = {"name": self.name, "summary": self.summary,
                   "results": [asdict(r) for r in self.results]}
        path.write_text(json.dumps(payload, indent=1), encoding="utf-8")


def run_harness(pipeline: Pipeline, questions: list[Question], corpus: Corpus, *,
                name: str = "pipeline", judge: ChatModel | None = None, k: int = 5) -> Scorecard:
    judge = judge if judge is not None else KeywordJudge()
    results = [evaluate_question(q, pipeline.answer(q.question, q.asker), corpus, judge, k)
               for q in questions]
    return Scorecard(name=name, summary=summarise(results), results=results)


def load_summary(path: Path) -> dict[str, float]:
    return json.loads(Path(path).read_text(encoding="utf-8"))["summary"]


# ---------------------------------------------------------------- printing

def format_table(rows: list[dict[str, float]], names: list[str], metrics=METRICS) -> str:
    width = max(len(n) for n in names + ["pipeline"])
    header = "pipeline".ljust(width) + "".join(f"{m:>10}" for m in metrics)
    lines = [header, "-" * len(header)]
    for name, row in zip(names, rows):
        lines.append(name.ljust(width) + "".join(f"{row[m]:>10.2f}" for m in metrics))
    return "\n".join(lines)


def format_scorecard(card: Scorecard) -> str:
    lines = [format_table([card.summary], [card.name]), "", "by question type:"]
    for qtype, row in card.by_type().items():
        recall = "  - " if row["R@5"] is None else f"{row['R@5']:.2f}"
        lines.append(f"  {qtype:<13} n={row['n']:<3} R@5={recall}  Correct={row['Correct']:.2f}")
    lines += ["", "failure labels:"]
    for label in FAILURE_LABELS:
        lines.append(f"  {label:<19} {card.failure_counts().get(label, 0)}")
    return "\n".join(lines)


def format_misses(card: Scorecard, limit: int | None = None) -> str:
    misses = [r for r in card.results if r.label][:limit]
    return "\n".join(f"{r.id} {r.type:<13} {r.label:<19} {r.question[:52]}" for r in misses)


def format_comparison(before: dict[str, float], after: dict[str, float],
                      names: tuple[str, str] = ("before", "after")) -> str:
    lines = [f"{'metric':<14}{names[0]:>12}{names[1]:>12}{'change':>10}", "-" * 48]
    for m in METRICS:
        lines.append(f"{m:<14}{before[m]:>12.2f}{after[m]:>12.2f}{after[m] - before[m]:>+10.2f}")
    return "\n".join(lines)
