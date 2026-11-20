## Why this matters

The last lesson explained why each project needs its own environment. Now you make one. It takes one command to create it and one to switch it on, and after that everything you install stays inside the project. You will repeat these steps at the start of every project in this course, so it helps to know what each step does and what to check when it goes wrong.

## The idea

Python has a tool called **venv** built in, so there is nothing to install. The command `python -m venv .venv` means "run the `venv` module of this Python, and create an environment in a folder called `.venv`". The name is a convention: the leading dot hides the folder in some file lists, and many tools look for exactly that name.

There are three steps, always in this order:

1. **Create** the environment once per project: `python -m venv .venv`.
2. **Activate** it each time you open a new terminal for the project. This puts the environment's `python` first on the **PATH** (module 1), so the terminal uses it.
3. **Work** as usual with `python` and `python -m pip`. When you finish, `deactivate` returns the terminal to normal.

Activation is a feature of one terminal window. A new terminal starts without it. A sign that it worked is the environment's name in brackets at the start of the prompt, such as `(.venv)`.

The activation command depends on your system:

| System | Command |
|---|---|
| Windows, PowerShell | `.venv\Scripts\Activate.ps1` |
| Windows, Command Prompt | `.venv\Scripts\activate.bat` |
| macOS and Linux | `source .venv/bin/activate` |

## Example

Open a terminal in your project folder. On Windows with PowerShell:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip --version
```

On macOS and Linux, use `python3` for the first command, and after activation plain `python` works:

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip --version
```

Your prompt now starts with `(.venv)`. The last command shows that pip belongs to the environment (your folders and numbers will differ):

```text
pip 24.0 from C:\Users\asha\tea-project\.venv\Lib\site-packages\pip (python 3.11)
```

Now run the script from the previous lesson again. Save it as `where_am_i.py`:

```python
# where_am_i.py - show which Python and which packages folder is in use
import sys

print("Python executable:", sys.executable)
print("Environment folder:", sys.prefix)
print("Base installation:", sys.base_prefix)

if sys.prefix != sys.base_prefix:
    print("Inside a virtual environment")
else:
    print("Using the main Python installation")
```

```text
Python executable: C:\Users\asha\tea-project\.venv\Scripts\python.exe
Environment folder: C:\Users\asha\tea-project\.venv
Base installation: C:\Users\asha\AppData\Local\Programs\Python\Python311
Inside a virtual environment
```

The first two lines now point into `.venv`, and the base installation line still shows the Python that created it.

Notice:

1. The new folder `.venv` contains `Scripts` (or `bin` on macOS and Linux), `Lib` and a file `pyvenv.cfg`. You never edit these by hand.
2. `python -m pip list` inside a new environment shows only pip itself (and sometimes setuptools). It starts empty, which is the point.

### Using it from VS Code

VS Code (module 1) can run your scripts and notebooks with the environment's Python:

1. Press `Ctrl+Shift+P` (`Cmd+Shift+P` on macOS) and type `Python: Select Interpreter`.
2. Pick the entry that mentions `.venv`. If it is missing, choose "Enter interpreter path" and browse to `.venv\Scripts\python.exe` (`.venv/bin/python` on macOS and Linux).
3. Open a new terminal inside VS Code. It activates the environment for you and shows `(.venv)`.
4. For a notebook, use the kernel picker at the top right and choose the same interpreter.

Keep `.venv` out of version control and out of zips you send to others. It can be rebuilt from a list of packages, as the next lesson shows.

## Common mistakes

- **`running scripts is disabled on this system` in PowerShell.** Windows blocks the activation script by default. Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or use Command Prompt and `activate.bat` instead.
- **Installing packages and finding them missing.** You probably forgot to activate, so pip used the main Python. Check for `(.venv)` in the prompt, or run `python -m pip --version` and read the folder.
- **`No module named venv` on Linux.** Some systems ship it separately. Install the `python3-venv` package with your system's installer (module 1 showed this).
- **Making the environment in the wrong folder.** The `.venv` folder is created where you run the command. Open the terminal in the project folder first.
- **Renaming or moving the project folder.** The environment stores absolute paths and breaks. Delete `.venv` and create it again.

## Try it

Make a folder called `tea-tracker`, open a terminal in it, create and activate `.venv`, save `where_am_i.py` there and run it.

Expected result: the prompt starts with `(.venv)`, the script prints four lines, the first two pointing into `tea-tracker\.venv` (your folders will differ) and the last reading `Inside a virtual environment`. Typing `deactivate` removes the `(.venv)` prefix, and running the script again ends with `Using the main Python installation`.

## Recap

- `python -m venv .venv` creates an environment in a folder; do it once per project.
- Activate it in every new terminal, and look for `(.venv)` in the prompt.
- Activation commands differ: PowerShell, Command Prompt and macOS or Linux each have their own.
- In VS Code, choose the `.venv` interpreter so scripts, terminals and notebooks all use it.
- Never move the folder or commit it; delete and recreate it when needed.
