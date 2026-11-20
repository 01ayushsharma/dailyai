## Why this matters

Every lesson after this one assumes you can type `python` and have something happen. On Windows, a few small setup details decide whether that works first time or sends you hunting through settings: which installer you use, whether Windows can find the `python` command, and a built-in shortcut that opens the Microsoft Store instead. This lesson gets Python installed and proves it works, in about ten minutes.

## The idea

A few words first:

- **Terminal**: a window where you type commands instead of clicking. On Windows we use **PowerShell**: press the Start button, type `PowerShell` and open it. The line ending in `>` where you type is the **prompt**.
- **Command**: a word you type at the prompt, such as `python`, followed by Enter.
- **PATH**: a list of folders that Windows searches when you type a command. If the folder holding `python.exe` is not on the PATH, Windows answers that the command is not recognised, even though Python is installed.
- **Runtime**: one installed version of Python, for example 3.12. You can have several side by side.

Python's official download page (python.org/downloads) now offers the **Python install manager** for Windows. It is a small program that installs Python runtimes for you and gives you three commands:

| Command | What it does |
|---|---|
| `python` | Runs your default Python runtime. This is the one you will use most. |
| `py` | Does the same, and can also pick a version (`py -V:3.12`) or manage installs (`py install`, `py list`). |
| `pymanager` | Same as `py`, with a name that never clashes with older tools. |

The install manager also takes care of PATH for these commands, which is the step that used to trip people up. Older guides describe a "full installer" with an **Add python.exe to PATH** checkbox. That installer still exists for some versions but is being phased out, so prefer the install manager unless your workplace tells you otherwise.

**Which version?** The examples in this course are tested with Python 3.11, and any newer 3.x works. Python 3.11 or 3.12 is the safest choice, because the library versions pinned later in the course (NumPy 1.26) do not install on the very newest releases. If you already have a newer Python, you can add an older runtime next to it.

## Example

**Step 1: check what you already have.** Open PowerShell and run:

```powershell
python --version
```

If you see something like `Python 3.12.4` (any 3.11 or newer), Python is already installed and you can jump to step 4. If you see an error, or the Microsoft Store opens, carry on.

**Step 2: install the install manager.** Go to python.org/downloads, download the Python install manager for Windows and double-click it, then choose Install. (It is also in the Microsoft Store as "Python Install Manager"; the two are identical.) If a prompt asks whether to add a folder to your PATH, saying yes is fine.

**Step 3: install a Python runtime.** Close PowerShell, open a new window (so it picks up the new commands) and run:

```powershell
py install default
py list
```

The first line downloads and installs the current recommended Python. The second lists the runtimes you have, so you can see the version you just installed.

**Step 4: verify.** Run these three commands:

```powershell
python --version
py --version
python -m pip --version
```

You should see lines similar to these (your numbers and folders will differ):

```text
Python 3.12.4
Python 3.12.4
pip 24.0 from C:\Users\you\...\site-packages\pip (python 3.12)
```

**pip** is Python's package installer; you will use it in later modules. Writing `python -m pip` ("run pip using this Python") instead of plain `pip` guarantees pip belongs to the same Python as your `python` command.

**Step 5: run real Python code.** Type `python` and press Enter. The prompt changes to `>>>`: you are now in the **interactive interpreter**, where each line runs as soon as you press Enter. Type these lines one at a time:

```python
import sys
print("Hello from Python", sys.version_info.major)
print(sys.executable)
```

```text
Hello from Python 3
C:\Users\you\AppData\Local\Python\...\python.exe
```

`sys.executable` is the full path of the Python program that is running. It is the quickest way to answer "which Python am I using?". Type `exit()` and press Enter to leave the `>>>` prompt.

## Common mistakes

- **Typing `python` opens the Microsoft Store**, or prints "Python was not found". Windows has a built-in shortcut, called an **app execution alias**, that sends `python` to the Store when no Python is installed. Install the install manager as above; if it still happens, open Start, search for "Manage app execution aliases" and make sure the Python entries point at the install manager.
- **"'python' is not recognized as the name of a cmdlet..."** The command is not on your PATH. First close and reopen PowerShell, since an open window keeps the old PATH. If you used the older full installer without ticking the PATH box, run it again, choose Modify, and tick it.
- **Typing Python code at the PowerShell prompt.** `print("hi")` only works after you start Python with `python` (prompt `>>>`). Commands such as `python --version` only work at the PowerShell prompt, not at `>>>`.
- **Installing on a work laptop without permission.** Company machines often block or manage installs. Ask your IT team, or use a browser notebook (covered later in this module) until you have Python.

## Try it

Open a fresh PowerShell window and find out two things: which Python version `python` runs, and where its `python.exe` lives.

Expected result: `python --version` prints `Python 3.` followed by 11 or higher. Then run `python`, type `import sys` and `print(sys.executable)`, and you see a full path ending in `python.exe`. If the version starts with `Python 2`, or the command is not found, go back through the common mistakes above.

## Recap

- Use the Python install manager from python.org (or the Microsoft Store), then `py install default`.
- `python` runs your default Python, `py` can also choose versions, and `py list` shows what is installed.
- PATH is the list of folders Windows searches for commands; reopen the terminal after installing.
- Verify with `python --version` and `python -m pip --version`; `sys.executable` shows exactly which Python is running.
