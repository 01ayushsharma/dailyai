## Why this matters

macOS and Linux both lean on Python behind the scenes, so there is often a Python already on the machine. That sounds like good news, but the built-in copy may be too old for this course, or may belong to the operating system and break things if you change it. This lesson shows you how to check what you have, install a current Python safely when you need one, and prove it works from the terminal.

## The idea

Some words first:

- **Terminal**: a window where you type commands. On macOS open **Terminal** (press Cmd+Space, type `Terminal`). On Linux look for "Terminal" in your applications menu, or press Ctrl+Alt+T on many desktops.
- **Prompt**: the text ending in `$` or `%` where you type. In this course we only show the command, not the prompt.
- **Command**: a word you type, such as `python3`, followed by Enter.
- **PATH**: the list of folders the terminal searches when you type a command. Installers add Python's folder to it for you.
- **Package manager**: a program that installs software for you from a trusted list, such as **Homebrew** on macOS or **apt** on Ubuntu and Debian.

On these systems the command is usually **`python3`**, not `python`. Plain `python` is often missing, and on some older machines it even points to the retired Python 2. Using `python3` avoids both surprises. The examples in this course are tested with Python 3.11; any newer 3.x works too.

One golden rule: **leave the system's own Python alone.** Linux tools such as the software updater are written in Python and expect their copy to stay as it is. You add a Python next to it; you never delete or replace the one that came with the system.

## Example

**Step 1: check what you already have.**

```bash
python3 --version
```

- `Python 3.11.x` or higher: you are done with installing. Skip to step 3.
- An older 3.x version (for example 3.9): install a newer one with step 2. The old one can stay.
- `command not found`: install with step 2.
- **On macOS only**, a window may pop up offering to install the "command line developer tools". That is Apple's own toolkit; it includes a Python, but often an older one. You can accept it (it is useful later for other tools) and still install a current Python with step 2.

**Step 2a: install on macOS.** Pick one route:

1. **The python.org installer.** Go to python.org/downloads, download the macOS installer (a `.pkg` file), open it and click through. When it finishes, a Finder window opens with a file called `Install Certificates.command`; double-click it once. It sets up the security certificates Python needs to download things over the internet.
2. **Homebrew**, if you already use it (it is a popular macOS package manager from brew.sh):

```bash
brew install python
```

**Step 2b: install on Linux.** Use your distribution's package manager. On Ubuntu or Debian:

```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv
```

`sudo` runs a command as administrator and asks for your password. `python3-pip` adds pip, Python's package installer, and `python3-venv` adds a tool you will use in module 10. On Fedora the command is `sudo dnf install python3 python3-pip`. If your distribution's Python is older than 3.11, the easiest fix is usually a newer release of the distribution; a version manager such as pyenv is another option, but it is more advanced.

**Step 3: verify.** Close the terminal, open a new one (so it sees the new PATH) and run:

```bash
python3 --version
python3 -m pip --version
```

You should see lines similar to these (your numbers and folders will differ):

```text
Python 3.12.4
pip 24.0 from /Library/Frameworks/Python.framework/Versions/3.12/lib/python3.12/site-packages/pip (python 3.12)
```

Writing `python3 -m pip` ("run pip with this Python") guarantees that pip belongs to the same Python you just checked.

**Step 4: run real Python code.** Type `python3` and press Enter. The prompt changes to `>>>`: this is the **interactive interpreter**, where each line runs as soon as you press Enter. Type:

```python
import sys
print("Hello from Python", sys.version_info.major)
print(sys.executable)
```

```text
Hello from Python 3
/usr/local/bin/python3
```

`sys.executable` is the full path of the Python that is running, so you can always tell which of several Pythons you are using. Type `exit()` to leave.

## Common mistakes

- **Typing `python` and getting "command not found" or Python 2.** Use `python3`. (Inside a virtual environment, covered in module 10, plain `python` works again.)
- **Still seeing the old version after installing.** The open terminal remembers the old PATH. Open a new terminal window. On macOS, also check that the version number matches what you installed; `which python3` shows which file runs.
- **"externally-managed-environment" when running pip.** Recent Linux releases (and Homebrew) protect their Python from changes, so installing packages into it is blocked on purpose. Do not force it with `sudo pip`. Module 10 shows the right tool: a virtual environment per project.
- **SSL or certificate errors on macOS when downloading.** With the python.org installer, run `Install Certificates.command` from the `Applications/Python 3.x` folder.
- **Removing the system Python to "clean up".** This can break your operating system's tools. Install alongside it instead.

## Try it

Open a new terminal and answer two questions: which version does `python3` run, and where is that program on disk?

Expected result: `python3 --version` prints `Python 3.` followed by 11 or higher, and `which python3` prints a path such as `/usr/bin/python3`, `/usr/local/bin/python3` or `/opt/homebrew/bin/python3`. Then start `python3`, type `import sys` and `print(sys.executable)`: the path printed points to the same Python (it may be the full path behind a shortcut).

## Recap

- Use `python3` on macOS and Linux; check first with `python3 --version`.
- macOS: the python.org installer (then run `Install Certificates.command`) or `brew install python`.
- Linux: your package manager, for example `sudo apt install python3 python3-pip python3-venv`.
- Never remove or overwrite the system's own Python; install next to it.
- Verify with `python3 --version` and `python3 -m pip --version`, and use `sys.executable` to see which Python is running.
