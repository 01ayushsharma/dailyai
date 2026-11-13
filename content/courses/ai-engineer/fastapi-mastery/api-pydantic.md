Most real endpoints receive JSON, not just URL values. In this lesson you will define request and response shapes with Pydantic, let FastAPI validate them, return the right status codes, and use the interactive documentation FastAPI generates for free.

## Pydantic models as request bodies

A Pydantic model describes the shape of the data. When a route parameter is typed as a model, FastAPI reads it from the JSON body, validates every field and hands you a typed object.

```python
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel, Field

app = FastAPI()
NOTES: dict[int, dict] = {}

class NoteIn(BaseModel):
    title: str = Field(min_length=1, max_length=100)
    body: str = ""
    priority: int = Field(default=3, ge=1, le=5)

class NoteOut(NoteIn):
    id: int

@app.post("/notes", response_model=NoteOut, status_code=status.HTTP_201_CREATED)
def create_note(note: NoteIn):
    note_id = len(NOTES) + 1
    NOTES[note_id] = note.model_dump()
    return {"id": note_id, **NOTES[note_id]}
```

Sending `{"title": "", "priority": 9}` returns 422 with a list of errors naming each field. Your function never sees bad data.

## Separate input and output models

Using `NoteIn` for requests and `NoteOut` for responses is a deliberate pattern:

- Clients cannot set server-owned fields such as `id` or timestamps.
- `response_model` filters the output, so internal fields (a password hash, for example) are never leaked even if you return them by accident.
- The docs show exactly what each side must send and will receive.

## Status codes

Return codes that tell the client what happened:

| Code | Meaning | When to use |
|------|---------|-------------|
| 200 | OK | Successful read or update |
| 201 | Created | A POST created a resource |
| 204 | No Content | Successful delete with no body |
| 404 | Not Found | The id does not exist |
| 422 | Unprocessable Entity | Validation failed (FastAPI sends this) |

Raise `HTTPException` for expected errors; FastAPI turns it into a JSON response with a `detail` field.

## Automatic documentation

FastAPI builds an OpenAPI schema from your type hints and models. Visit `/docs` for Swagger UI, where you can send real requests, or `/redoc` for a reference view. `Field` constraints, defaults and descriptions all appear there, so good models are also good documentation.

**Interview tip:** if asked why FastAPI is productive, the answer is that one source of truth - type hints - drives parsing, validation, editor support and documentation.

## Practice

Add a `DELETE /notes/{note_id}` route that returns 204 on success and 404 if the note is missing.

**Solution**

```python
@app.delete("/notes/{note_id}", status_code=204)
def delete_note(note_id: int) -> None:
    if NOTES.pop(note_id, None) is None:
        raise HTTPException(status_code=404, detail="Note not found")
```

## Key takeaways

- Typing a parameter as a Pydantic model makes FastAPI parse and validate the JSON body.
- Use separate input and output models, and `response_model` to control what leaves the API.
- Set `status_code` on the decorator and raise `HTTPException` for expected failures.
- `/docs` and `/redoc` are generated from your code and stay in sync automatically.
