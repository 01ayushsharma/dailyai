# FastAPI Interview Cheat Sheet

Stack assumed: FastAPI 0.11x+, Pydantic v2, SQLAlchemy 2.0, Python 3.10+. All code uses current style: `Annotated[...]` parameters, Pydantic v2 (`model_dump`, `field_validator`) and `lifespan` instead of the deprecated `on_event`. Using the modern style is itself a signal to the interviewer.

## How to answer a concept question (4 beats)
1. **Define it in one sentence.** "Dependency injection in FastAPI is a way to declare what an endpoint needs, and FastAPI provides it."
2. **Explain why it exists.** "It removes repeated code for DB sessions and auth, and makes testing easy."
3. **Give a concrete example.** "A `get_db` dependency that yields a session and closes it after the request."
4. **Add one production note.** "In tests I swap it with `dependency_overrides` to use a test database." This separates you from people who only read the tutorial.

Tiers used below: **[1] must know** (asked almost every round), **[2] very likely**, **[3] likely for experienced roles**.

# Request Lifecycle and Why FastAPI Is Fast

## What happens to a request
```text
Client -> Uvicorn (ASGI) -> Middleware -> Routing -> Dependencies -> Pydantic validation
       -> Your endpoint -> response_model serialization -> Middleware -> Background tasks
```
Invalid input stops at validation and returns **422** before your function runs.

## Say this [1]
"FastAPI is a modern Python framework for building APIs. It is built on two libraries: Starlette for the web layer and Pydantic for data validation. It runs on ASGI servers like Uvicorn, so async is native and one process can handle many concurrent I/O-bound requests. It uses standard type hints to validate requests, serialize responses and generate OpenAPI docs automatically. So it is fast at runtime and fast to develop with."

## Points interviewers listen for
- **ASGI vs WSGI:** WSGI (Flask, classic Django) handles one request per worker thread; ASGI supports async, WebSockets and long-lived connections.
- **Performance:** among the fastest Python frameworks, in the same range as Node.js for I/O-bound work.
- **Type hints drive everything:** one declaration gives validation, editor autocomplete, conversion and docs.
- **Standards-based:** OpenAPI and JSON Schema, so clients and docs can be generated.
- Starlette = the ASGI toolkit FastAPI subclasses. Uvicorn = the ASGI server that actually runs the app.

```python
from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Hello World"}
```

```bash
pip install "fastapi[standard]"

fastapi dev main.py              # development, auto-reload
fastapi run main.py              # production mode

uvicorn main:app --reload        # the classic way
```
Docs are then live at `/docs` (Swagger UI) and `/redoc`.

## FastAPI vs Flask vs Django [1]
| | FastAPI | Flask | Django |
|---|---|---|---|
| Interface | ASGI, async native | WSGI (async partial) | WSGI + ASGI |
| Validation | Built in (Pydantic) | Extensions (Marshmallow) | Forms / DRF serializers |
| API docs | Automatic OpenAPI | Extensions | DRF + extensions |
| ORM / admin | Bring your own | Bring your own | Built in |
| Best for | APIs, microservices, ML serving | Small apps, prototypes | Full web apps, CMS, admin-heavy |

Say this: "I would pick FastAPI for API-first services where performance, async and data validation matter: microservices, ML model serving, backends for SPAs or mobile apps. Flask is minimal and flexible but needs extensions for validation and docs. Django is batteries-included, so I would choose it for a full web app with an admin panel and server-rendered pages."

Balance matters: say what FastAPI lacks (no built-in ORM, admin or auth system). Interviewers like candidates who know trade-offs.

## Automatic docs [1]
FastAPI builds an OpenAPI schema from routes, type hints and Pydantic models, served at `/openapi.json`. Swagger UI (`/docs`) and ReDoc (`/redoc`) render it. Frontend teams can generate typed clients from it, and docs never go stale because they come from the code that runs.

```python
from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(
    title="Bookstore API",
    version="1.0.0",
    description="Manage books and orders.",
)


class Book(BaseModel):
    title: str = Field(examples=["Clean Code"])
    price: float = Field(gt=0, examples=[499.0])


@app.post(
    "/books",
    tags=["books"],
    summary="Create a book",
    response_description="The created book",
    status_code=201,
)
async def create_book(book: Book):
    """Create a book. The price must be positive."""
    return book


@app.get("/legacy", deprecated=True, tags=["books"])
async def legacy():
    return {}
```

Disable docs in production with `FastAPI(docs_url=None, redoc_url=None, openapi_url=None)` driven by an env flag.

# Path, Query and Body Parameters

## Say this [1]
"FastAPI decides from the function signature. If the name appears in the route path, like `{item_id}`, it is a path parameter. If it is a simple type like int or str that is not in the path, it is a query parameter. If it is a Pydantic model, it is read from the request body. I add validation with `Path()` and `Query()`, such as minimum values or max length."

## Rules
- Path params identify a resource: `/users/42`. Query params filter or paginate: `?skip=0&limit=10`.
- A default value makes a query param optional; no default makes it required.
- Types are converted and validated: `/items/abc` for an `int` returns 422.
- Route order matters: declare `/users/me` before `/users/{user_id}`.
- Lists need `Query()` explicitly; otherwise FastAPI would treat them as body.

