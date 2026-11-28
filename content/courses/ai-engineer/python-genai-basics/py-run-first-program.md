Python is a programming language, which means it is a way of writing instructions that a computer can follow. In this lesson you will set Python up, run your very first program and learn how to read an error message without panic.

## Why Python for GenAI?

Almost every tool you will meet in generative AI - the libraries that call chat models, prepare data or build apps - has a Python version, and usually Python comes first. It also reads close to plain English, which makes it a gentle first language. You do not need any earlier experience here.

## Where will your code run?

You need two things: Python itself, and a place to type code.

| Option | Good for | Notes |
| --- | --- | --- |
| Python from python.org plus a terminal | Learning how things really work | Free. Download the installer for your system. |
| VS Code with the Python extension | Daily work | Free editor. Gives colours, hints and a built-in terminal. |
| Google Colab | Starting in two minutes | Runs in the browser, nothing to install, needs a Google account. |

On Windows, tick "Add Python to PATH" in the installer. A terminal is simply a window where you type commands. To check the install, type this:

```bash
python --version
```

You should see something like `Python 3.12.4`. On macOS and Linux the command is often `python3 --version`. Any 3.11 or newer is fine.

## Your first program

A program is just a text file of instructions. Create a file called `hello.py` and put this in it:

```python
print("Hello, world")
# Hello, world
```

Here is what Python does:

1. `print` is a built-in function, a ready-made action. This one shows text on the screen.
2. The round brackets `( )` hold what you give to the function.
3. `"Hello, world"` is a string, which means text. The quote marks tell Python "this is text, not a command".

Run it from the terminal, in the same folder as the file:

```bash
python hello.py
```

The words `Hello, world` appear. If you change the text between the quotes, the output changes with it. In Colab, type the line in a cell and press the play button instead.

## Top to bottom

Python reads a file from the first line to the last, one line at a time, in order.

```python
print("Loading model")
print("Model ready")
# Loading model
# Model ready
```

The first line runs completely, then the second. Swap the lines and the messages swap too. Order matters.

## Comments

A comment is a note for humans. Python ignores everything from a `#` to the end of the line.

```python
# Greet the user
print("Hi!")  # this note sits after the code
# Hi!
```

Use comments to explain why you did something. They never change the output.

## Reading your first error

Everyone gets errors, every day, including experienced engineers. An error is Python telling you what it could not understand. Try this misspelt line:

```python
pritn("Hello")
```

Python replies with something like:

```text
Traceback (most recent call last):
  File "hello.py", line 1, in <module>
    pritn("Hello")
NameError: name 'pritn' is not defined
```

Read it from the bottom. The last line names the kind of error (`NameError`) and the reason (Python does not know the name `pritn`). The lines above tell you the file and the line number. Fix the spelling and it works.

## Common mistakes

- Missing closing quote: `print("Hello)` gives `SyntaxError: unterminated string literal`. Add the second quote.
- Missing bracket: `print("Hello"` gives `SyntaxError: '(' was never closed`. Add the `)`.
- Capital letters: `Print("Hello")` gives `NameError: name 'Print' is not defined`. Python is case sensitive, so use lowercase `print`.
- Running `python` in the wrong folder gives `can't open file`. Move to the folder holding your file first.

## Practice

Write a program that prints two lines: `Welcome to GenAI` and `Let's begin`, with a comment above them.

**Solution**

```python
# My first two-line program
print("Welcome to GenAI")
print("Let's begin")
# Welcome to GenAI
# Let's begin
```

The comment is ignored. Each `print` runs in turn, so the lines appear in the same order you wrote them. The apostrophe inside the double quotes is fine because the text started with a double quote.

## Key takeaways

- Python reads your file from top to bottom, one line at a time.
- `print("text")` shows text on the screen.
- Everything after `#` is a comment and is ignored.
- Read errors from the bottom line upwards: the kind of error, then where it happened.
- Mistakes are normal and the error message is your helper.
