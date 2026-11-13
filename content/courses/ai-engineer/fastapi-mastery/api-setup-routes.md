FastAPI turns ordinary typed Python functions into a documented web API. In this lesson you will set up a project with uv, run a development server, and read values from the URL using path and query parameters that FastAPI validates for you.

## Setting up with uv

uv is a fast project manager: it creates the virtual environment, records dependencies in `pyproject.toml` and pins them in `uv.lock`.

```bash
uv init notes-api
cd notes-api
uv add "fastapi[standard]"
uv run fastapi dev main.py
```

The `standard` extra adds Uvicorn and the `fastapi` CLI. `fastapi dev` reloads on save; production uses `fastapi run`.

## Your first routes

Replace the generated `main.py`. Each route returns JSON.

```python
from fastapi import FastAPI

app = FastAPI(title="Notes API")

NOTES = {1: "Buy milk", 2: "Book dentist"}

@app.get("/notes/{note_id}")
def get_note(note_id: int) -> dict:
    return {"id": note_id, "text": NOTES.get(note_id)}

@app.get("/notes")
def list_notes(q: str | None = None, limit: int = 10) -> list[str]:
    items = [t for t in NOTES.values() if q is None or q.lower() in t.lower()]
    return items[:limit]
```

Try `/notes/1` and `/notes?q=milk&limit=5`.

## Path versus query parameters

FastAPI decides where each argument comes from by looking at the signature:

| Parameter | How FastAPI recognises it | Typical use |
|-----------|---------------------------|-------------|
| Path | Name appears in `{braces}` in the path | Identify one resource: `/notes/42` |
| Query | Simple type not in the path | Filter, sort, paginate: `?q=milk&limit=5` |
| Body | Pydantic model (next lesson) | Create or update data |

The type hint does real work. Requesting `/notes/abc` returns a 422 response explaining that `note_id` must be an integer - your function never runs. A query parameter with a default is optional; one without a default is required. `str | None = None` means "optional and may be missing".

### Adding constraints

Use `Annotated` with `Path` and `Query` to add limits and descriptions that also appear in the documentation:

```python
from typing import Annotated
from fastapi import Path, Query

@app.get("/pages/{page}")
def page(page: Annotated[int, Path(ge=1)], size: Annotated[int, Query(le=100)] = 20):
    return {"page": page, "size": size}
```

## Common mistakes

- **Route order.** Routes match in declaration order. If `/notes/{note_id}` comes before `/notes/latest`, the word `latest` is treated as an id and fails validation. Declare fixed paths first.

## Practice

Add a route `GET /notes/count` that returns the number of notes, and make sure it is not swallowed by `/notes/{note_id}`.

**Solution**

```python
@app.get("/notes/count")  # declare this above /notes/{note_id}
def count_notes() -> dict:
    return {"count": len(NOTES)}
```

## Key takeaways

- `uv add "fastapi[standard]"` and `uv run fastapi dev main.py` give you a reloading server in seconds.
- Names in `{braces}` are path parameters; other simple arguments are query parameters.
- Type hints drive validation, and invalid input returns 422 before your code runs.
- Declare fixed paths before parameterised ones.
