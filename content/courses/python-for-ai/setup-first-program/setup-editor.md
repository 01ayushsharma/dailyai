## Why this matters

You can write Python in any plain text editor, but a good code editor makes beginner life much easier. It colours your code so typos stand out, underlines mistakes before you run anything, and runs your file with one click. **Visual Studio Code** (VS Code) is a free editor from Microsoft that works the same on Windows, macOS and Linux, and it is what this course uses in its screenshots and instructions. Ten minutes of setup now saves you a lot of confusion later.

## The idea

A few words first:

- **Editor**: the program you type code into. VS Code is one; others include PyCharm and Sublime Text. Any of them is fine, but the steps below are for VS Code.
- **Extension**: an add-on that teaches VS Code a new skill. Out of the box VS Code knows nothing special about Python; the **Python extension** published by Microsoft adds running, error underlining, suggestions while you type and a debugger. Installing it may also install a few companion extensions (for example Pylance, which powers the suggestions). That is expected.
- **Workspace**: the folder you open in VS Code. Opening a whole folder, not a single file, lets VS Code keep that project's files and settings together.
- **Interpreter**: the Python program that runs your code (the one you installed in the previous lessons). If you have more than one Python, you tell VS Code which one to use.
- **Integrated terminal**: a terminal built into the bottom of the VS Code window, so you do not need to switch between windows.
- **Command Palette**: a search box for every VS Code command. Open it with Ctrl+Shift+P (Cmd+Shift+P on a Mac) and type part of a command's name.

Menu names move around between VS Code versions. If something here looks slightly different, the Command Palette will still find the command by name.

## Example

**Step 1: install VS Code.** Download it from code.visualstudio.com and install it with the default options.

**Step 2: add the Python extension.** Open VS Code, click the Extensions icon in the bar on the left (it looks like four small squares), search for `Python`, pick the one whose publisher is **Microsoft**, and click Install.

**Step 3: open a project folder.** Make a new folder called `python-for-ai` somewhere easy to find, such as your Documents folder. In VS Code choose File, then Open Folder, and select it. If VS Code asks whether you trust the authors of the files in this folder, choose Yes: they are your own files.

**Step 4: create a file.** In the Explorer panel on the left, click the New File icon and name the file `check_setup.py`. The `.py` ending tells VS Code (and you) that it is a Python file. Type this in and save with Ctrl+S (Cmd+S on a Mac):

```python
import sys

print("VS Code is running Python", sys.version_info.major, sys.version_info.minor)
print("Interpreter:", sys.executable)
print("Setup looks good!")
```

**Step 5: choose the interpreter.** Open the Command Palette, type `Python: Select Interpreter` and press Enter. A list of the Pythons VS Code found appears; choose the version you installed (3.11 or newer). The chosen version then shows near the bottom right of the window, and clicking it opens the same list again.

**Step 6: run it.** With `check_setup.py` open, click the **Run Python File** button (a small triangle at the top right of the editor). The integrated terminal opens at the bottom and shows something like:

```text
VS Code is running Python 3 12
Interpreter: C:\Users\you\AppData\Local\Python\...\python.exe
Setup looks good!
```

Your version numbers and path will differ. What matters is that the version is 3.11 or newer and the path matches the Python you installed.

You can also run the file by typing the command yourself. Open the terminal with Ctrl+` (the backtick key, usually left of 1) and run `python check_setup.py` on Windows, or `python3 check_setup.py` on macOS and Linux. Both ways do the same thing.

### Shortcuts worth learning now

| Action | Windows / Linux | macOS |
|---|---|---|
| Command Palette | Ctrl+Shift+P | Cmd+Shift+P |
| Show or hide the terminal | Ctrl+` | Ctrl+` |
| Save the file | Ctrl+S | Cmd+S |
| Comment or uncomment a line | Ctrl+/ | Cmd+/ |
| Open a file by name | Ctrl+P | Cmd+P |

## Common mistakes

- **Running before saving.** An unsaved file shows a dot on its tab instead of an X, and you may run the old version. Save first, or turn on File, then Auto Save.
- **Opening one file instead of the folder.** VS Code then cannot find files next to it and may pick the wrong interpreter. Use File, then Open Folder.
- **No Run button.** The Python extension is missing or the file does not end in `.py`. Check both.
- **Wrong Python version printed.** VS Code chose a different interpreter. Run `Python: Select Interpreter` again and pick the right one.
- **Red squiggly lines everywhere.** These are hints, not failures. Hover over one to read what the editor thinks is wrong. The file still runs, and the terminal output is the final word.

## Try it

In the same folder, create `about_me.py` that prints two lines: your first name, and the sentence `I am learning Python for AI`. Run it with the Run button, then run it again by typing the command in the integrated terminal.

Expected result: both runs print the same two lines, for example:

```text
Asha
I am learning Python for AI
```

If the terminal says it cannot open the file, check that the terminal is in your `python-for-ai` folder (the folder name appears in the prompt) and that the file is saved.

## Recap

- Install VS Code, then the Python extension published by Microsoft.
- Open a whole folder as your workspace and create files ending in `.py`.
- Pick your Python with `Python: Select Interpreter`; the chosen version shows at the bottom right.
- Run with the Run Python File button or by typing `python file.py` in the integrated terminal (Ctrl+`).
