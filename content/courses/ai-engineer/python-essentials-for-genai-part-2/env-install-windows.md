Installing Python on Windows takes about five minutes, but one small checkbox decides whether everything works afterwards. This lesson covers the installer, checking it worked, running a script, and making a virtual environment in PowerShell. Menus and version numbers change, so use the examples as a guide.

## Download and install

Go to python.org/downloads and download the latest Python 3 installer for Windows. Run it. On the very first screen, tick **Add python.exe to PATH** before pressing Install Now. The **PATH** is the list of folders Windows searches when you type a command; without the tick, typing `python` in a terminal will not find it.

If you forgot the checkbox, run the installer again, choose Modify or Repair, and enable it, or simply uninstall and reinstall.

## Check that it worked

Open **PowerShell** (search for it in the Start menu). It is a text window where you type commands.

```powershell
python --version
py --version
pip --version
```

```text
Python 3.12.4
Python 3.12.4
pip 24.0 from C:\Users\you\AppData\Local\Programs\Python\Python312\Lib\site-packages\pip (python 3.12)
```

`py` is the **Python launcher**, a small helper installed with Python that finds a Python version even when PATH is wrong. If `python` fails but `py` works, you can use `py` everywhere in this course.

## The Microsoft Store gotcha

Windows ships a shortcut named `python` that opens the Microsoft Store instead of running Python. If typing `python` opens the Store, or prints "Python was not found; run without arguments to install from the Microsoft Store", your install is not on PATH yet. Fix it by ticking the PATH checkbox as above, or switch off the alias under Settings, then Apps, then Advanced app settings, then App execution aliases.

## Run a script

Create `hello.py` containing `print("Hello, AI world!")`, open PowerShell in that folder and run:

```powershell
python hello.py
```

```text
Hello, AI world!
```

## Virtual environments

A **virtual environment** (venv) is a private folder of packages for one project, so different projects cannot break each other with clashing versions.

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install requests
deactivate
```

The first line creates the `.venv` folder. The second activates it, and your prompt gains `(.venv)`. Then `pip` (Python's package installer) installs only into that folder. `deactivate` leaves it.

### The execution-policy error

Activation may fail with:

```text
.venv\Scripts\Activate.ps1 cannot be loaded because running scripts is disabled on this system.
```

Windows blocks PowerShell scripts by default as a safety measure, and `Activate.ps1` is a script. The usual fix lets scripts you wrote or downloaded locally run, only for your user account:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Answer Y if asked. This slightly relaxes a security setting, so only do it if you are comfortable. Alternatively, use Command Prompt and run `.venv\Scripts\activate.bat`.

## Common mistakes

- Skipping the PATH checkbox, then seeing "python is not recognized".
- Using `python` when you meant the venv's Python before activating it.
- Typing `.venv/Scripts/Activate.ps1` with the wrong slashes or a wrong folder.

## Practice

Make a folder `ai-practice`, create a venv and confirm it is active.

**Solution**

```powershell
mkdir ai-practice
cd ai-practice
python -m venv .venv
.venv\Scripts\Activate.ps1
python --version
```

The `(.venv)` prefix appearing in your prompt tells you activation worked.

## Key takeaways

- Tick "Add python.exe to PATH" in the installer.
- `python --version` or `py --version` confirms the install.
- The Store alias can hijack `python`; fix PATH or disable the alias.
- Activate a venv with `.venv\Scripts\Activate.ps1`, fixing policy errors with `Set-ExecutionPolicy`.
