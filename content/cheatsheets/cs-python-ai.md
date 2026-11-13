# Python for AI Cheat Sheet

## Types & dataclasses
```python
from dataclasses import dataclass, field
from typing import Literal, Optional

@dataclass
class Message:
    role: Literal["system", "user", "assistant"]
    content: str
    meta: dict = field(default_factory=dict)
```
Use `pydantic.BaseModel` when you need **validation** (API inputs, LLM structured output).

## Async essentials
```python
import asyncio, httpx

async def fetch_all(urls):
    async with httpx.AsyncClient(timeout=30) as client:
        return await asyncio.gather(*(client.get(u) for u in urls))

results = asyncio.run(fetch_all(urls))
```
- `await` only works inside `async def`.
- Limit concurrency with `asyncio.Semaphore(10)` to respect API rate limits.
- Never call blocking code (`requests`, `time.sleep`) inside async code.

## numpy / pandas in one glance
| Task | Code |
|---|---|
| Cosine similarity | `a @ b / (np.linalg.norm(a) * np.linalg.norm(b))` |
| Top-k indices | `np.argsort(scores)[::-1][:k]` |
| Read & filter | `df = pd.read_csv(f); df[df.score > 0.8]` |
| Group & aggregate | `df.groupby("topic").score.mean()` |
| Batch a list | `[xs[i:i+32] for i in range(0, len(xs), 32)]` |

## Handy patterns
- **Retry with backoff**: `tenacity` -> `@retry(wait=wait_exponential(), stop=stop_after_attempt(5))`
- **Env config**: `os.environ["OPENAI_API_KEY"]` - never hard-code keys.
- **Virtual envs**: `python -m venv .venv` then `pip install -r requirements.txt` (or `uv sync`).
- **Generators** stream big data lazily: `def read(f): for line in open(f): yield line`.
- **Context managers** (`with`) guarantee cleanup for files, DB sessions and locks.
