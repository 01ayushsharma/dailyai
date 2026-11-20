## Why this matters

Typing lines at the `>>>` prompt is great for a quick check, but everything is gone the moment you close the window. Real work lives in **scripts**: files of Python code that you save, change and run again whenever you like. Every project in this course, from a tiny calculator to a data report, is a script (or several). This lesson shows the whole loop: write, save, run, change, run again.

## The idea

- A **script** is a plain text file containing Python code, saved with a name ending in `.py`, such as `recipe_card.py`.
- When you **run** a script, the Python interpreter reads it **from the top line to the bottom line, one line at a time**, and does what each line says. When it reaches the end, the script stops.
- **`print()`** is a **function**: a named, ready-made action. You **call** it by writing its name followed by round brackets. Whatever you put inside the brackets is shown in the terminal. Text must go inside quote marks, `"like this"`; the quotes tell Python "this is text, not code". A piece of text in quotes is called a **string**.
- You can give `print()` several things separated by commas. It shows them on one line with a space between each. Numbers do not need quotes: `print("Servings:", 4)` shows `Servings: 4`.
- `print()` with nothing inside prints an empty line, which is handy for spacing.
- A **comment** starts with `#`. Python ignores everything from the `#` to the end of that line. Comments are notes for people, including you in three weeks' time.

To run a script from a terminal, the terminal must be "in" the folder that holds the file. The folder a terminal is working in is its **current directory**, and the `cd` command ("change directory") moves it:

```bash
cd Documents/python-for-ai
python recipe_card.py
```

On Windows you can use either slash in `cd`. On macOS and Linux type `python3` instead of `python`. In VS Code you can skip `cd` because the integrated terminal already starts in your project folder, and the Run Python File button does all of this for you.

## Example

In your `python-for-ai` folder, create `recipe_card.py`, type this in and save it:

```python
# recipe_card.py - prints a simple recipe card
# Lines that start with # are comments: Python skips them.

print("=== Masala chai ===")
print("Serves:", 2)
print("Time:", 10, "minutes")
print()  # an empty line

print("You need:")
print("- 2 cups water")
print("- 1 cup milk")
print("- 2 tsp tea leaves")
print("- 1 small piece ginger")
print()

print("Steps:")
print("1. Boil the water with the ginger.")
print("2. Add the tea leaves and simmer for 2 minutes.")
print("3. Add the milk, bring to a boil, strain and serve.")
```

Run it with the Run button in VS Code, or from a terminal in the same folder with `python recipe_card.py`:

```text
=== Masala chai ===
Serves: 2
Time: 10 minutes

You need:
- 2 cups water
- 1 cup milk
- 2 tsp tea leaves
- 1 small piece ginger

Steps:
1. Boil the water with the ginger.
2. Add the tea leaves and simmer for 2 minutes.
3. Add the milk, bring to a boil, strain and serve.
```

Notice three things:

1. The output appears in exactly the order of the `print` lines. Swap two lines in the file and their output swaps too.
2. The comments never appear in the output, including the one at the end of the `print()` line.
3. `print("Serves:", 2)` put a space between `Serves:` and `2` on its own. That is what the comma does.

Now change the card: make it serve 4 people and double each amount. Save, run again, and the new card appears. That edit, save, run loop is how you will work for the rest of the course.

### Quotes inside text

If your text contains an apostrophe, wrap it in double quotes. If it contains double quotes, wrap it in single quotes. Python accepts both kinds, as long as the opening and closing marks match:

```python
print("Don't let the milk boil over.")
print('The recipe says "strain well".')
```

```text
Don't let the milk boil over.
The recipe says "strain well".
```

## Common mistakes

- **Forgetting to save.** You run the old version of the file and wonder why nothing changed. Save (Ctrl+S or Cmd+S) before every run.
- **"can't open file ... No such file or directory".** The terminal is in a different folder from the script, or the name is misspelt. Use `cd` to move to the right folder; on macOS and Linux `ls` lists the files there, on Windows PowerShell `ls` or `dir` does the same.
- **`Print` with a capital P.** Python is **case sensitive**: `print` and `Print` are different names, and only the lowercase one exists.
- **Missing quote or bracket**, as in `print("Serves:", 2` or `print("Steps:)`. Python refuses to run the file at all. The lesson on reading tracebacks shows how to find these quickly.
- **Saving as `recipe_card.py.txt`.** Some editors add `.txt` silently. Check the full name in VS Code's Explorer panel.
- **Typing `python recipe_card.py` at the `>>>` prompt.** That is a terminal command, not Python code. Type `exit()` first to get back to the terminal.

## Try it

Write a script called `my_week.py` that prints a three-line plan for the week, with a comment at the top saying what the script does, and an empty line before a final line that uses a comma to show a number.

Expected result, with your own text:

```text
Monday: install Python
Wednesday: write my first script
Friday: read my first traceback

Hours planned: 3
```

Check: the comment does not appear in the output, there is exactly one empty line, and `Hours planned: 3` has a single space after the colon.

## Recap

- A script is a `.py` text file; Python runs it from top to bottom, one line at a time.
- `print()` shows values; commas separate several values with a space, and `print()` alone prints an empty line.
- Text goes in matching quotes; numbers do not need quotes.
- `#` starts a comment that Python ignores.
- Run a script with the Run button or `python file.py` (macOS and Linux: `python3`) from the folder that holds it.