```python
from typing import Annotated

from fastapi import FastAPI, Path, Query

app = FastAPI()


@app.get("/items/{item_id}")
async def read_item(
    item_id: Annotated[int, Path(ge=1, description="The item ID")],
    q: Annotated[str | None, Query(max_length=50)] = None,
    skip: int = 0,
    limit: Annotated[int, Query(le=100)] = 10,
):
    return {"item_id": item_id, "q": q, "skip": skip, "limit": limit}
```


List query parameter:
```python
from typing import Annotated

from fastapi import FastAPI, Query

app = FastAPI()


# /items?tag=a&tag=b  ->  ["a", "b"]
@app.get("/items")
async def filter_items(tag: Annotated[list[str], Query()] = []):
    return {"tags": tag}
```

## Headers, cookies, forms and file uploads [2]
"FastAPI has a parameter function for each source: `Header`, `Cookie`, `Form` and `File`. `Header` converts underscores to hyphens, so `user_agent` reads the `User-Agent` header. For files I use `UploadFile`, which spools to a temporary file instead of holding everything in memory, and gives me the filename and content type. Forms and files need `python-multipart` installed."

```python
from typing import Annotated

from fastapi import FastAPI, File, Form, HTTPException, UploadFile

app = FastAPI()

ALLOWED = {"image/png", "image/jpeg"}
MAX_BYTES = 2 * 1024 * 1024


@app.post("/avatar")
async def upload_avatar(
    username: Annotated[str, Form()],
    file: UploadFile,
):
    if file.content_type not in ALLOWED:
        raise HTTPException(status_code=400, detail="Only PNG or JPEG")
    data = await file.read()
    if len(data) > MAX_BYTES:
        raise HTTPException(status_code=413, detail="File too large")
    return {"username": username, "filename": file.filename, "size": len(data)}


@app.post("/files")
async def upload_many(files: Annotated[list[UploadFile], File()]):
    return {"names": [f.filename for f in files]}
```

Note: `file.content_type` is client-supplied and can be spoofed; for real uploads also sniff the bytes, and enforce the size limit at the proxy so the body is not fully read first.


# Pydantic v2: Models, Validators, Response Models

## Request body [1]
"I define a Pydantic model describing the JSON shape and use it as a parameter type. FastAPI reads the body, validates types and constraints, converts it into a model instance, and returns a detailed 422 error if something is wrong, before my code runs. For partial updates I use `model_dump(exclude_unset=True)` so only the fields the client sent are changed."

- Fields with defaults are optional; without defaults they are required.
- Nested models and `list[Model]` work out of the box.
- v1 to v2: `.dict()` -> `.model_dump()`, `.json()` -> `.model_dump_json()`, `parse_obj()` -> `model_validate()`, `orm_mode` -> `ConfigDict(from_attributes=True)`.

```python
from fastapi import FastAPI, status
from pydantic import BaseModel, Field

app = FastAPI()


class Item(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    price: float = Field(gt=0)
    description: str | None = None
    tags: list[str] = []


@app.post("/items", status_code=status.HTTP_201_CREATED)
async def create_item(item: Item):
    total = item.price * 1.18
    return {**item.model_dump(), "price_with_tax": total}
```


PATCH (partial update). `exclude_unset` is the key detail: without it, unsent fields would overwrite data with None.
```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()


class ItemUpdate(BaseModel):
    name: str | None = None
    price: float | None = None


items = {1: {"name": "Pen", "price": 10.0}}


@app.patch("/items/{item_id}")
async def patch_item(item_id: int, update: ItemUpdate):
    if item_id not in items:
        raise HTTPException(status_code=404, detail="Item not found")
    changes = update.model_dump(exclude_unset=True)   # only sent fields
    items[item_id].update(changes)
    return items[item_id]
```
PUT replaces the whole resource; PATCH changes only the given fields.

## Validation: Field, field_validator, model_validator [2]
"Simple rules go in `Field`: `min_length`, `ge`, `pattern`. For custom logic on one field I use `field_validator`. When a rule involves several fields, like password and confirm password matching, I use `model_validator` in 'after' mode, which runs once the whole model is built. Any `ValueError` raised becomes a clear 422 response automatically."

- v1 to v2: `@validator` -> `@field_validator`, `@root_validator` -> `@model_validator`.
- Validators can transform values (strip, lowercase) by returning a modified value.
- `mode="before"` runs on raw input, before type conversion.
- Validation happens before your endpoint runs, right after dependencies resolve.

```python
from pydantic import BaseModel, Field, field_validator, model_validator


class SignUp(BaseModel):
    username: str = Field(min_length=3, max_length=20, pattern="^[a-z0-9_]+$")
    password: str = Field(min_length=8)
    confirm_password: str
    age: int = Field(ge=18, le=120)

    @field_validator("username")
    @classmethod
    def not_reserved(cls, v: str) -> str:
        if v in ("admin", "root"):
            raise ValueError("username is reserved")
        return v

    @field_validator("password")
    @classmethod
    def has_digit(cls, v: str) -> str:
        if not any(ch.isdigit() for ch in v):
            raise ValueError("password needs at least one digit")
        return v

    @model_validator(mode="after")
    def passwords_match(self):
        if self.password != self.confirm_password:
            raise ValueError("passwords do not match")
        return self
```


## Response models: hiding and shaping output [1]
"I use separate input and output schemas. The endpoint accepts `UserCreate`, which has a password, but declares `UserOut` as the response model. FastAPI filters the returned data through `UserOut`, so the password is dropped even if I accidentally return the whole object. It also documents the response shape in OpenAPI."

