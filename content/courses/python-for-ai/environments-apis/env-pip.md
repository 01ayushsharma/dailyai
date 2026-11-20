## Why this matters

An empty environment is only useful once you fill it. You also need a way to tell someone else, or your future self on a new laptop, exactly which packages the project needs. A message such as "install pandas and requests" is not enough: which versions? The answer is a plain text file called `requirements.txt`, and pip can both write it and read it back to rebuild the environment in a minute.

## The idea

**pip** is Python's package installer. It downloads a package from the **Python Package Index** (PyPI), the public online catalogue of packages, and copies it into the active environment. Always run it as `python -m pip` (module 1) with the environment activated.

Commands you will use daily:

| Goal | Command |
|---|---|
| Install a package | `python -m pip install "requests==2.32.*"` |
| See what is installed | `python -m pip list` |
| See details of one package | `python -m pip show requests` |
| Remove a package | `python -m pip uninstall requests` |
| Save the installed list | `python -m pip freeze > requirements.txt` |
| Install a saved list | `python -m pip install -r requirements.txt` |

### Version specifiers

A **version** is a number such as `2.32.3`, read as major, minor and patch. The text after the package name says which versions are acceptable:

- `requests==2.32.3` means exactly this one.
- `requests==2.32.*` means any 2.32 release, so you receive small bug fixes but not a bigger change. This is the style used in this course.
- `requests>=2.32,<3` means this one or newer, but below version 3.
- No specifier means "the newest", which is the risky choice for a project you want to keep working.

Quotes protect characters such as `>`, `<` and `*` from the terminal, which would otherwise treat `>` as "write to a file".

### The requirements file

A **requirements file** is a text file with one package per line. Two ways to make one:

- **By hand**, listing only the packages you chose, with the version style above. It stays short and readable.
- **With `pip freeze`**, which lists everything installed, including packages your packages pulled in (their own dependencies), each pinned to an exact version. It reproduces your environment precisely but is long.

For a small project, a hand-written file with `==x.y.*` lines is a good start. To rebuild on a new machine, create an environment, activate it and run `python -m pip install -r requirements.txt`.

## Example

Here is a `requirements.txt` for a small data project. Save it in the project folder:

```text
pandas==2.2.*
numpy==1.26.*
matplotlib==3.10.*
requests==2.32.*
python-dotenv==1.0.*
```

With the environment active, install everything in one go:

```powershell
python -m pip install -r requirements.txt
```

On macOS and Linux the command is the same once the environment is active, because activation makes `python` point at the environment.

To check what you really got, ask Python itself. The standard library module `importlib.metadata` reports the installed version of a package:

```python
# check_versions.py - compare installed packages with what we expect
from importlib.metadata import PackageNotFoundError, version

wanted = ["pandas", "numpy", "requests", "not-a-real-package"]

for name in wanted:
    try:
        print(name, version(name))
    except PackageNotFoundError:
        print(name, "is not installed here")
```

With the requirements installed, you would see something like this (your versions will differ within the ranges you pinned):

```text
pandas 2.2.3
numpy 1.26.4
requests 2.32.3
not-a-real-package is not installed here
```

Notice:

1. `PackageNotFoundError` is an exception (module 6), so the missing package becomes a friendly line, not a traceback.
2. The patch numbers (`.3`, `.4`) come from the `*` in your file. A teammate who installs a month later may get a newer patch, which is intended.

### Reproducing an environment

When a project works and you want an exact snapshot, run `python -m pip freeze > requirements.lock.txt`. Keep that file next to the short hand-written one. Someone who needs the identical setup installs the lock file; someone who wants fresh patch releases installs the short one. For this course, one short file is enough.

Update requirements deliberately. Change a version in the file, install again, rerun your script and keep the change only if it still works. Do not run upgrades the night before a deadline.

## Common mistakes

- **`ERROR: Could not find a version that satisfies the requirement`.** The name is misspelt or that version does not exist. Check the spelling and the list of released versions on pypi.org.
- **Installing into the wrong Python.** A package installs fine but `import` fails. Activate the environment and use `python -m pip`, never plain `pip`.
- **Forgetting quotes.** `pip install pandas>=2` writes the output of pip into a file called `=2` instead of installing what you meant. Quote the whole requirement.
- **Committing a giant `pip freeze` from the main Python.** It lists unrelated packages. Freeze only from a clean project environment.
- **Leaving packages unpinned.** A fresh install months later gets new major versions and old code breaks. Pin at least the major and minor numbers.

## Try it

In an activated, empty environment, save the five-line `requirements.txt` above, install it and run `check_versions.py`. Then run `python -m pip freeze` on screen (without writing a file) to see how much longer the full list is.

Expected result: the script prints the three real versions within your pinned ranges, then `not-a-real-package is not installed here`. The freeze output lists more than five lines, because it includes the dependencies of your packages.

## Recap

- `python -m pip install` puts a package into the active environment; `pip list` shows what is there.
- A version specifier such as `==2.2.*` accepts small updates and blocks surprise big ones.
- `requirements.txt` lists the packages one per line, and `pip install -r requirements.txt` rebuilds the environment.
- `pip freeze` captures every package at exact versions, which is thorough but long.
- Change versions on purpose and test after each change.
