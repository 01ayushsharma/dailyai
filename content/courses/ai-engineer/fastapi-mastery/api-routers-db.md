As an API grows, a single file of routes becomes hard to manage, and data needs to survive restarts. In this lesson you will group routes with `APIRouter`, share resources through dependency injection with `Depends`, and persist data in SQLite using SQLModel.

## Dependencies with Depends

A dependency is a function FastAPI calls before your route, passing in the result. Use it to share sessions, the current user, settings or clients.

- FastAPI resolves dependencies per request and caches them within that request.
- A dependency that uses `yield` runs set-up code before the route and clean-up code after the response, which is ideal for opening and closing a session.
- In tests you can swap any dependency with `app.dependency_overrides`.

Wrapping the type and the dependency in an `Annotated` alias keeps route signatures short.

## Routers and SQLModel together

SQLModel combines a Pydantic model and a SQLAlchemy table in one class. Install it with `uv add sqlmodel`. The example below is one file for readability; in a project, the model and session would live in `database.py` and the router in `routers/notes.py`.

```python
from typing import Annotated
from fastapi import APIRouter, Depends, FastAPI, HTTPException
from sqlmodel import Field, Session, SQLModel, create_engine, select

engine = create_engine("sqlite:///notes.db", connect_args={"check_same_thread": False})

class Note(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    title: str = Field(index=True)

def get_session():
    with Session(engine) as session:
        yield session

SessionDep = Annotated[Session, Depends(get_session)]
router = APIRouter(prefix="/notes", tags=["notes"])

@router.post("", status_code=201)
def create_note(note: Note, session: SessionDep) -> Note:
    session.add(note)
    session.commit()
    session.refresh(note)
    return note

@router.get("")
def list_notes(session: SessionDep, limit: int = 20) -> list[Note]:
    return list(session.exec(select(Note).limit(limit)).all())

SQLModel.metadata.create_all(engine)
app = FastAPI()
app.include_router(router)
```

How it fits together:

- `create_all` creates any missing tables when the app starts.
- `get_session` opens one session per request and closes it afterwards.
- `include_router` mounts every route under `/notes` and groups them under a "notes" tag in `/docs`.
- `check_same_thread=False` is needed because FastAPI may use a session on a different thread from the one that created the connection.

## Common mistakes

- Creating a global session shared by every request. Sessions are not thread-safe; always create one per request.
- Accepting the table model directly for public writes. Clients could set `id`. In larger apps, use a separate `NoteCreate` model without `id`.
- Forgetting `session.commit()`, so nothing is saved.

## Practice

Add `GET /notes/{note_id}` to the router, returning 404 if the note does not exist.

**Solution**

```python
@router.get("/{note_id}")
def read_note(note_id: int, session: SessionDep) -> Note:
    note = session.get(Note, note_id)
    if note is None:
        raise HTTPException(status_code=404, detail="Note not found")
    return note
```

## Key takeaways

- `Depends` injects shared resources; `yield` dependencies handle clean-up.
- `APIRouter` groups related routes with a shared prefix and tags.
- SQLModel models are both validation schemas and database tables.
- Create one session per request and commit explicitly.
