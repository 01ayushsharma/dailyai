Before you can build anything with AI, you need Python on your own computer. This lesson walks you through checking for it, installing it on macOS or Linux, and creating a virtual environment so your projects stay tidy. Version numbers and menus change over time, so treat the exact numbers here as examples.

## Check what you already have

Many Mac and Linux machines ship with Python 3. A **terminal** is a text window where you type commands to your computer. Open one and run:

```bash
python3 --version
```

```text
Python 3.12.4
```

Python reads the command `python3`, finds the installed program and prints its version. If you see `Python 3.11` or higher, you can skip to the virtual environment section. If you see `command not found`, install Python as below. Use `python3` rather than `python`, because on many systems plain `python` is missing or points to an old version.

## Install on macOS

You have two good options:

1. Download the installer from python.org/downloads, open the file and follow the prompts.
2. If you use the Homebrew package manager (brew.sh), run:

```bash
brew install python
```

Homebrew downloads Python and puts `python3` on your path. A **path** is the list of folders your terminal searches when you type a command.

## Install on Linux

Use your distribution's package manager. On Debian or Ubuntu:

```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv
```

`sudo` means "run as administrator". `python3-pip` gives you the `pip` installer, and `python3-venv` gives you virtual environments (Ubuntu splits it out, which surprises many beginners). On Fedora use `sudo dnf install python3 python3-pip`, and on Arch use `sudo pacman -S python python-pip`.

## Verify and run a script

```bash
python3 --version
pip3 --version
```

```text
Python 3.12.4
pip 24.0 from /usr/lib/python3/dist-packages/pip (python 3.12)
```

**pip** is Python's package installer. Now create a file called `hello.py` containing `print("Hello, AI world!")` and run it from the same folder:

```bash
python3 hello.py
```

```text
Hello, AI world!
```

## Virtual environments

Imagine each project has its own toolbox. A **virtual environment** (venv) is exactly that: a private folder of installed packages for one project. Without it, every project shares one pile of packages, and a project that needs version 1 of a library breaks when another needs version 2.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install requests
deactivate
```

Step by step: `python3 -m venv .venv` creates a folder named `.venv`. `source .venv/bin/activate` switches your terminal to use it, and the prompt gains a `(.venv)` prefix. `pip install requests` installs a package into only that folder. `deactivate` returns you to normal. Activate again each time you open a new terminal.

## Common mistakes

- `command not found: python` - use `python3`, or activate your venv, which provides `python`.
- `No module named venv` on Ubuntu - install `python3-venv` with apt.
- Installing packages with `sudo pip` - avoid this; use a venv instead.
- Forgetting to activate, then wondering why `pip install` packages are "missing" later.

## Practice

Create a folder `ai-practice`, make a venv inside it, activate it and confirm which Python is used.

**Solution**

```bash
mkdir ai-practice
cd ai-practice
python3 -m venv .venv
source .venv/bin/activate
python --version
```

After activation, `python` points at the venv's copy, so the version prints without needing `python3`. The prompt shows `(.venv)` to confirm.

## Key takeaways

- Check with `python3 --version` before installing anything.
- macOS: python.org installer or `brew install python`; Linux: your package manager.
- `pip` installs packages; a venv keeps them separate per project.
- Activate with `source .venv/bin/activate`, leave with `deactivate`.
