## Why this matters

You now know what a request and a response contain. Writing them by hand as raw text, as the last lesson did to take one apart, would be slow and error-prone. The **requests** library does the work: you give it a URL and some options, and it sends the request, waits, and hands you back an object holding the status code, headers and body. A single call to `requests.get` is how most Python programs fetch data from a web API.

## The idea

**requests** is a third-party package (module 5), so install it in your active environment first:

```powershell
python -m pip install "requests==2.32.*"
```

Then `import requests` and use one function for each method:

- `requests.get(url, params=..., timeout=...)` asks for data.
- `requests.post(url, json=..., timeout=...)` sends data.

Both return a **response object**. These are the parts you will use most:

| Part | Meaning |
|---|---|
| `response.status_code` | The status number, such as 200 |
| `response.headers` | The response headers, like a dictionary |
| `response.text` | The body as text |
| `response.json()` | The body turned into Python lists and dictionaries |
| `response.url` | The full address that was really sent |

**Parameters** (`params`) are the query string options. You pass a dictionary, and requests writes the `?name=value&...` part for you, including any needed escaping of spaces and symbols. For a POST, the `json=` argument takes a dictionary, turns it into JSON text for the body and sets the `Content-Type: application/json` header.

Always pass `timeout=`, a number of seconds. Without it, a request can wait forever if the server never answers. The timeout lesson explains the details; for now use `timeout=10`.

## Example

The examples use JSONPlaceholder, a free practice API that returns made-up data and needs no key. A POST to it is answered as if it worked, but nothing is really stored. Your results may differ slightly if the service changes its sample data.

### A GET request

```python
# get_todo.py - fetch one item from a practice API
import requests

BASE_URL = "https://jsonplaceholder.typicode.com"

response = requests.get(f"{BASE_URL}/todos/1", timeout=10)

print("Status:", response.status_code)
print("Content type:", response.headers["Content-Type"])
todo = response.json()
print("Title:", todo["title"])
print("Done:", todo["completed"])
```

```text
Status: 200
Content type: application/json; charset=utf-8
Title: delectus aut autem
Done: False
```

`response.json()` did what `json.loads` does in module 6: the body text became a dictionary, so `todo["title"]` works as usual.

### Adding parameters

To fetch only the first five items of one user, pass a `params` dictionary instead of building the query string yourself. (`_limit` is an option of this particular practice service, not a general rule; every API documents its own options.)

```python
# get_user_todos.py - ask for a filtered list using params
import requests

BASE_URL = "https://jsonplaceholder.typicode.com"

response = requests.get(
    f"{BASE_URL}/todos",
    params={"userId": 1, "_limit": 5},
    timeout=10,
)

print("Asked for:", response.url)
todos = response.json()
print("Items returned:", len(todos))
print("First title:", todos[0]["title"])
```

```text
Asked for: https://jsonplaceholder.typicode.com/todos?userId=1&_limit=5
Items returned: 5
First title: delectus aut autem
```

Notice:

1. `response.url` proves what was sent: requests joined the options for you.
2. The result is a list of dictionaries, so `len()` and indexing work (module 4).
3. The sample data may change, so do not rely on the exact count and title in your own run.

### A POST request

```python
# create_post.py - send data in the body of a POST request
import requests

BASE_URL = "https://jsonplaceholder.typicode.com"

new_post = {"title": "Tea notes", "body": "Add the ginger early.", "userId": 1}
response = requests.post(f"{BASE_URL}/posts", json=new_post, timeout=10)

print("Status:", response.status_code)
created = response.json()
print("Server replied with:", created)
```

```text
Status: 201
Server replied with: {'title': 'Tea notes', 'body': 'Add the ginger early.', 'userId': 1, 'id': 101}
```

The 201 status means "created". The server added an `id` to the data you sent.

## Common mistakes

- **`ModuleNotFoundError: No module named 'requests'`.** The package is not installed in the active environment. Activate it and run the install command again.
- **Forgetting `timeout`.** The script appears frozen when a server is slow. Always set it.
- **Building the query string by hand.** Text such as `"?q=" + name` breaks when `name` holds spaces or `&`. Use `params=`.
- **Calling `.json()` on a body that is not JSON.** An error page raises an exception. Check the status code first (next lesson).
- **Using `data=` when you meant `json=`.** `data=` sends form-style text, which most JSON APIs reject. For a dictionary that should travel as JSON, use `json=`.
- **Naming your own file `requests.py`.** Python then imports your file instead of the package. Pick another name.

## Try it

Save `get_todo.py`, then change the path from `/todos/1` to `/todos/2` and print the `id` as well as the title. You need a network connection for this one.

Expected result: `Status: 200`, then a different title from item 1, and a line such as `Id: 2`. The exact title comes from the service. If you are offline, the script ends with a `ConnectionError` traceback, which the next lesson teaches you to handle.

## Recap

- Install requests with a pinned version, then call `requests.get` or `requests.post`.
- The response object holds `status_code`, `headers`, `text` and `json()`.
- Pass query options with `params=` and a body with `json=`.
- Always set `timeout`, so a slow server cannot freeze your script.
- Do not name your file `requests.py`.
