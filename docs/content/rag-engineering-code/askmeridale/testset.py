"""The Ask Meridale test set: questions with gold sources, evidence and answers."""

from __future__ import annotations

import json
from dataclasses import dataclass
from pathlib import Path

from askmeridale.corpus import DATASET

QUESTION_TYPES = ("lookup", "table", "multi_hop", "out_of_scope", "outdated", "staff_only")
BEHAVIOURS = ("answer", "refuse_out_of_scope", "refuse_access")


@dataclass(frozen=True)
class Question:
    id: str
    type: str                       # one of QUESTION_TYPES
    asker: str                      # "resident" or "staff"
    question: str
    expected_docs: tuple[str, ...]  # gold source documents (all needed for multi-hop)
    evidence: tuple[str, ...]       # one passage copied from each gold document
    answer_facts: tuple[str, ...]   # strings a correct answer must contain
    behaviour: str                  # one of BEHAVIOURS


def load_test_set(path: Path | None = None) -> list[Question]:
    raw = json.loads(Path(path or DATASET / "testset.json").read_text(encoding="utf-8"))
    questions = []
    for item in raw:
        if item["type"] not in QUESTION_TYPES or item["behaviour"] not in BEHAVIOURS:
            raise ValueError(f"{item['id']}: unknown type or behaviour")
        questions.append(Question(
            id=item["id"], type=item["type"], asker=item["asker"], question=item["question"],
            expected_docs=tuple(item["expected_docs"]), evidence=tuple(item["evidence"]),
            answer_facts=tuple(item["answer_facts"]), behaviour=item["behaviour"],
        ))
    return questions