- Declare with `response_model=` or a return type annotation; `response_model` wins if both exist.
- `response_model_exclude_none=True` drops null fields; `response_model_exclude_unset=True` drops defaults that were not set.
- For ORM objects set `model_config = ConfigDict(from_attributes=True)`.
- Mention the inheritance pattern (Base -> Create / Update / Out). It shows you have structured real projects.

```python
from fastapi import FastAPI
from pydantic import BaseModel, EmailStr

app = FastAPI()


class UserBase(BaseModel):
    username: str
    email: EmailStr            # needs: pip install email-validator


class UserCreate(UserBase):
    password: str


class UserOut(UserBase):
    id: int


@app.post("/users", response_model=UserOut, status_code=201)
async def create_user(user: UserCreate):
    saved = {"id": 1, **user.model_dump()}   # includes password
    return saved                              # password filtered out
```


## Configuration with pydantic-settings [2]
"I define a `Settings` class with pydantic-settings. It reads environment variables and a `.env` file, validates types, and fails at startup if a required secret is missing. I expose it through a cached `get_settings` function so it is created once, and because it is a dependency I can override it in tests."

```python
# pip install pydantic-settings
from functools import lru_cache
from typing import Annotated

from fastapi import Depends, FastAPI
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    app_name: str = "My API"
    database_url: str               # required: startup fails if missing
    secret_key: str
    access_token_minutes: int = 30
    debug: bool = False


@lru_cache
def get_settings() -> Settings:
    return Settings()


app = FastAPI()


@app.get("/info")
async def info(settings: Annotated[Settings, Depends(get_settings)]):
    return {"app": settings.app_name, "debug": settings.debug}
```
Never commit `.env`; commit a `.env.example` with dummy values instead.

# async def vs def and Blocking Code

## Say this [1]
"An `async def` endpoint runs directly on the event loop, so it must only await non-blocking work. A normal `def` endpoint is run by FastAPI in a thread pool, so blocking code there does not freeze the server. My rule: if I use async libraries like httpx or asyncpg, I write `async def`. If I use blocking libraries like requests or a sync database driver, I write plain `def`. Calling `time.sleep` or `requests.get` inside `async def` blocks the whole event loop and every other request waits."

## Points
- Async helps **I/O-bound** work (DB, HTTP calls, files), not CPU-bound work.
- CPU-heavy tasks (image processing, ML training) go to a process pool or a task queue like Celery.
- Inside async code, wrap an unavoidable blocking call with `run_in_threadpool` or `asyncio.to_thread`.
- Dependencies follow the same rule: `def` dependencies also run in the thread pool.
- Is async always faster? No. For CPU-bound work or with blocking drivers it adds nothing, and can hurt if misused.

```python
import asyncio
import time

from fastapi import FastAPI

app = FastAPI()


@app.get("/bad")
async def bad():
    time.sleep(5)            # blocks the event loop: whole server stalls
    return {"ok": True}


@app.get("/ok-sync")
def ok_sync():
    time.sleep(5)            # runs in a thread pool: other requests fine
    return {"ok": True}


@app.get("/ok-async")
async def ok_async():
    await asyncio.sleep(5)   # non-blocking wait
    return {"ok": True}
```

Pattern: wrap the blocking call, `data = await run_in_threadpool(legacy_report, user_id)` (from `fastapi.concurrency`), or use an async client such as `httpx.AsyncClient`.

# Dependency Injection

## Say this [1]
"`Depends` lets an endpoint declare what it needs, such as a DB session, the current user or pagination params, and FastAPI calls that function and passes the result in. Dependencies can have their own dependencies, forming a tree, and a dependency that uses `yield` can run cleanup after the endpoint. It removes duplicated code, and in tests I replace any dependency using `app.dependency_overrides`."

- A dependency is any callable: function, async function or class.
- Results are cached per request: if two dependencies need `get_db`, it runs once (disable with `use_cache=False`).
- Apply to a whole router or app: `APIRouter(dependencies=[Depends(verify_key)])`.
- Use `Annotated` type aliases so you do not repeat `Depends(...)` everywhere.
- `Security` is `Depends` plus OAuth2 scopes.

```python
from typing import Annotated

from fastapi import Depends, FastAPI

app = FastAPI()


def pagination(skip: int = 0, limit: int = 20) -> dict:
    return {"skip": skip, "limit": min(limit, 100)}


PageDep = Annotated[dict, Depends(pagination)]


@app.get("/items")
async def list_items(page: PageDep):
    return {"page": page}


@app.get("/users")
async def list_users(page: PageDep):     # reused, no duplication
    return {"page": page}
```

`yield` and chained dependencies:
```python
from typing import Annotated

from fastapi import Depends, FastAPI, Header, HTTPException

app = FastAPI()


def get_db():
    db = {"connected": True}      # stand-in for a real session
    try:
        yield db                  # value given to the endpoint
    finally:
        db["connected"] = False   # cleanup


def get_current_user(
    db: Annotated[dict, Depends(get_db)],
    x_token: Annotated[str, Header()],
):
    if x_token != "secret":
        raise HTTPException(status_code=401, detail="Invalid token")
    return {"name": "alice"}


@app.get("/me")
async def me(user: Annotated[dict, Depends(get_current_user)]):
    return user
```

