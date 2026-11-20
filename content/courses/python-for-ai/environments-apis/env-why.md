## Why this matters

You finish a small Pandas project in March. In September you start a second project and install the newest Pandas, because that is what the installer gives you. The first project now fails with a strange error, because the newer Pandas behaves differently in one place. You did not change a single line of the first project, yet it broke. The cause is that both projects share one set of installed packages. A **virtual environment** fixes this by giving each project its own set.

## The idea

When you install a package with `python -m pip install`, the files are copied into a folder called **site-packages** that belongs to one Python installation. Every script run by that Python looks there when it meets an `import`. You met this in module 5: `import numpy` works only after NumPy is installed in the Python you are running.

That is fine for one project. With two projects it causes a **dependency clash**: a **dependency** is a package your project needs, and a clash happens when two projects need different versions of the same package. A folder can hold only one version at a time, so one project always loses.

A **virtual environment** is a private folder that holds its own copy of site-packages (plus a small launcher for Python). When you switch an environment on, which is called **activating** it, the `python` and `python -m pip` commands in that terminal use that private folder instead of the shared one. Each project gets its own environment, and the clash disappears.

<figure class="diagram">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="env-why-t env-why-d">
<title id="env-why-t">Shared packages versus one environment per project</title><desc id="env-why-d">On the left, project A and project B both use one shared site-packages folder that can hold only one Pandas version. On the right, project A has its own folder with an older Pandas and project B has its own folder with a newer Pandas.</desc>
<defs><marker id="ah-env-why" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<rect class="d-box" x="20" y="30" width="150" height="44" rx="8"/><text class="d-txt" x="95" y="57">Project A</text>
<rect class="d-box" x="20" y="150" width="150" height="44" rx="8"/><text class="d-txt" x="95" y="177">Project B</text>
<rect class="d-box warn" x="230" y="85" width="220" height="70" rx="8"/><text class="d-txt" x="340" y="115">one site-packages</text><text class="d-sub" x="340" y="138">only one pandas version fits</text>
<path class="d-line" d="M170 52L230 100" marker-end="url(#ah-env-why)"/><path class="d-line" d="M170 172L230 140" marker-end="url(#ah-env-why)"/>
<rect class="d-box" x="500" y="20" width="240" height="90" rx="8"/><text class="d-txt" x="620" y="48">Project A + its own folder</text><text class="d-sub" x="620" y="76">pandas 2.1</text>
<rect class="d-box" x="500" y="135" width="240" height="90" rx="8"/><text class="d-txt" x="620" y="163">Project B + its own folder</text><text class="d-sub" x="620" y="191">pandas 2.2</text>
</svg>
</figure>

An environment does not copy Python itself in full. It links back to the Python that created it, so it is small and quick to make. It also holds no code of yours. Your scripts stay in the project folder, and the environment is only where the installed packages live.

## Example

Python can tell you which environment it is running in. Every Python has two values in the `sys` module, which comes with Python: `sys.prefix` (the folder of the environment in use) and `sys.base_prefix` (the folder of the Python that created it). They match for the main installation and differ inside a virtual environment.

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

Run with the main installation, the output looks like this (your folders will differ):

```text
Python executable: C:\Users\asha\AppData\Local\Programs\Python\Python311\python.exe
Environment folder: C:\Users\asha\AppData\Local\Programs\Python\Python311
Base installation: C:\Users\asha\AppData\Local\Programs\Python\Python311
Using the main Python installation
```

The next lesson creates an environment and runs this same script again. After activation, the executable and the environment folder point into your project, and the last line says "Inside a virtual environment".

You can also see where one package lives, which shows you the folder that holds it:

```python
# where_is_numpy.py - find the folder a package was installed into
import numpy

print(numpy.__version__)
print(numpy.__file__)
```

Notice:

1. The path printed by `numpy.__file__` ends with `site-packages\numpy\__init__.py` (or `site-packages/numpy/...` on macOS and Linux).
2. The folder before `site-packages` is the environment's folder. Two environments hold two separate copies, which may be two different versions.

## Common mistakes

- **Installing everything into the main Python.** It works for weeks, then a clash appears. The fix is to make one environment per project from the start.
- **Thinking an environment is a different Python version.** It uses the Python that created it. To use another version, create the environment with that Python.
- **Copying or moving an environment folder to another place.** The folder stores absolute paths, so it stops working. Make a new environment and reinstall from a list of packages (the pip lesson shows how).
- **Putting your own scripts inside the environment folder.** The folder is disposable. Keep code in the project folder beside it.
- **Assuming a notebook sees the environment automatically.** A notebook runs on a **kernel** (module 1), and the kernel must be set to the Python of the environment. The next lesson shows this for VS Code.

## Try it

Save the first script above as `where_am_i.py` and run it with `python where_am_i.py` (`python3` on macOS and Linux). Then run `python -m pip list` and look at how many packages the main installation already holds.

Expected result: the script prints four lines ending with `Using the main Python installation`, unless you already use an environment. The pip list shows a table of package names and versions, and your numbers will differ from other people's.

## Recap

- Installed packages live in a site-packages folder that belongs to one Python installation.
- Two projects that need different versions of one package clash if they share that folder.
- A virtual environment is a private folder of packages for one project, switched on by activating it.
- `sys.prefix` differs from `sys.base_prefix` when you are inside an environment.
- Code stays in the project folder; the environment folder holds only installed packages and can be thrown away.
