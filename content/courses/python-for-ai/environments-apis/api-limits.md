Prerequisites: `requests`, status codes and the friendly-error function from the earlier lessons in this module.

## Why this matters

Networks are unreliable and shared services protect themselves. A script that loops over a hundred items may hit a slow reply on item 37, or a reply saying "you are going too fast" on item 60. If it stops each time, you restart by hand and repeat work. If it ignores the problem and hammers the server, you may get blocked. Three habits make API scripts calm and polite: a timeout on every call, a few careful retries, and respect for the server's request to slow down.

## The idea

### Timeouts

A **timeout** is the longest you are willing to wait. Pass `timeout=10` and `requests` raises `requests.exceptions.Timeout` if the server is silent for 10 seconds. You can give two numbers, `timeout=(3, 10)`: seconds to establish the connection, then seconds to wait for the reply. The timeout counts the silence between pieces of data, not the total download time.

### Which failures deserve a retry

A **retry** is trying the same request again. It helps when the problem is temporary and is useless when the request itself is wrong.

- **Retry:** timeouts, connection errors, `429` (too many requests) and `500`, `502`, `503`, `504` (server trouble).
- **Do not retry:** `400`, `401`, `403`, `404`. Sending the same wrong request again gets the same answer.

### Backing off

**Backoff** means waiting longer after each failure: 1 second, then 2, then 4. It gives a struggling server time to recover, and it stops many clients from retrying at the same instant. Always set a maximum number of attempts, so the script eventually gives up and tells you.

### Rate limits and 429

A **rate limit** is the number of requests a service allows in a period, such as 60 per minute. When you pass it, the service answers `429 Too Many Requests`. Often the reply includes a **`Retry-After` header** that says how many seconds to wait. When it is present, obey it instead of guessing. Some services send the date instead of a number of seconds, so check the documentation. The code below handles the number-of-seconds form and falls back to backoff otherwise.

## Example

```python
# polite_get.py - retry temporary failures with backoff and respect Retry-After
import time

import requests

RETRY_STATUSES = {429, 500, 502, 503, 504}


def get_with_retries(url, max_attempts=4, timeout=10):
    for attempt in range(1, max_attempts + 1):
        wait = 2 ** (attempt - 1)
        try:
            response = requests.get(url, timeout=timeout)
        except (requests.exceptions.Timeout, requests.exceptions.ConnectionError):
            print(f"Attempt {attempt}: no answer from the service")
        else:
            if response.status_code not in RETRY_STATUSES:
                return response
            print(f"Attempt {attempt}: status {response.status_code}")
            retry_after = response.headers.get("Retry-After", "")
            if retry_after.isdigit():
                wait = int(retry_after)
        if attempt == max_attempts:
            break
        print(f"  waiting {wait} second(s) before trying again")
        time.sleep(wait)
    raise RuntimeError(f"Giving up after {max_attempts} attempts.")


response = get_with_retries("https://jsonplaceholder.typicode.com/todos/1")
response.raise_for_status()
print("Finished with status", response.status_code)
```

On a good day, the first attempt works and nothing is printed except the last line:

```text
Finished with status 200
```

On a day when the service says "slow down" twice, with `Retry-After: 1` each time, you would see this instead:

```text
Attempt 1: status 429
  waiting 1 second(s) before trying again
Attempt 2: status 429
  waiting 1 second(s) before trying again
Finished with status 200
```

Notice:

1. A non-retry status, even 404, is returned straight away. The caller decides what to do with it, for example with `raise_for_status()`.
2. The delay is `2 ** (attempt - 1)`: 1, 2, 4 seconds. The `Retry-After` value replaces it when the server provides one.
3. The `try`, `except` and `else` structure keeps the retry decision in one place. `else` runs only when the request returned a response.
4. After the last attempt the function stops waiting and raises an error, so the script never loops forever.

### A short calculation of the waiting time

You can see how backoff adds up without calling anything:

```python
# backoff_plan.py - how long do we wait in total?
max_attempts = 5
delays = [2 ** (attempt - 1) for attempt in range(1, max_attempts)]
print("Delays between attempts:", delays)
print("Total waiting time:", sum(delays), "seconds")
```

```text
Delays between attempts: [1, 2, 4, 8]
Total waiting time: 15 seconds
```

With five attempts there are four waits between them. Choose the attempt count so that the total wait suits your task.

### Being polite when you loop

Rate limits are easier to respect than to recover from. When you fetch many items, pause between calls with `time.sleep(0.5)` and read the service's documented limit. Fetching the same item twice is also wasteful: save results to a file the first time (module 6), which the holiday task in this module does.

## Common mistakes

- **No timeout at all.** The script hangs with no message. Set `timeout` on every call.
- **Retrying 4xx errors.** A wrong key or a missing page will not fix itself. Retry only temporary failures.
- **Retrying with no limit or no waiting.** A tight loop can flood the service and get you blocked. Always wait and always cap the attempts.
- **Ignoring `Retry-After`.** The service has told you how long to wait; guessing a shorter time wastes attempts.
- **Hiding the final failure.** After the last attempt, raise an error or print a clear message. Do not return nothing.

## Try it

Save `backoff_plan.py`. Change `max_attempts` to 4 and add `0.5 *` before `2 **` in the formula to start with a half-second wait.

Expected result: `Delays between attempts: [0.5, 1.0, 2.0]` and `Total waiting time: 3.5 seconds`.

## Recap

- Give every request a timeout so a silent server cannot freeze your script.
- Retry only temporary failures: timeouts, connection errors, 429 and 5xx. Never retry other 4xx statuses.
- Back off with growing waits and a maximum number of attempts.
- A 429 reply means slow down; obey `Retry-After` when it is present.
- Pause between calls and cache results to stay inside rate limits.