Class dependencies and router-level (global) dependencies. Class-based dependencies let you configure the check (like allowed roles) at declaration time.
```python
from typing import Annotated

from fastapi import APIRouter, Depends, FastAPI, Header, HTTPException


async def verify_api_key(x_api_key: Annotated[str, Header()]):
    if x_api_key != "my-key":
        raise HTTPException(status_code=403, detail="Forbidden")


class RoleChecker:
    def __init__(self, allowed: list[str]):
        self.allowed = allowed

    def __call__(self, x_role: Annotated[str, Header()]):
        if x_role not in self.allowed:
            raise HTTPException(status_code=403, detail="Not allowed")


admin_router = APIRouter(
    prefix="/admin",
    dependencies=[Depends(verify_api_key), Depends(RoleChecker(["admin"]))],
)


@admin_router.get("/stats")
async def stats():
    return {"users": 120}


app = FastAPI()
app.include_router(admin_router)
```

Testing hook: `app.dependency_overrides[get_db] = override_get_db` (see the testing chapter).

# Error Handling

## Say this [1]
"For expected errors I raise `HTTPException` with a status code and a detail message. Raising, not returning, stops execution even from inside a dependency. For domain errors I define my own exception classes and register an exception handler that turns them into a consistent JSON shape. I can also override the `RequestValidationError` handler to customise the default 422 format."

- Raise from anywhere in the call chain, including dependencies and service functions.
- `detail` can be a string, dict or list: anything JSON-serialisable.
- Never leak stack traces or internal messages; log them and return a generic 500.
- Invalid input returns **422 Unprocessable Entity**.

```python
from fastapi import FastAPI, HTTPException, status

app = FastAPI()

items = {"pen": 10}


@app.get("/items/{name}")
async def read_item(name: str):
    if name not in items:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Item '{name}' not found",
        )
    return {"name": name, "price": items[name]}
```

Custom exception handlers:
```python
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

app = FastAPI()


class InsufficientBalance(Exception):
    def __init__(self, needed: float):
        self.needed = needed


@app.exception_handler(InsufficientBalance)
async def balance_handler(request: Request, exc: InsufficientBalance):
    return JSONResponse(
        status_code=400,
        content={"error": "insufficient_balance", "needed": exc.needed},
    )


@app.exception_handler(RequestValidationError)
async def validation_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={"error": "validation_failed", "details": exc.errors()},
    )


@app.post("/pay")
async def pay(amount: float):
    balance = 50.0
    if amount > balance:
        raise InsufficientBalance(needed=amount - balance)
    return {"status": "paid"}
```

Caveat: `exc.errors()` can contain non-JSON-serialisable values (for example the exception object in `ctx`). If that bites, pass it through `fastapi.encoders.jsonable_encoder`.

# CRUD API and Status Codes

## Say this [1] (very common live-coding task)
"I will define a create schema and an output schema, then five routes: POST returns 201 Created, GET list and GET one return 200, PUT replaces, and DELETE returns 204 No Content. Missing resources raise 404. I will use the status constants rather than magic numbers so it is readable."

| Code | Use |
|---|---|
| 200 | read, update |
| 201 | created |
| 202 | accepted for async processing (queued job) |
| 204 | deleted, no body |
| 400 / 422 | bad request / validation failure |
| 401 / 403 | not authenticated / not allowed |
| 404 / 409 | not found / conflict (duplicate) |
| 429 | rate limited |

Use plural nouns for resources: `/books`, `/books/{id}`. Start in memory to show structure; say you would swap in a DB via a dependency.

```python
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel

app = FastAPI()


class BookIn(BaseModel):
    title: str
    author: str
    year: int


class BookOut(BookIn):
    id: int


books: dict[int, BookOut] = {}
next_id = 1


@app.post("/books", response_model=BookOut, status_code=status.HTTP_201_CREATED)
async def create_book(book: BookIn):
    global next_id
    new = BookOut(id=next_id, **book.model_dump())
    books[next_id] = new
    next_id += 1
    return new


@app.get("/books", response_model=list[BookOut])
async def list_books():
    return list(books.values())


@app.get("/books/{book_id}", response_model=BookOut)
async def get_book(book_id: int):
    if book_id not in books:
        raise HTTPException(status_code=404, detail="Book not found")
    return books[book_id]


@app.put("/books/{book_id}", response_model=BookOut)
async def update_book(book_id: int, book: BookIn):
    if book_id not in books:
        raise HTTPException(status_code=404, detail="Book not found")
    books[book_id] = BookOut(id=book_id, **book.model_dump())
    return books[book_id]


@app.delete("/books/{book_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_book(book_id: int):
    if book_id not in books:
        raise HTTPException(status_code=404, detail="Book not found")
    del books[book_id]
```
A 204 must have no body, so the delete function returns nothing. Follow-up "make it production-ready": database via dependency, auth, pagination, tests, routers.

## Pagination [3]
"For simple cases I use `limit` and `offset` query parameters with a maximum limit, and return the items with the total. For very large tables offset gets slow because the database still scans the skipped rows, so I switch to cursor pagination: the client sends the last seen ID and I query `WHERE id > cursor ORDER BY id LIMIT n`, which uses the index."

Limit/offset response: a generic `Page[T]` model (`items`, `total`, `limit`, `offset`) with `Query(ge=1, le=100)` on limit and `Query(ge=0)` on offset.


## API versioning [3]
"The most common approach is URL versioning: I mount routers under `/api/v1` and `/api/v2`. Old clients keep using v1 while new ones move to v2, and I mark old endpoints deprecated in the docs before removing them. Header-based versioning is cleaner in theory but harder to test and cache, so I prefer the URL."

