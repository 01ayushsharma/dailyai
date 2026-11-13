Once context and prompting are under control, Cursor can handle work spanning several files. In this lesson you will use agent mode to build a multi-file feature on the Flask task API, generate and check tests, use AI for review, documentation and Git, and set up rules and memory so the workflow scales to a team.

## Multi-file features with agent mode

Cursor's multi-file mode (historically called Composer, now usually the agent in the chat panel) can plan a change, edit several files, run commands and iterate on errors. Names vary between versions, but the workflow is stable:

1. **Plan first** - ask for a plan and the list of files to touch, and correct it before any code is written.
2. **Small steps** - "move storage into `store.py`", then "add a `done` filter to `GET /tasks`", not one giant request.
3. **Review each diff**, accept or reject hunks, and run the app.
4. **Commit at checkpoints** so a bad turn is cheap to undo.

Allow-list safe commands such as running tests, and keep anything destructive behind your confirmation.

## Generating tests

Tests are where AI help pays off most, because they are verifiable. This is the kind of output to aim for (it assumes the DELETE route and ID fix from the previous lesson):

```python
import pytest

from app import TASKS, app


@pytest.fixture
def client():
    TASKS.clear()
    with app.test_client() as c:
        yield c


def test_ids_unique_after_delete(client):
    ids = [client.post("/tasks", json={"title": t}).get_json()["id"] for t in "abc"]
    assert client.delete(f"/tasks/{ids[1]}").status_code == 204
    assert client.post("/tasks", json={"title": "d"}).get_json()["id"] not in ids
```

Generated tests often just assert what the code currently does, bugs included. Break the code briefly and confirm the test fails before you trust it.

## Review, documentation, Git and CI

- **Review** - before a pull request, @-mention your diff and ask for bugs, missing error handling and rule violations, listed by severity, with no edits. Treat AI review as a fast first pass, not a replacement for a human who knows the product.
- **Docs** - generate docstrings and a README endpoint section, then check examples against real responses.
- **Commits** - let Cursor draft a message from staged changes, then edit it to explain why.
- **CI** - ask the agent for a pipeline that installs dependencies and runs `pytest`, then read every step; generated workflows often pin old action versions or skip caching.

## Rules, memory and custom workflows

Each chat starts fresh, so lasting knowledge must live where the agent can read it.

- **Project rules** in `.cursor/rules/` hold conventions.
- **Memory files** (often called a memory bank) are short Markdown notes such as `docs/ai/context.md` and `docs/ai/progress.md`. A rule tells the agent to read them at the start of a task and update progress at the end.
- **Saved prompts** for repeated jobs, such as "add endpoint with tests", keep results consistent.

## Rolling out to a team

| Concern | Practical step |
|---|---|
| Code privacy | Agree required privacy settings and allowed repositories |
| Consistency | Commit shared rules and prompts |
| Quality | AI changes go through the same review and CI |
| Skills | Short pairing sessions on context, planning and review |

## Common mistakes

- One prompt for a whole feature, producing a 600-line diff nobody can review.
- Trusting generated tests you have never seen fail.
- Letting memory files go stale, so the agent works from an outdated picture.

## Practice

Write the first prompt you would give the agent to add `PATCH /tasks/<id>`.

**Solution**

```text
Plan only, no edits yet: add PATCH /tasks/<id> in @app.py to update title
and/or done, returning 200, 400 on invalid input or 404 if missing.
List files to change and the tests you will add.
```

## Key takeaways

- Plan, work in small steps, review each diff and commit at checkpoints.
- Generated tests count only once you have read them and seen them fail.
- AI review, docs and commit messages speed up routine work but need human judgement.
- Rules, memory files and shared prompts keep results consistent across a team.
