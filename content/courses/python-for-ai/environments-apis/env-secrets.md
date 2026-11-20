## Why this matters

Soon your scripts will call services that identify you with a secret, such as an **API key**: a long private string that works like a password for a program. If you type that string into your script and then share the script, post it online or commit it to version control, anyone who sees it can use your account, and you may pay for what they do. Bots scan public code for exactly this. The habit to build now is simple: the key never appears in a file that you share. It lives outside the code, and the code reads it when it runs.

## The idea

An **environment variable** is a named value stored by the operating system for programs to read. Your terminal has some already, such as `PATH` (module 1). Python reads them through `os.environ`, which behaves like a dictionary (module 4) whose keys and values are both text.

- `os.environ["NAME"]` returns the value, or raises `KeyError` if it is not set.
- `os.environ.get("NAME")` returns `None` if it is not set, or a default you give as a second argument.

You set a variable in the terminal, for the current window only:

```powershell
$env:MY_SERVICE_API_KEY = "paste-your-key-here"
```

```bash
export MY_SERVICE_API_KEY="paste-your-key-here"
```

The text `paste-your-key-here` stands for the real key you receive from a service. Close the terminal and the variable disappears, which is safe but means typing it every session.

### The .env file

A **.env file** (read "dot env") is a plain text file with one `NAME=value` per line, kept in the project folder. The package **python-dotenv** reads it and copies the lines into `os.environ` when your script starts. Install it with `python -m pip install "python-dotenv==1.0.*"`.

```text
MY_SERVICE_API_KEY=paste-your-key-here
REPORT_FOLDER=reports
```

The second rule makes this safe: the `.env` file must never be committed. A **.gitignore** file is a list of file names that version control should skip. Put `.env` and `.venv/` in it. Share a second file, `.env.example`, that holds the names with empty or dummy values, so others know what to fill in.

## Example

First the failure you will meet most often. This script asks for a variable that has not been set.

```python
# This code fails on purpose.
import os

api_key = os.environ["MY_SERVICE_API_KEY"]
print("Key length:", len(api_key))
```

```text
Traceback (most recent call last):
  File "show_key.py", line 4, in <module>
    api_key = os.environ["MY_SERVICE_API_KEY"]
              ~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^
  File "<frozen os>", line 679, in __getitem__
KeyError: 'MY_SERVICE_API_KEY'
```

A `KeyError` here means the variable is missing. A better script says so in plain words and never prints the secret itself:

```python
# read_setting.py - read a secret from the environment, politely
import os


def get_setting(name):
    value = os.environ.get(name)
    if not value:
        raise SystemExit(f"Missing setting {name}. Set it in your terminal or in .env.")
    return value


api_key = get_setting("MY_SERVICE_API_KEY")
print("Key loaded, length:", len(api_key))
```

With the variable set to the placeholder above:

```text
Key loaded, length: 19
```

With it unset, the script stops with `Missing setting MY_SERVICE_API_KEY. Set it in your terminal or in .env.` and no traceback. `SystemExit` with a message ends the program and prints that message.

Now the `.env` version. Only one line is new, `load_dotenv()`, which reads the file and fills `os.environ`:

```python
# read_dotenv.py - load settings from a .env file, then read them
import os

from dotenv import load_dotenv

load_dotenv()

api_key = os.environ.get("MY_SERVICE_API_KEY")
report_folder = os.environ.get("REPORT_FOLDER", "reports")
print("Key present:", api_key is not None)
print("Report folder:", report_folder)
```

```text
Key present: True
Report folder: reports
```

Notice:

1. Everything from the environment is text. A number such as `RETRIES=3` arrives as the string `"3"`, so convert it with `int(...)`.
2. `os.environ.get("REPORT_FOLDER", "reports")` gives a default for settings that are not secret.
3. By default `load_dotenv()` does not overwrite a variable already set in the terminal, so the terminal wins.
4. The scripts print whether the key exists, or its length, never the key.

### If a secret leaks

If a key ever reaches a shared place, deleting the file is not enough, because version control keeps history. Treat the key as stolen: **revoke** it in the service's dashboard (turn it off), create a new one and put that in `.env`.

## Common mistakes

- **Committing `.env`.** Add it to `.gitignore` before the first commit. If it is already committed, revoke the key.
- **`KeyError: 'MY_SERVICE_API_KEY'`.** The variable is unset in this terminal, or `load_dotenv()` ran in a different folder. Run the script from the project folder, which is where it looks for `.env`.
- **Spaces and quotes in `.env`.** Write `NAME=value` with no spaces around `=`. Quotes are allowed but not needed for simple values.
- **Printing the key to debug.** Logs and screenshots travel. Print its length or `key is not None` instead.
- **Setting the variable in one terminal and running the script in another.** Terminal variables belong to one window.

## Try it

Install python-dotenv in your environment. Create a `.env` file containing `MY_SERVICE_API_KEY=paste-your-key-here` and a `.gitignore` file containing `.env` and `.venv/`. Save `read_dotenv.py` and run it. Then delete the line from `.env` and run it again.

Expected result: first `Key present: True` and `Report folder: reports`. After deleting the line, `Key present: False`.

## Recap

- Secrets never go into code; programs read them from the environment when they run.
- `os.environ["NAME"]` raises `KeyError` when unset, and `os.environ.get("NAME")` returns `None` or your default.
- A `.env` file with python-dotenv keeps variables per project, and `load_dotenv()` loads them.
- Put `.env` in `.gitignore` and share a `.env.example` instead.
- A leaked key must be revoked and replaced, not only deleted from the file.