Mount `APIRouter(prefix="/api/v1")` and `/api/v2` via `include_router`; mark old routes with `deprecated=True`.

# Authentication: OAuth2 + JWT

## Say this [2]
"The client posts username and password to a `/token` endpoint. I verify the password against a stored hash and return a signed JWT with the user ID in the `sub` claim and an expiry. Protected routes depend on `get_current_user`, which reads the Bearer token through `OAuth2PasswordBearer`, decodes and verifies it, and loads the user, raising 401 if anything fails. JWTs are stateless, so the server does not need a session store."

- Never store plain passwords; hash with Argon2 or bcrypt.
- Keep access tokens short-lived (15-30 min) and use refresh tokens for longer sessions.
- The secret key comes from environment settings, never from code.
- The login form needs `python-multipart` because OAuth2 sends form data.
- 401 = not authenticated. 403 = authenticated but not allowed.
- Frontend storage: an httpOnly cookie is safest against XSS.

```python
from datetime import datetime, timedelta, timezone
from typing import Annotated

import jwt
from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jwt.exceptions import InvalidTokenError

SECRET_KEY = "load-from-env"
ALGORITHM = "HS256"
ACCESS_MINUTES = 30

app = FastAPI()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

fake_users = {"alice": {"username": "alice", "hashed_password": "..."}}


def verify_password(plain: str, hashed: str) -> bool:
    return True   # see the hashing snippet below


def create_access_token(subject: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_MINUTES)
    payload = {"sub": subject, "exp": expire}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


@app.post("/token")
async def login(form: Annotated[OAuth2PasswordRequestForm, Depends()]):
    user = fake_users.get(form.username)
    if not user or not verify_password(form.password, user["hashed_password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return {"access_token": create_access_token(user["username"]),
            "token_type": "bearer"}


async def get_current_user(token: Annotated[str, Depends(oauth2_scheme)]):
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username = payload.get("sub")
    except InvalidTokenError:
        raise credentials_error
    user = fake_users.get(username)
    if user is None:
        raise credentials_error
    return user


CurrentUser = Annotated[dict, Depends(get_current_user)]


@app.get("/users/me")
async def read_me(user: CurrentUser):
    return {"username": user["username"]}
```
Uses PyJWT (`pip install pyjwt`), which the current FastAPI docs use.

Password hashing (Argon2 via pwdlib). passlib with bcrypt is the older common choice and fine to mention.
Argon2 via pwdlib: `PasswordHash.recommended()` then `.hash(plain)` and `.verify(plain, hashed)` (`pip install "pwdlib[argon2]"`).

Role-based access with a dependency factory (a function that returns a configured dependency):
```python
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException

app = FastAPI()


async def get_current_user() -> dict:
    return {"username": "alice", "role": "editor"}   # from the JWT in practice


def require_role(*roles: str):
    async def checker(user: Annotated[dict, Depends(get_current_user)]):
        if user["role"] not in roles:
            raise HTTPException(status_code=403, detail="Insufficient permissions")
        return user
    return checker


@app.delete("/posts/{post_id}")
async def delete_post(
    post_id: int,
    user: Annotated[dict, Depends(require_role("admin", "editor"))],
):
    return {"deleted": post_id, "by": user["username"]}
```

# Middleware, CORS and Security

## Say this [2]
"Middleware wraps every request and response: it runs before routing and after the endpoint returns. I use it for cross-cutting concerns like logging, timing, request IDs and CORS. CORS errors happen when a browser app on one origin calls an API on another; I fix it by adding `CORSMiddleware` with the exact frontend origins allowed, not a wildcard, especially when credentials are used."

- **Middleware vs dependency:** middleware runs for every request, including 404s; dependencies run only for routes that declare them and have access to parsed parameters.
- Middleware added last runs first (outermost).
- `allow_origins=["*"]` cannot be combined with `allow_credentials=True` (browsers reject it); list explicit origins.

```python
import time

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://myapp.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.middleware("http")
async def add_process_time(request: Request, call_next):
    start = time.perf_counter()
    response = await call_next(request)            # run the route
    elapsed = time.perf_counter() - start
    response.headers["X-Process-Time"] = f"{elapsed:.4f}"
    return response
```


## Security best practices [3]
"I cover it in layers. Transport: HTTPS only, behind a proxy. Identity: hashed passwords, short-lived JWTs, role checks through dependencies. Input: Pydantic validation and the ORM's parameterised queries to prevent SQL injection. Exposure: explicit CORS origins, trusted hosts, rate limiting, docs disabled in production, and no stack traces in responses. Secrets live in environment settings, never in code." Mention the OWASP API Top 10 by name.

Building blocks: `TrustedHostMiddleware(allowed_hosts=[...])`, `HTTPSRedirectMiddleware` (both in `fastapi.middleware.*`), plus a small middleware adding `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY` and `Strict-Transport-Security`.

## Rate limiting and caching [3]
"For rate limiting I use slowapi, which applies limits like '10 per minute' per client IP and returns 429 when exceeded. Across multiple instances the counters must live in Redis, not memory. For caching, I store expensive results in Redis with a TTL, using the request parameters as the key, and invalidate on writes."

