Prerequisites: sending a GET request with `requests` (previous lesson) and `try` and `except` from module 6.

## Why this matters

A request that works on your laptop on Tuesday can fail on Wednesday: the Wi-Fi drops, the service is down, the item you asked for was deleted, or the reply is not what you expected. A script that crashes with a long traceback in front of a colleague looks broken, even when the cause is outside your control. A good API script does two things: it reaches into the JSON reply safely, and it turns every kind of failure into one clear sentence.

## The idea

### Reading the reply

`response.json()` gives you ordinary lists and dictionaries, so everything from module 6 applies: use square brackets for a key you know exists, `.get("key")` when it may be missing, and chain them for nested data. Reading the shape of the data first (print it once with `print(response.json())`) is the best habit.

### Failure has two layers

1. **The request never completes.** There is no response at all. `requests` raises an exception, and all of them inherit from `requests.exceptions.RequestException`. The common ones:

| Exception | Cause |
|---|---|
| `requests.exceptions.ConnectionError` | Could not connect: no internet, wrong host, server refused |
| `requests.exceptions.Timeout` | The server did not answer within your `timeout` |
| `requests.exceptions.JSONDecodeError` | The body is not valid JSON, raised by `response.json()` |

2. **A response arrives, but the status is a failure** (404, 500 and so on). By default `requests` does not complain; it hands you the response. Call `response.raise_for_status()` straight after the request. It does nothing for 2xx codes and raises `requests.exceptions.HTTPError` for 4xx and 5xx, so a failed request cannot slip through as if it were data.

### One function that does it properly

Put the request, the check and the parsing in one function, and translate each exception into a message a human understands. The caller then needs only one `except`.

## Example

```python
# fetch_user.py - call an API and turn every failure into a friendly message
import requests

BASE_URL = "https://jsonplaceholder.typicode.com"


def fetch_json(url, timeout=10):
    try:
        response = requests.get(url, timeout=timeout)
        response.raise_for_status()
        return response.json()
    except requests.exceptions.Timeout:
        raise RuntimeError("The service took too long to answer.")
    except requests.exceptions.ConnectionError:
        raise RuntimeError("Could not reach the service. Check the connection.")
    except requests.exceptions.HTTPError as error:
        status = error.response.status_code
        raise RuntimeError(f"The service replied with an error (status {status}).")
    except requests.exceptions.JSONDecodeError:
        raise RuntimeError("The service did not send valid JSON.")


addresses = [
    f"{BASE_URL}/users/1",
    f"{BASE_URL}/todos/999999",
    "http://127.0.0.1:1/unreachable",
]

for address in addresses:
    try:
        data = fetch_json(address)
    except RuntimeError as problem:
        print("Problem:", problem)
        continue
    name = data["name"]
    city = data["address"]["city"]
    company = data.get("company", {}).get("name", "unknown")
    print(f"{name} lives in {city} and works for {company}")
```

```text
Leanne Graham lives in Gwenborough and works for Romaguera-Crona
Problem: The service replied with an error (status 404).
Problem: Could not reach the service. Check the connection.
```

The sample data of the service may change over time, so the names you see can differ. The last address points to your own computer on a port where nothing listens, which gives a connection failure whether or not you are online.

Notice:

1. **Order matters.** `Timeout` is listed before `ConnectionError` because a connection timeout counts as both. The first matching `except` runs.
2. **`raise_for_status()` produced the 404 message.** Without it, the loop would have tried `data["name"]` on an empty reply and crashed with a `KeyError`.
3. **The nested lookup** `data["address"]["city"]` uses square brackets for keys that always exist, and `.get(...)` with a default for the optional one.
4. **The details stay in the function.** The calling loop knows only `RuntimeError`.

### Checking the shape before using it

Even a successful reply can lack a field. When a missing key would be a problem, test it explicitly and fail with a clear message instead of a bare `KeyError`:

```python
# check_shape.py - confirm the fields you need are there
data = {"name": "Leanne Graham", "address": {}}

if "city" not in data.get("address", {}):
    print("The reply has no city; skipping this record.")
else:
    print(data["address"]["city"])
```

```text
The reply has no city; skipping this record.
```

## Common mistakes

- **Skipping `raise_for_status()`.** A 404 or 500 reply is treated as data and breaks later, far from the cause. Call it right after every request.
- **Catching everything with a bare `except:`.** It hides typing mistakes in your own code too. Catch `requests.exceptions` classes by name, or `RequestException` for all of them.
- **Printing the raw exception to users.** Messages such as `HTTPConnectionPool(host=...)` confuse people. Use one plain sentence and, if you need the details, log them (module 6).
- **Calling `.json()` before checking the status.** An error page is often HTML, and `.json()` then raises `JSONDecodeError`.
- **Trusting nested keys.** One missing level gives `KeyError` or `TypeError`. Use `.get` with defaults or check before indexing.

## Try it

Add a fourth address to `addresses`: `f"{BASE_URL}/users/2"`. Then change the final print so that it uses the user's `username` as well.

Expected result: the first three lines are unchanged, and a fourth line shows a different person's name, city and company, with the username added in the text you wrote. If you are offline, the first, second and fourth items all report `Could not reach the service`.

## Recap

- `response.json()` returns normal dictionaries and lists, so read them with brackets and `.get`.
- A request can fail before a reply (`ConnectionError`, `Timeout`) or by returning a 4xx or 5xx status.
- `response.raise_for_status()` turns bad statuses into `HTTPError`; call it after every request.
- Wrap the request in a function that translates failures into one friendly message.
- List `Timeout` before `ConnectionError`, since the first matching `except` wins.
