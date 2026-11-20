## Why this matters

Many services you will use for AI work, from weather data to language models, offer a **web API**: a way for your program to ask another computer for data or work, over the internet, using a fixed set of rules. Those rules are called **HTTP**. When an API call fails, the error message is usually a number such as 401 or 429, and fixing it means knowing what the number says. This lesson explains HTTP in plain words, with no network calls yet. The next lesson sends real requests.

## The idea

HTTP is a conversation made of pairs: your program sends a **request**, and the server sends back one **response**. Nothing else happens between them. A browser works the same way when you open a page.

### The request

A request has four parts:

- **URL**: the address. In `https://api.example.com/v1/teas?country=india`, the part before the slash is the **host** (`api.example.com`), `/v1/teas` is the **path** (which thing you want) and `?country=india` is the **query string**: extra options written as `name=value` pairs joined by `&`.
- **Method**: the verb. `GET` reads data, `POST` sends new data to be processed or stored, `PUT` replaces something, `DELETE` removes it. For now you need GET and POST.
- **Headers**: small labelled details about the request, such as `Accept: application/json` ("I would like JSON back"). The labels are called header names.
- **Body**: optional content you send, usually JSON (module 6) with POST. A GET request normally has none.

### The response

A response has three parts:

- **Status code**: a three-digit number saying how it went.
- **Headers**: details about the answer, such as `Content-Type: application/json`, which says the body is JSON.
- **Body**: the data itself, as text.

Status codes come in families, so the first digit tells you most of the story:

| Code | Meaning | What to do |
|---|---|---|
| 200 | OK | Read the body |
| 201 | Created | Your POST worked |
| 400 | Bad request | Your request is malformed; check what you sent |
| 401 | Unauthorized | Missing or wrong credentials (the key, covered later) |
| 403 | Forbidden | Known to the server, but not allowed to do this |
| 404 | Not found | The path or item does not exist |
| 429 | Too many requests | You are sending too fast; slow down |
| 500 | Server error | The fault is on their side; try again later |

Remember the pattern: 2xx means success, 4xx means a problem with your request, 5xx means a problem with their server.

## Example

An HTTP response is only text with a fixed layout, so plain Python can take one apart. The text below is what a server might send. The first line has the status, the headers follow one per line, a blank line separates them from the body.

```python
# read_response.py - take a raw HTTP response apart in plain Python
raw_response = (
    "HTTP/1.1 200 OK\r\n"
    "Content-Type: application/json\r\n"
    "Content-Length: 33\r\n"
    "\r\n"
    '{"tea": "masala chai", "cups": 3}'
)

head, body = raw_response.split("\r\n\r\n", 1)
lines = head.split("\r\n")

version, code, phrase = lines[0].split(" ", 2)
print("Status code:", int(code))
print("Status phrase:", phrase)

headers = {}
for line in lines[1:]:
    name, value = line.split(": ", 1)
    headers[name] = value

print("Content type:", headers["Content-Type"])
print("Body:", body)
```

```text
Status code: 200
Status phrase: OK
Content type: application/json
Body: {"tea": "masala chai", "cups": 3}
```

The headers end up in a dictionary (module 4). `Content-Length` is the size of the body in bytes.

The standard library also knows the status codes by name. `http.HTTPStatus` turns a number into its official phrase, which is handy for friendly messages:

```python
# status_names.py - turn status numbers into words
from http import HTTPStatus

for code in [200, 201, 401, 404, 429, 500]:
    status = HTTPStatus(code)
    print(code, status.phrase)

code = 404
if 200 <= code < 300:
    print("Success")
elif 400 <= code < 500:
    print("Our request has a problem")
else:
    print("Something went wrong on the server or elsewhere")
```

```text
200 OK
201 Created
401 Unauthorized
404 Not Found
429 Too Many Requests
500 Internal Server Error
Our request has a problem
```

Notice:

1. The status code is a number, so you can compare it with `<` and `>=` like any integer (module 3).
2. The body arrives as text. Turning it into a dictionary is a separate step, which you know from `json.loads` in module 6.
3. Headers and body are separate. A `Content-Type` header tells you how to read the body.

### Stateless and secure

HTTP is **stateless**: each request stands alone, and the server does not remember the last one unless you send identifying details again (this is why a key travels with every request). The `s` in `https` means the conversation is encrypted. Use `https` URLs for anything that carries a key.

## Common mistakes

- **Treating a 404 or 500 as "no data".** The status code says whether the request worked at all. Check it before you read the body.
- **Confusing 401 and 403.** 401 means the server does not know who you are, so check your key. 403 means it knows you, but you have no permission.
- **Putting secrets in the URL.** A URL can end up in logs and browser history. Keys belong in headers (a later lesson).
- **Retrying a 4xx error again and again.** A 400 or 404 will fail the same way each time. Fix the request instead.
- **Assuming that the body is always JSON.** Check `Content-Type`. Error pages are often HTML.

## Try it

Change `read_response.py` so the raw response starts with `HTTP/1.1 404 Not Found` and has the body `{"error": "no such tea"}`. Then add three lines at the end that print `Success` for codes from 200 to 299 and `Problem: <phrase>` otherwise, using `HTTPStatus`.

Expected result: the script prints `Status code: 404`, `Status phrase: Not Found`, the content type and the new body, and ends with `Problem: Not Found`.

## Recap

- HTTP is request and response: you send a method, URL, headers and sometimes a body, and receive a status code, headers and a body.
- GET reads data and POST sends data; the query string carries options in the URL.
- 2xx means success, 4xx means your request has a problem, 5xx means the server has one.
- 401 means unknown caller, 403 means not allowed, 404 means not found and 429 means slow down.
- Check the status code first, then read the body according to its `Content-Type`.