Sketch: `Limiter(key_func=get_remote_address)`, `app.state.limiter = limiter`, register `_rate_limit_exceeded_handler` for `RateLimitExceeded`, decorate with `@limiter.limit("10/minute")` (the endpoint must take `request: Request`).



# Database with SQLAlchemy 2.0

## Say this [2]
"I create the engine and a session factory once, then a `get_db` dependency that opens a session, yields it to the endpoint, and closes it in a `finally` block: one session per request, always cleaned up. SQLAlchemy models map to tables, and separate Pydantic schemas validate input and shape output, using `from_attributes` so they can read ORM objects. For fully async apps I use `create_async_engine` with an async driver like asyncpg."

- Keep ORM models and Pydantic schemas separate: they have different jobs.
- Use Alembic for migrations; `create_all` is only for demos.
- Sync SQLAlchemy -> plain `def` routes. Async SQLAlchemy -> `async def` with `await`.
- SQLModel (by FastAPI's author) merges the ORM model and schema into one class.
- N+1 queries: eager loading with `selectinload` / `joinedload`.

```python
from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel, ConfigDict
from sqlalchemy import create_engine, select
from sqlalchemy.orm import (DeclarativeBase, Mapped, Session,
                            mapped_column, sessionmaker)

engine = create_engine("sqlite:///./app.db",
                       connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine, autoflush=False)


class Base(DeclarativeBase):
    pass


class UserDB(Base):
    __tablename__ = "users"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]
    email: Mapped[str] = mapped_column(unique=True)


Base.metadata.create_all(engine)


class UserCreate(BaseModel):
    name: str
    email: str


class UserOut(UserCreate):
    model_config = ConfigDict(from_attributes=True)
    id: int


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


SessionDep = Annotated[Session, Depends(get_db)]
app = FastAPI()


@app.post("/users", response_model=UserOut, status_code=201)
def create_user(user: UserCreate, db: SessionDep):
    db_user = UserDB(**user.model_dump())
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


@app.get("/users/{user_id}", response_model=UserOut)
def get_user(user_id: int, db: SessionDep):
    user = db.get(UserDB, user_id)
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@app.get("/users", response_model=list[UserOut])
def list_users(db: SessionDep, skip: int = 0, limit: int = 20):
    return db.scalars(select(UserDB).offset(skip).limit(limit)).all()
```

Async SQLAlchemy. `expire_on_commit=False` avoids lazy-load errors when reading attributes after commit.
```python
from typing import Annotated

from fastapi import Depends, FastAPI
from sqlalchemy import select
from sqlalchemy.ext.asyncio import (AsyncSession, async_sessionmaker,
                                    create_async_engine)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column

engine = create_async_engine("postgresql+asyncpg://user:pass@localhost/db",
                             pool_size=10, max_overflow=20)
AsyncSessionLocal = async_sessionmaker(engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


class Product(Base):
    __tablename__ = "products"
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str]


async def get_session():
    async with AsyncSessionLocal() as session:
        yield session


SessionDep = Annotated[AsyncSession, Depends(get_session)]
app = FastAPI()


@app.get("/products")
async def list_products(session: SessionDep):
    result = await session.execute(select(Product).limit(50))
    return [{"id": p.id, "name": p.name} for p in result.scalars()]
```

# Background Tasks, Lifespan and Streaming

## Background tasks [2]
"I add a `BackgroundTasks` parameter and call `add_task` with the function and its arguments. FastAPI sends the response first, then runs the task in the same process. It is great for light work like emails or logging. For heavy, long-running or must-not-fail jobs I use a real task queue like Celery or ARQ with Redis, because background tasks are lost if the process restarts and have no retries."

```python
from fastapi import BackgroundTasks, FastAPI

app = FastAPI()


def send_welcome_email(email: str, name: str):
    # slow SMTP call happens after the response
    print(f"Sending welcome email to {email} for {name}")


@app.post("/signup", status_code=201)
async def signup(email: str, name: str, background_tasks: BackgroundTasks):
    # ... save user ...
    background_tasks.add_task(send_welcome_email, email, name)
    return {"message": "Account created"}
```


## Lifespan: startup and shutdown [2]
"I use the `lifespan` parameter with an async context manager. Code before `yield` runs once at startup (loading a model, opening a DB pool or HTTP client) and code after `yield` runs at shutdown to clean up. It replaced `@app.on_event('startup')` and `'shutdown'`, which are deprecated, and keeps setup and teardown together in one place." Share one HTTP client: creating a client per request wastes connection pools.

```python
from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI, Request

ml_models = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    # startup
    ml_models["sentiment"] = lambda text: "positive" if "good" in text else "negative"
    app.state.http = httpx.AsyncClient(timeout=10)
    yield
    # shutdown
    await app.state.http.aclose()
    ml_models.clear()


app = FastAPI(lifespan=lifespan)


@app.get("/predict")
async def predict(text: str):
    return {"label": ml_models["sentiment"](text)}


@app.get("/proxy")
async def proxy(request: Request):
    r = await request.app.state.http.get("https://example.com")
    return {"status": r.status_code}
```

## Response types and streaming (LLM tokens) [3]
"By default FastAPI returns JSON, but I can return any Response class: `HTMLResponse`, `RedirectResponse`, `FileResponse` for downloads, or `StreamingResponse` for data produced gradually. For LLM output I stream from a generator using Server-Sent Events, so the user sees tokens as they arrive instead of waiting for the whole answer."

```python
import asyncio

from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()


async def token_stream(prompt: str):
    for word in f"Answer to {prompt} arrives word by word".split():
        await asyncio.sleep(0.2)
        yield f"data: {word}\n\n"          # SSE format


@app.get("/chat")
async def chat(prompt: str):
    return StreamingResponse(token_stream(prompt), media_type="text/event-stream")
```


## Serving ML / LLM models (pattern)
- Load the model once in `lifespan` (see above), not per request.
- Inference is usually CPU/GPU-bound: use plain `def` (thread pool) or a separate worker/process; do not block the event loop.
- Stream long generations with `StreamingResponse` and `text/event-stream`; async-call upstream LLM APIs with `httpx.AsyncClient`.
- Heavy or batch jobs: return 202 and a job id, process with Celery or ARQ.

## WebSockets [3]
"FastAPI supports WebSockets natively through Starlette. I accept the connection, then loop receiving and sending messages, and catch `WebSocketDisconnect` to clean up. For broadcasting I keep a connection manager with the list of active sockets. With several server instances I would use Redis pub/sub so a message reaches clients connected to any instance." WebSocket is two-way; SSE is one-way server to client and simpler for streaming updates.

```python
from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI()


class ConnectionManager:
    def __init__(self):
        self.active: list[WebSocket] = []

    async def connect(self, ws: WebSocket):
        await ws.accept()
        self.active.append(ws)

    def disconnect(self, ws: WebSocket):
        self.active.remove(ws)

    async def broadcast(self, message: str):
        for ws in self.active:
            await ws.send_text(message)


manager = ConnectionManager()


@app.websocket("/ws/{client_id}")
async def chat(websocket: WebSocket, client_id: str):
    await manager.connect(websocket)
    try:
        while True:
            text = await websocket.receive_text()
            await manager.broadcast(f"{client_id}: {text}")
    except WebSocketDisconnect:
        manager.disconnect(websocket)
        await manager.broadcast(f"{client_id} left")
```

# Project Structure, Testing and Deployment

## APIRouter and project structure [2]
"I split routes by feature using `APIRouter`, each with its own prefix and tags, and include them in `main.py`. I separate layers: routers handle HTTP, schemas are Pydantic models, models are ORM tables, services hold business logic, and core holds config and security. This keeps routes thin, makes business logic testable without HTTP, and lets a team work on features in parallel."

```python
# app/routers/users.py
from fastapi import APIRouter

router = APIRouter(prefix="/users", tags=["users"])


@router.get("/")
async def list_users():
    return []


@router.get("/{user_id}")
async def get_user(user_id: int):
    return {"id": user_id}


# app/main.py
from fastapi import FastAPI
from app.routers import users, items

app = FastAPI()
app.include_router(users.router, prefix="/api/v1")
app.include_router(items.router, prefix="/api/v1")
```

```text
app/
  main.py              # create app, include routers, lifespan
  core/
    config.py          # pydantic-settings
    security.py        # hashing, JWT
  db/
    session.py         # engine, get_db
    base.py
  models/              # SQLAlchemy tables
  schemas/             # Pydantic in/out models
  services/            # business logic (no HTTP here)
  routers/             # thin HTTP layer
    users.py
    items.py
  dependencies.py      # shared Depends
tests/
alembic/               # migrations
```

## Testing with TestClient and dependency overrides [2]
"I use `TestClient`, which calls the app in-process without a real server, with pytest. To isolate tests, I override dependencies: `app.dependency_overrides` maps the real `get_db` or `get_current_user` to a test version, like an in-memory SQLite session or a fake user. For async tests I use `httpx.AsyncClient` with `ASGITransport`."

```python
# test_main.py
from fastapi.testclient import TestClient

from main import app

client = TestClient(app)


def test_create_and_get_book():
    r = client.post("/books", json={"title": "DDD", "author": "Evans", "year": 2003})
    assert r.status_code == 201
    book_id = r.json()["id"]

    r = client.get(f"/books/{book_id}")
    assert r.status_code == 200
    assert r.json()["title"] == "DDD"


def test_missing_book_returns_404():
    r = client.get("/books/9999")
    assert r.status_code == 404


def test_invalid_body_returns_422():
    r = client.post("/books", json={"title": "No author"})
    assert r.status_code == 422
```

Override dependencies. Clear the overrides afterwards so they do not leak into other tests.
```python
import pytest
from fastapi.testclient import TestClient

from main import app, get_current_user, get_db


def fake_user():
    return {"username": "test-user", "role": "admin"}


def override_get_db():
    db = {"users": []}           # or an in-memory SQLite session
    yield db


@pytest.fixture
def client():
    app.dependency_overrides[get_current_user] = fake_user
    app.dependency_overrides[get_db] = override_get_db
    yield TestClient(app)
    app.dependency_overrides.clear()


def test_me(client):
    r = client.get("/users/me")
    assert r.json()["username"] == "test-user"
```
Do not name the helper `test_db`: pytest would collect it as a test.

Async tests use `httpx.AsyncClient(transport=ASGITransport(app=app), base_url="http://test")` with `@pytest.mark.anyio` (the anyio pytest plugin ships with anyio; you may need an `anyio_backend` fixture returning `"asyncio"`).
Note: `TestClient` does not run `lifespan` unless used as a context manager (`with TestClient(app) as client:`).

## Deployment [3]
"I run it with Uvicorn behind a reverse proxy like Nginx or a cloud load balancer that handles TLS. On a single VM I run several worker processes, roughly one per CPU core, using `fastapi run --workers` or Gunicorn with Uvicorn workers. In Kubernetes I usually run one worker per container and let Kubernetes scale the replicas. I package it in a slim Docker image, and install dependencies before copying the code so layers cache." Also mention: health check endpoint, structured logging, running migrations as a separate step.

```bash
# single machine, multiple processes
fastapi run app/main.py --workers 4

uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4

# gunicorn as process manager
gunicorn app.main:app -k uvicorn.workers.UvicornWorker -w 4 -b 0.0.0.0:8000

# behind a proxy, trust forwarded headers
uvicorn app.main:app --proxy-headers --forwarded-allow-ips="*"
```
`--forwarded-allow-ips="*"` trusts any client's forwarded headers; restrict it to your proxy's address in production.

```dockerfile
FROM python:3.12-slim

WORKDIR /code

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY ./app ./app

EXPOSE 80
CMD ["fastapi", "run", "app/main.py", "--port", "80"]
```
Copying `requirements.txt` first means code changes do not reinstall every package.

# Rapid-Fire Questions

## Fundamentals
1. **What is FastAPI built on?** Starlette (web layer, ASGI) and Pydantic (validation and serialization).
2. **What is ASGI?** The async successor to WSGI: supports async, WebSockets and long-lived connections.
3. **What is the default Uvicorn port?** 8000.
4. **Where are the interactive docs and OpenAPI schema served?** Swagger UI at /docs, ReDoc at /redoc, schema at /openapi.json.
5. **How do you disable docs in production?** Pass docs_url=None, redoc_url=None, openapi_url=None to FastAPI().
6. **Why choose FastAPI over Flask?** Native async, built-in validation and automatic OpenAPI docs; Flask needs extensions for these.
7. **When would you still pick Django?** Full web apps needing the built-in ORM, admin and auth with server-rendered pages.

## Parameters and Pydantic
8. **How does FastAPI tell path, query and body params apart?** Name in the route path means path; simple type not in the path means query; Pydantic model means body.
9. **How do you make a query parameter required?** Give it no default value.
10. **How do you accept a list as a query parameter?** Annotate it with Query(), e.g. Annotated[list[str], Query()].
11. **What status code is returned for invalid request data?** 422 Unprocessable Entity, before your function runs.
12. **What replaces .dict() in Pydantic v2?** .model_dump(); .json() becomes .model_dump_json().
13. **What replaces orm_mode in Pydantic v2?** model_config = ConfigDict(from_attributes=True).
14. **Which validators replace @validator and @root_validator in v2?** @field_validator and @model_validator.
15. **How do you validate a rule across several fields?** Use @model_validator(mode="after"), which runs once the whole model is built.
16. **How do you do a PATCH correctly?** Use model_dump(exclude_unset=True) so only the fields the client sent are changed.
17. **PUT vs PATCH?** PUT replaces the whole resource; PATCH updates only the given fields.
18. **How do you keep a password out of responses?** Use separate input and output schemas and declare the output one as response_model.

## Async and dependencies
19. **async def vs def endpoints?** async def runs on the event loop and must only await; def runs in a thread pool so blocking code is safe.
20. **What happens if you call time.sleep in an async endpoint?** It blocks the event loop, so every other request waits.
21. **How do you run blocking code inside async def?** await run_in_threadpool(fn) or asyncio.to_thread(fn).
22. **What does Depends do?** Declares a needed callable; FastAPI calls it, resolves its sub-dependencies and injects the result.
23. **Is a dependency called twice if two dependencies need it?** No, it is cached per request unless use_cache=False.
24. **What is a dependency with yield used for?** Setup and cleanup around a request, such as opening and closing a DB session.
25. **How do you apply a dependency to a whole router?** APIRouter(dependencies=[Depends(fn)]).
26. **How do you swap a dependency in tests?** Set app.dependency_overrides[real] = fake, and clear it afterwards.

## Security, data and operations
27. **401 vs 403?** 401: not authenticated. 403: authenticated but not allowed.
28. **How does the OAuth2 + JWT flow work?** Login posts credentials to /token, server verifies the hash and returns a signed, expiring JWT; protected routes decode it via OAuth2PasswordBearer.
29. **How should passwords be stored?** Hashed with Argon2 or bcrypt, never plain text.
30. **Why is python-multipart needed?** To parse form data and file uploads (including the OAuth2 login form).
31. **Why does the browser report a CORS error and how do you fix it?** The API lacks CORS headers for that origin; add CORSMiddleware with explicit allowed origins.
32. **Can allow_origins be * with allow_credentials=True?** No; browsers reject it, so list exact origins.
33. **How do you manage one DB session per request?** A get_db dependency that opens a session, yields it and closes it in finally.
34. **How do you handle slow work after returning a response?** BackgroundTasks for light jobs; Celery or ARQ with Redis for heavy or must-not-fail jobs.
35. **How do you load an ML model once at startup?** In the lifespan async context manager, before yield; on_event is deprecated.
36. **How do you stream LLM tokens to a client?** Return StreamingResponse over an async generator with media_type text/event-stream.
37. **Why is offset pagination slow on big tables?** The database still scans the skipped rows; use cursor pagination with WHERE id > cursor.
38. **How do you deploy to production?** Uvicorn workers (or Gunicorn with Uvicorn workers) behind Nginx or a load balancer, in a slim Docker image.
