These questions come up in screening calls and early technical rounds for junior AI, data and Python roles, and the later ones show up in more senior conversations about tooling and reproducibility. Each model answer is short enough to say out loud in under a minute. Read the question, answer it yourself first, then compare. They also appear as practice flashcards.

**Q1. What is Python, and why is it used so much in AI work?**

Python is a general-purpose programming language that is known for being easy to read. Code is written in plain text files and run by a program called the Python interpreter. Its main strength for AI is the ecosystem around it: mature libraries for numbers (NumPy), tables of data (Pandas), machine learning (scikit-learn, PyTorch) and official client libraries from model providers. That means most AI tasks start from existing, well-tested code instead of from scratch. It is also quick to experiment in, especially with notebooks.

**Q2. What is the difference between the Python interpreter and a Python script?**

A script is a text file, usually ending in `.py`, that contains Python code. The interpreter is the installed program that reads that code and carries it out, from top to bottom. You run a script by handing it to the interpreter, for example `python report.py`. You can also use the interpreter without a script by starting it on its own and typing lines at the `>>>` prompt, which is handy for quick checks but keeps nothing once you exit.

**Q3. What is PATH, and why might "python is not recognized" appear right after installing Python?**

PATH is an environment setting that lists the folders a terminal searches when you type a command. If the folder containing the Python program is not on PATH, the terminal cannot find `python`, even though it is installed. Common causes are an installer option that was not ticked, or a terminal window that was opened before the install and still has the old PATH. Reopening the terminal fixes the second case. On Windows, the `py` command from Python's install manager is a reliable alternative, and on macOS and Linux the command is usually `python3`.

**Q4. What is the difference between a syntax error and a runtime exception?**

A syntax error means the code breaks Python's grammar rules, such as an unclosed bracket or a missing colon, so the interpreter cannot read the file and nothing in it runs. A runtime exception happens while the code is running and valid so far, for example using an unknown name (`NameError`) or adding text to a number (`TypeError`). With a runtime exception, every line before the failing one has already run, so you may see partial output first. Syntax errors are found before execution; exceptions only appear when the failing line is actually reached.

**Q5. How do you read a Python traceback?**

I start at the bottom line, which gives the exception type and a message describing what went wrong. Just above it are the failing line of code, with markers under the exact part that failed, and the file name and line number. If the traceback is long because the code called into libraries, I look for the last `File` line that points to our own code, because that is usually where the fix belongs. Then I ask what value Python actually had on that line compared with what I expected. I fix one thing, rerun and read the next message.

**Q6. When would you use a notebook instead of a script, and what are the risks of notebooks?**

Notebooks are great for exploration: loading data, looking at it, plotting and trying ideas in small steps, with results and notes kept together. Scripts are better for code that must run the same way every time, be reviewed, be scheduled or be reused. The main notebook risk is hidden state: the kernel remembers whatever was run, in whatever order, so a notebook can show results that the code on the page would not reproduce. Deleted cells whose values are still in memory are a classic example. Notebook files also mix code with outputs, which makes changes harder to review in version control.

**Q7. How do you check which Python installation is running your code, and why would you need to?**

Inside Python, `import sys` and then `print(sys.executable)` shows the full path of the running interpreter, and `sys.version` shows its version. From a terminal, `python --version` shows the version, and `where python` on Windows or `which python3` on macOS and Linux shows which file runs. You need this because many machines have several Pythons: a system one, one you installed, and later one per project. A very common bug is installing a package into one Python and running the code with another, which shows up as a `ModuleNotFoundError` for a package you are sure you installed.

**Q8. Why do many teams write `python -m pip install ...` instead of just `pip install ...`?**

`python -m pip` runs pip as a module of the exact interpreter that `python` refers to, so packages are guaranteed to go into that interpreter. A plain `pip` command is a separate program found through PATH, and it can belong to a different Python than the one you will run your code with. Using the `-m` form removes that whole class of "installed but cannot import" problems. It works the same way with `python3 -m pip` on macOS and Linux.

**Q9. Is Python interpreted or compiled?**

Both, in a sense. The standard implementation, CPython, first compiles your source code into bytecode, a lower-level set of instructions for Python's own virtual machine, and then the interpreter executes that bytecode. For imported modules, the bytecode is cached in `.pyc` files inside `__pycache__` folders so later runs can skip the compile step. This is different from languages such as C, which compile ahead of time to machine code for a specific processor. In everyday conversation Python is called interpreted because you run source files directly, without a separate build step.

**Q10. You are handed a notebook that produced the numbers in last week's report. How do you make sure the analysis is reproducible?**

First, I restart the kernel and run every cell from the top, in order, to check that the notebook actually produces the reported numbers without hidden state. I record the Python version and the versions of the libraries it uses, so someone else can recreate the same environment; module 10 covers doing that with a virtual environment and a requirements file. I make sure data comes from a clearly named file or source rather than something typed in a cell and then deleted, and that any randomness uses a fixed seed. Finally, I move the parts that need to run repeatedly into a script or functions, keeping the notebook as the readable explanation. If the rerun gives different numbers, that difference is the first thing to investigate before anyone relies on the report.
