An AI editor is only as good as the context you give it. In this lesson you will set up a small Flask app that the rest of this module builds on, feed Cursor the right context with @-mentions and rules files, and prompt and debug in a way that produces reviewable changes.

## The running example

Throughout this module we use a tiny task API. Save it as `app.py`, install Flask, and run it with `flask --app app run`.

```python
from flask import Flask, abort, jsonify, request

app = Flask(__name__)
TASKS: dict[int, dict] = {}


@app.post("/tasks")
def create_task():
    title = str((request.get_json(silent=True) or {}).get("title", "")).strip()
    if not title:
        abort(400, description="title is required")
    task_id = len(TASKS) + 1
    TASKS[task_id] = {"id": task_id, "title": title, "done": False}
    return jsonify(TASKS[task_id]), 201
```

It works, and it hides a bug we will find later.

## Giving Cursor context

Chat and agent features answer from what is in their context window. By default that is your open file plus whatever codebase search finds, which may not be what you meant. Be explicit.

- **@-mention files and folders** - `@app.py` attaches that content directly.
- **@-mention docs** - Cursor can index external documentation, such as the Flask docs, so answers follow the current version rather than the model's memory.
- **@-mention symbols, the web or your Git diff** where your version offers them.
- **Keep it small** - two or three relevant files beat the whole repository, which dilutes attention.

Menu names and @-options change between versions, so check the current docs if something looks different.

## Rules files

Rules are persistent instructions added to prompts automatically. Current versions read them from `.cursor/rules/` (older projects used one `.cursorrules` file), and a rule can apply always or only to matching files.

```text
---
description: Python and Flask conventions
globs: ["**/*.py"]
---
- Python 3.11+, type hints on all functions.
- Routes return jsonify(...) with an explicit status code.
- Use pytest; read secrets from environment variables only.
```

Commit rules to the repository so the team shares them, and keep them short and concrete.

## Prompting the editor well

Good editor prompts read like good tickets: a **goal**, **constraints** (files to touch or avoid) and **acceptance** criteria, ideally a test.

Weak: "improve the tasks API". Strong: "In @app.py add `DELETE /tasks/<id>` returning 204, or 404 if missing. Do not change existing routes."

## Debugging with AI

Ask for a diagnosis before a fix. Paste the traceback or failing request, @-mention the file, and ask "explain the likely cause before changing anything". Judging an explanation is far easier than judging a silent patch.

Try it: after adding delete, create three tasks, delete task 2, then create another. The new task gets ID 3 and overwrites an existing one, because `len(TASKS) + 1` reuses IDs. A good diagnosis points straight at that line.

## Common mistakes

- Accepting a large diff without reading it. You remain the author of every line.
- Letting rules drift out of date, so the editor follows conventions you abandoned.
- Replying "still broken" instead of supplying the new error output.

## Practice

Write a prompt asking Cursor to fix the ID bug safely.

**Solution**

```text
In @app.py, IDs come from len(TASKS) + 1, which reuses IDs after a delete.
Explain the fix first, then use a module-level itertools.count() instead.
Add a pytest case proving IDs stay unique after a delete.
```

## Key takeaways

- Attach the specific files and docs that matter; less is often more.
- Rules files in the repo give persistent, shared instructions.
- Prompt with goal, constraints and acceptance criteria.
- Ask for a diagnosis before a fix, and read every diff.
