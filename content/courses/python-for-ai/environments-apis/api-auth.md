Prerequisites: reading settings from the environment (the secrets lesson) and sending requests with `requests`.

## Why this matters

Free practice APIs need nothing from you, but most useful services do: weather providers, mapping services and AI model providers all want to know who is calling, so that they can bill you or limit you. The usual way is a key that you send with each request. If you place it in the wrong spot, it can leak into logs; if you forget it, you get a 401 reply and wonder why. This lesson shows where the key goes and how to send it without ever writing it into your code.

## The idea

**Authentication** means proving who you are to the server. For API keys, you do it by sending the key in a **header** (from the HTTP lesson in this module: labelled details attached to a request). Two layouts cover most services:

- **Bearer token**: the header is `Authorization: Bearer <key>`. The word **bearer** means "whoever holds this value is allowed in". This is the most common layout.
- **Custom header**: the service picks its own header name, for example `X-Api-Key: <key>`.

Which one a service uses is written in its documentation, so read the "authentication" page before you code. Never guess.

Avoid sending a key in the URL (`?key=...`) unless a service leaves you no choice. URLs are saved by browsers, proxies and servers in their logs, and headers usually are not.

The flow in code is always the same:

1. Read the key from the environment (`os.environ`, filled by your terminal or `load_dotenv()`).
2. Put it in a `headers` dictionary.
3. Pass `headers=` to the request.
4. Check the status: **401** means the key is missing or wrong, **403** means it is valid but not allowed to do this.

## Example

The service address below, `api.example.com`, is a placeholder name that is reserved for examples, so it does not answer. Replace the address and the header layout with those of a real service when you use one. The key is read from an environment variable called `MY_SERVICE_API_KEY`.

```python
# call_with_key.py - send a bearer token read from the environment
import os

import requests

API_URL = "https://api.example.com/v1/teas"


def build_headers():
    api_key = os.environ.get("MY_SERVICE_API_KEY")
    if not api_key:
        raise SystemExit("Set MY_SERVICE_API_KEY first (see the secrets lesson).")
    return {"Authorization": f"Bearer {api_key}", "Accept": "application/json"}


response = requests.get(API_URL, headers=build_headers(), timeout=10)

if response.status_code == 401:
    raise SystemExit("The service did not accept the key (401). Check the variable.")
if response.status_code == 403:
    raise SystemExit("The key is valid but not allowed to do this (403).")
response.raise_for_status()

teas = response.json()
print("Teas received:", len(teas))
```

Against a real service that returns a JSON list of three items, you would see:

```text
Teas received: 3
```

Notice:

1. The key never appears in the file. Anyone who reads `call_with_key.py` learns only the variable name.
2. A missing variable stops the program with a plain instruction before any request is sent.
3. The 401 and 403 cases get different messages, because the fixes differ: replace the key, or ask for more access.
4. `raise_for_status()` still comes last, so other failures, such as 500, are not ignored.

### Checking headers without sending anything

You can look at what would be sent, which is useful for debugging, by preparing a request instead of sending it. The standard approach is to hide the secret when you print.

```python
# show_headers.py - inspect a request without sending it
import os

import requests

api_key = os.environ["MY_SERVICE_API_KEY"]
request = requests.Request(
    "GET",
    "https://api.example.com/v1/teas",
    headers={"Authorization": f"Bearer {api_key}"},
    params={"country": "india"},
)
prepared = request.prepare()

print("URL:", prepared.url)
for name, value in prepared.headers.items():
    if name == "Authorization":
        value = "Bearer [hidden]"
    print(f"{name}: {value}")
```

```text
URL: https://api.example.com/v1/teas?country=india
Authorization: Bearer [hidden]
```

### Many calls with one session

When you make several calls to the same service, a `requests.Session` keeps shared settings. Set the headers once, and every call through the session carries them:

```python
# session_calls.py - set the key header once for many calls
import os

import requests

session = requests.Session()
session.headers.update({"Authorization": f"Bearer {os.environ['MY_SERVICE_API_KEY']}"})

for path in ["teas", "orders"]:
    response = session.get(f"https://api.example.com/v1/{path}", timeout=10)
    print(path, response.status_code)
```

Against a service that accepts your key, this prints `teas 200` and `orders 200`. A session also reuses the connection, which makes repeated calls faster.

## Common mistakes

- **A 401 reply with a key you are sure is right.** Check for a stray space or newline in the variable, the wrong header name, or the word `Bearer` missing.
- **Pasting the key into the script "for a quick test".** It tends to stay there and get shared. Use the environment from the first run.
- **Printing the whole headers dictionary in a log.** The key is inside it. Mask the value first, as above.
- **Using a key from the wrong account or environment.** Many services give separate test and live keys; the live one can charge money.
- **Sending the key over `http://`.** Use `https://`, which encrypts the request.
- **Treating 403 like 401.** Replacing the key will not help when permissions are the issue.

## Try it

Save `show_headers.py` and set the variable in your terminal to `paste-your-key-here`. Run it. Then unset the variable (open a new terminal) and run it again.

Expected result: the first run prints the URL with `?country=india` and the line `Authorization: Bearer [hidden]`; the real value never appears. The second run stops with `KeyError: 'MY_SERVICE_API_KEY'`, which is why `call_with_key.py` checks first.

## Recap

- APIs identify callers by a key sent in a header; the service's documentation says which header.
- `Authorization: Bearer <key>` is the most common layout, and some services use a custom header such as `X-Api-Key`.
- Read the key from the environment, put it in `headers=`, and never print it unmasked.
- 401 means the key is missing or wrong; 403 means it is valid but not permitted.
- A `requests.Session` can carry the headers for many calls.
