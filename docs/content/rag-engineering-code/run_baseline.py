"""Run the module 1 baseline through the harness and print its scorecard.

Run from the project folder:  python run_baseline.py
"""

from askmeridale.corpus import load_corpus
from askmeridale.evals import format_misses, format_scorecard, run_harness
from askmeridale.pipeline import make_baseline
from askmeridale.testset import load_test_set

corpus = load_corpus()
questions = load_test_set()
card = run_harness(make_baseline(corpus), questions, corpus, name="m01-naive")
print(f"{len(corpus)} documents, {len(questions)} questions\n")
print(format_scorecard(card))
print("\nfirst 12 misses:")
print(format_misses(card, limit=12))
card.save("results/m01-naive.json")
