## Why this matters

A lot of AI work is exploring: load some data, look at it, try one idea, look again. Running a whole script each time you want to peek at one value gets slow. **Notebooks** let you run code in small pieces and see each result right under the code that made it. Most data and AI tutorials you will meet are notebooks, and browser notebooks such as Google Colab let you run Python with nothing installed at all. Knowing how they work, and where they trip people up, saves you hours.

## The idea

A **notebook** is a document made of **cells**, stacked from top to bottom. There are two kinds:

- **Code cells** hold Python. You run one cell at a time, and its output appears directly below it.
- **Text cells** (also called Markdown cells) hold notes, headings and explanations. They make a notebook read like a report.

Behind every notebook runs a **kernel**: a Python process that stays alive while the notebook is open and remembers everything the cells have done so far. That memory is the notebook's **state**. It is what makes notebooks fast to work with, and also what makes them confusing, because the state depends on **which cells you ran, in what order**, not on the order the cells appear on the page.

Two more notebook habits differ from scripts:

- If the **last line of a cell** is a value on its own (not a `print`), the notebook shows that value. In a script, a bare value on its own line shows nothing; you need `print()`.
- Each code cell gets a number like `[3]` after it runs. The numbers show the order cells actually ran in. If they jump around, so does your state.

The usual notebook file ends in `.ipynb` (from IPython, the project Jupyter grew out of). You can open notebooks in three common places:

| Where | What you need | Good for |
|---|---|---|
| **Google Colab** (colab.research.google.com) | A browser and a Google account | Starting instantly, sharing, trying code on a machine with no Python |
| **VS Code** | The Jupyter extension; VS Code offers to install the small `ipykernel` package the first time you run a cell | Working on your own files next to your scripts |
| **JupyterLab** | Installing it with pip (module 10 covers installing packages) | A browser-based notebook app on your own machine |

## Example

Open a new notebook: in Colab choose File, then New notebook; in VS Code open the Command Palette and run `Create: New Jupyter Notebook`. Then type these two cells. (The line `cups_per_day = 3` stores the value 3 under the name `cups_per_day`; module 2 explains this properly.)

```python
# Cell 1
cups_per_day = 3
print("Cups per day:", cups_per_day)

# Cell 2
cups_per_week = cups_per_day * 7
cups_per_week
```

Run each cell with **Shift+Enter** (it runs the cell and moves to the next one). In the notebook you see:

```text
Cups per day: 3      <- under cell 1
21                   <- under cell 2: the last line's value is shown
```

Now try the same code as a script. Paste both cells into `tea.py` and run it: you only get `Cups per day: 3`. The bare `cups_per_week` line shows nothing in a script.

**Watch the state go stale.** Back in the notebook, change cell 1 to `cups_per_day = 4` but **do not run it**. Run only cell 2. It still shows `21`, because the kernel still remembers 3. The page says 4, the kernel says 3. Now run cell 1, then cell 2: you get `28`.

The fix for "my notebook says something odd" is almost always the same: **restart the kernel and run all cells from the top.** Both Colab and VS Code have this in their menus (look for "Restart" and "Run all"; the exact wording changes between versions). If the notebook still works after that, it really works.

### Notebook or script?

| Use a notebook when | Use a script when |
|---|---|
| You are exploring data and want to see each step | The code must run the same way every time |
| You want charts and notes next to the code | Someone else (or a scheduler) will run it |
| You are following a tutorial cell by cell | It will grow beyond a page or two |
| You are sharing a short analysis as a report | You want tidy history in version control |

A common pattern in AI teams: explore in a notebook, then move the code that works into a script once you know what you want.

## Common mistakes

- **Running cells out of order** and trusting the result. Before sharing or drawing conclusions, restart and run all.
- **Deleting a cell and still using its result.** The kernel remembers the value even though the code is gone, so the notebook breaks for the next person. Restart and run all reveals it.
- **Expecting a bare value to print in a script.** Only the last line of a notebook cell is shown automatically; in scripts, use `print()`.
- **Uploading private data to a browser notebook.** Colab runs on Google's servers. Do not upload company, customer or personal data unless your organisation allows it.
- **Losing work in Colab.** The machine behind a Colab notebook is temporary; files you create there disappear when the session ends. Keep the notebook saved to your Drive and download any results you need.

## Try it

In a new notebook, make three cells: cell 1 stores `minutes_per_day = 20`, cell 2 computes `minutes_per_day * 7` as its last line, and cell 3 is a text cell explaining what the notebook does. Run cells 1 and 2. Then change cell 1 to `30` and run only cell 2.

Expected result: the first run of cell 2 shows `140`. After the edit, running only cell 2 still shows `140`, because the kernel never saw the change. Restart and run all, and it shows `210`.

## Recap

- A notebook is a list of code and text cells, run one cell at a time, with output below each cell.
- The kernel remembers everything run so far; that state depends on run order, not page order.
- The last bare value in a cell is displayed; scripts need `print()`.
- Restart the kernel and run all cells before you trust or share a notebook.
- Notebooks suit exploring and explaining; scripts suit code that must run the same way every time.
