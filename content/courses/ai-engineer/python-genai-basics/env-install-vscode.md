Visual Studio Code (VS Code) is a free code editor that many AI engineers use every day. It colours your code, spots mistakes and lets you run Python without leaving the window. Menu names change between versions, so if something looks different, check the official docs at code.visualstudio.com.

## Install VS Code and the Python extension

1. Download the installer for your system from code.visualstudio.com and run it with the default options.
2. Open VS Code and click the Extensions icon in the left bar (four squares).
3. Search for **Python**, choose the one published by Microsoft and click Install.

An **extension** is an add-on that teaches the editor new skills. The Python extension adds running, debugging and helpful suggestions.

## Open a project folder

Use File, then Open Folder, and pick (or create) a folder such as `ai-practice`. Working inside one folder per project keeps your files, your virtual environment and your settings together. Click the New File icon in the Explorer panel, name it `hello.py`, and type:

```python
print("Hello from VS Code!")
```

## Choose the interpreter

The **interpreter** is the Python program VS Code uses to run your code. If you made a virtual environment (`.venv`) in the project folder, VS Code usually offers to use it. Otherwise press Ctrl+Shift+P (Cmd+Shift+P on Mac) to open the **Command Palette**, a search box for every command, type `Python: Select Interpreter` and choose the one whose path contains `.venv`. The chosen version appears at the bottom right of the window.

## Run your file

Click the Run Python File button (a small triangle at the top right) while `hello.py` is open.

```text
Hello from VS Code!
```

VS Code opens the **integrated terminal**, a command line built into the editor, and runs your file there. You can also open it yourself with Ctrl+` (backtick) and type `python hello.py`. In that terminal, a venv activates automatically when the interpreter is selected.

## Useful shortcuts

| Action | Windows / Linux | Mac |
| --- | --- | --- |
| Command Palette | Ctrl+Shift+P | Cmd+Shift+P |
| Open or hide terminal | Ctrl+` | Ctrl+` |
| Save file | Ctrl+S | Cmd+S |
| Comment or uncomment line | Ctrl+/ | Cmd+/ |
| Find in file | Ctrl+F | Cmd+F |
| Quick open a file | Ctrl+P | Cmd+P |

## Troubleshooting

| Problem | Likely fix |
| --- | --- |
| No Run button | Install the Python extension and make sure the file ends in `.py`. |
| Wrong Python version | Run `Python: Select Interpreter` again. |
| `ModuleNotFoundError` for a package you installed | You installed it in a different environment. Select the venv interpreter, then `pip install` again. |
| `python` not recognised in terminal | Reinstall Python with PATH ticked, or use `py` on Windows. |
| Venv will not activate on Windows | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`. |

## Common mistakes

- Opening a single file instead of the folder, so VS Code cannot find your `.venv`.
- Forgetting to save before running; an unsaved dot appears on the tab.
- Installing packages in one terminal but running with a different interpreter.

## Practice

Create a project that prints your name and the Python version.

**Solution**

```python
import sys

print("Hello, I am learning AI engineering")
print(sys.version)
```

`sys.version` is text describing the Python that is running. If it shows the version of your `.venv`, you chose the interpreter correctly.

## Key takeaways

- Install VS Code and Microsoft's Python extension.
- Open a project folder, not just one file.
- Use `Python: Select Interpreter` to pick your `.venv`.
- Run with the triangle button or `python file.py` in the integrated terminal.
