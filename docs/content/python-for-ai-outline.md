# Python for AI: outline for review

Phase 1 of the content round: structure only, no lesson text. Generated together with `content/courses/python-for-ai/course.json`.

## Course totals

- Modules: 10
- Lessons, quizzes and tasks: **152** (144 required, 8 optional deep dives)
- Quizzes: 10, tasks: 11 (including the capstone)
- Estimated time: about **19.1 h** in all, **18.3 h** without the optional lessons (lesson 6 min, quiz 5, interview 8, task 20, capstone 90)
- Sources: 77 new, 67 adapted from the AI Engineer course, 8 replacing an existing task (all tasks are new scenarios)

## Setup and first program (`setup-first-program`)

Install Python and an editor, run your first script and learn how to read an error message.

**Chapter: Getting Python running**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `setup-what-python` | What Python is and where AI work uses it | lesson | beginner |  | Python as a language and ecosystem; a tour of where it shows up in AI work; how this course is organised. | new |
| 2 | `setup-install-windows` | Python on Windows: install and verify | lesson | beginner |  | Download, install, tick the PATH box, and verify with python --version. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/env-install-windows.md |
| 3 | `setup-install-mac-linux` | Python on macOS and Linux: install and verify | lesson | beginner |  | Check for an existing Python, install a current one, and verify it from the terminal. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/env-install-mac-linux.md |
| 4 | `setup-editor` | Setting up VS Code for Python | lesson | beginner |  | Install VS Code, the Python extension and pick the interpreter; run a file with one click. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/env-install-vscode.md |

**Chapter: Your first scripts**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `setup-first-script` | Writing, saving and running a script | lesson | beginner |  | print(), comments, saving a .py file, and running it from the editor and the terminal. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-run-first-program.md |
| 6 | `setup-notebooks` | Notebooks and Colab for quick experiments | lesson | beginner |  | Cells, running code in small steps, and when a notebook beats a script (and when it does not). | new |
| 7 | `setup-read-errors` | Reading a traceback without panic | lesson | beginner |  | Syntax versus runtime errors, reading from the last line up, and the three questions to ask first. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 8 | `setup-quiz` | Module quiz: Python setup | quiz | beginner |  | Seven questions on running Python, scripts versus notebooks and reading a traceback. | new |
| 9 | `setup-interview` | Interview Questions: Python setup | interview | beginner |  | Eight short questions: interpreter vs script, what PATH does, tracebacks, notebook vs script. | new |
| 10 | `setup-task-plant-care` | Debug the plant-care script | task | beginner |  | Fix three planted bugs in a short script using the tracebacks, then extend it. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-task-details-notebook.md |

**Task scenario (ours):** Debug the plant-care script: a 25-line script that prints a weekly watering schedule for five houseplants has three planted bugs (a syntax slip, a misspelt name, a text-plus-number mistake). The learner reads each traceback, fixes the bug and reruns until the schedule prints, then adds a sixth plant.

**Totals:** 10 lessons (1 quiz, 1 task), about 1.3 h of reading and practice.

## Variables, types and strings (`variables-types-strings`)

Store values, understand the basic data types and work with text and f-strings.

**Chapter: Values and names**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `var-names-values` | Variables as labels for values | lesson | beginner |  | Assignment, reassignment, naming rules and PEP 8 naming habits that make code readable. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-variables.md, content/courses/ai-engineer/python-essentials-for-genai-part-1/py-naming-conventions.md |
| 2 | `var-types` | Numbers, text and booleans: the core types | lesson | beginner |  | int, float, str, bool, type() and what each is for. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-data-types.md |
| 3 | `var-convert` | Converting between types | lesson | beginner |  | int(), float(), str(), bool(); the errors you get and None, truthiness and falsy values. | new |

**Chapter: Working with text**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 4 | `str-basics` | Strings, quotes and escapes | lesson | beginner |  | Single, double and triple quotes, escape characters, raw strings and string repetition. | new |
| 5 | `str-fstrings` | Formatting text with f-strings | lesson | beginner |  | Embedding expressions, number formatting, alignment and padding. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-strings-fstrings.md |
| 6 | `str-methods` | Everyday string methods | lesson | beginner |  | strip, split, join, replace, find, upper/lower and chaining them. | new |
| 7 | `str-slicing` | Indexing and slicing text | lesson | beginner |  | Positions, negative indexes, slices and why strings are immutable. | new |

**Chapter: Operators and input**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 8 | `ops-operators` | Operators: arithmetic, comparison and logic | lesson | beginner |  | Arithmetic including // and %, comparisons, and/or/not and precedence. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-operators.md |
| 9 | `ops-input` | Asking the user for input | lesson | beginner |  | input(), converting the answer, and handling a blank or wrong entry for now. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-user-input.md |
| 10 | `ops-floats` | Why 0.1 + 0.2 is not 0.3: floats and Decimal | lesson | intermediate | yes | Binary floating point, rounding, comparing floats safely and when to use Decimal. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 11 | `var-quiz` | Module quiz: variables, types and strings | quiz | beginner |  | Eight questions on types, conversion, slicing and f-string output. | new |
| 12 | `var-interview` | Interview Questions: variables, types and strings | interview | beginner |  | Ten short questions: mutable vs immutable, type conversion, f-strings, common slicing traps. | new |
| 13 | `var-task-token-cost` | Token cost estimator | task | beginner |  | Count characters and words, estimate tokens and print a formatted cost table. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-task-introduction.md |

**Task scenario (ours):** Token cost estimator: given a few paragraphs of text, count characters and words, estimate tokens (about four characters each) and print a small cost table for three imaginary price levels using f-string formatting.

**Totals:** 13 lessons (1 quiz, 1 task, 1 optional deep dive), about 1.6 h of reading and practice.

## Conditions and loops (`conditions-loops`)

Make decisions with if statements and repeat work with for and while loops.

**Chapter: Making decisions**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `cond-if` | if, elif and else | lesson | beginner |  | Branching on comparisons, indentation as structure and the order of tests. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-conditionals.md |
| 2 | `cond-nested` | Nested conditions and early exits | lesson | beginner |  | Combining tests, flattening nested ifs and guard clauses. | new |
| 3 | `cond-expressions` | One-line conditions and the in operator | lesson | beginner |  | Conditional expressions, in/not in and chained comparisons. | new |
| 4 | `cond-match` | Pattern matching with match and case | lesson | intermediate | yes | Matching values and simple structures; when it reads better than if/elif. | new |

**Chapter: Repeating work**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `loop-for` | for loops over sequences and ranges | lesson | beginner |  | Iterating strings and lists, range() with start, stop and step. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-for-loop.md |
| 6 | `loop-while` | while loops and stop conditions | lesson | beginner |  | Condition-controlled loops, counters, and avoiding infinite loops. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-while-loop.md |
| 7 | `loop-control` | break, continue and loop-else | lesson | beginner |  | Leaving or skipping iterations and the less-known else on a loop. | new |
| 8 | `loop-enumerate` | enumerate, zip and clean iteration | lesson | beginner |  | Getting positions and walking two lists together without index juggling. | new |
| 9 | `loop-nested` | Nested loops and building tables | lesson | intermediate |  | Loops inside loops, multiplication tables and grids of text. | new |
| 10 | `loop-trace` | Tracing a loop by hand and with print | lesson | beginner |  | A habit for finding loop bugs: a trace table and strategic print statements. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 11 | `loops-quiz` | Module quiz: conditions and loops | quiz | beginner |  | Eight questions predicting loop output and branch outcomes. | new |
| 12 | `loops-interview` | Interview Questions: conditions and loops | interview | beginner |  | Ten short questions: for vs while, break vs continue, off-by-one, loop-else. | new |
| 13 | `loops-task-savings` | Savings-goal simulator | task | beginner |  | While loop to the goal, a bonus rule and a for-loop progress table. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-task-discount-checker.md |

**Task scenario (ours):** Savings-goal simulator: a learner saves a fixed amount each week toward a target. A while loop runs until the goal is reached, a bonus rule triggers on every fourth week, and a for loop prints a weekly progress table with a text progress bar.

**Totals:** 13 lessons (1 quiz, 1 task, 1 optional deep dive), about 1.6 h of reading and practice.

## Lists, dicts, sets and tuples (`collections`)

Choose the right collection for your data and use comprehensions.

**Chapter: Lists**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `list-basics` | Lists: creating, indexing and slicing | lesson | beginner |  | Building lists, positions, slices, nesting and mutation. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-lists.md |
| 2 | `list-methods` | Changing lists: append, insert, remove and sort | lesson | beginner |  | The everyday list methods and which ones change the list in place. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-list-methods.md |
| 3 | `list-copy` | Copies, references and aliasing | lesson | intermediate |  | Why two names can share one list, shallow copies and the slice trick. | new |
| 4 | `list-comprehensions` | List comprehensions | lesson | beginner |  | Building and filtering lists in one expression, and when a loop is clearer. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-list-comprehension.md |

**Chapter: Dictionaries and sets**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `dict-basics` | Dictionaries: keys, values and lookups | lesson | beginner |  | Creating, reading, updating and looping over dicts. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-dictionaries.md |
| 6 | `dict-access` | Safe access with get and friends | lesson | beginner |  | KeyError, get(), setdefault(), in checks and merging dictionaries. | new |
| 7 | `dict-nested` | Nested data: lists of dicts and dicts of lists | lesson | intermediate |  | Reading JSON-shaped data and building summaries from records. | new |
| 8 | `set-basics` | Sets: uniqueness and set operations | lesson | beginner |  | Creating sets, union, intersection, difference and membership speed. | new |
| 9 | `comp-dict-set` | Dict and set comprehensions | lesson | intermediate |  | Building lookup tables and unique collections in one expression. | new |

**Chapter: Tuples and choosing**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 10 | `tuple-basics` | Tuples and unpacking | lesson | beginner |  | Immutable sequences, multiple return values and unpacking with *. | new |
| 11 | `sort-keys` | Sorting with key functions | lesson | intermediate |  | sorted(), key=, reverse, sorting records by several fields. | new |
| 12 | `collections-choose` | Choosing the right collection | lesson | beginner |  | A decision guide with four small examples: list, tuple, set or dict? | new |
| 13 | `collections-counter` | Counting and grouping with the collections module | lesson | intermediate | yes | Counter and defaultdict for frequency tables and grouping. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 14 | `coll-quiz` | Module quiz: collections | quiz | beginner |  | Eight questions choosing and using collections, including aliasing traps. | new |
| 15 | `coll-interview` | Interview Questions: collections | interview | beginner |  | Ten short questions: list vs tuple, dict vs set, mutability, hashing, comprehension forms. | new |
| 16 | `coll-task-shelf` | Library shelf manager | task | intermediate |  | Dict of books, sets of members, set operations and a sorted report. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-task-model-tracker.md |

**Task scenario (ours):** Library shelf manager: a dictionary of books (title, genre, copies) and a set of members per book. The learner adds returns and loans, finds genres nobody has borrowed using set operations, and prints a sorted availability report.

**Totals:** 16 lessons (1 quiz, 1 task, 1 optional deep dive), about 1.9 h of reading and practice.

## Functions and modules (`functions-modules`)

Write reusable functions, use arguments well and organise code into modules.

**Chapter: Functions**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `func-define` | Defining and calling functions | lesson | beginner |  | def, parameters, calling and why functions exist. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-functions.md |
| 2 | `func-return` | Return values versus printing | lesson | beginner |  | What return does, returning several values and the None default. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-return-vs-print.md |
| 3 | `func-args` | Positional, keyword and default arguments | lesson | beginner |  | Argument styles, defaults and the mutable-default trap. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-keyword-arguments.md |
| 4 | `func-varargs` | Variable arguments with *args and **kwargs | lesson | intermediate |  | Collecting and spreading arguments; wrapper functions. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-args-kwargs.md |
| 5 | `func-scope` | Scope: local, global and enclosing variables | lesson | intermediate |  | Where a name is visible, the LEGB rule, global and nonlocal. | new |
| 6 | `func-docs` | Docstrings and type hints | lesson | beginner |  | Documenting a function and annotating its inputs and outputs. | new |
| 7 | `func-lambda` | Lambda functions, map and filter | lesson | intermediate |  | Small anonymous functions and when a named function is better. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-lambda.md |
| 8 | `func-recursion` | Recursion: functions that call themselves | lesson | intermediate | yes | Base case, recursive case, call stack and a factorial and folder-walk example. | new |

**Chapter: Modules and packages**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 9 | `mod-import` | Importing: import, from and aliases | lesson | beginner |  | Importing modules and names, aliases and how Python finds modules. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/mod-importing.md |
| 10 | `mod-stdlib` | A tour of the standard library | lesson | beginner |  | math, random, datetime, collections and the os module in short examples. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/mod-os.md |
| 11 | `mod-own` | Writing your own module | lesson | beginner |  | Splitting code into files and the if __name__ == "__main__" check. | new |
| 12 | `mod-packages` | Packages and project layout | lesson | intermediate |  | Folders with __init__.py, relative imports and a tidy project structure. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 13 | `func-quiz` | Module quiz: functions and modules | quiz | beginner |  | Eight questions on arguments, return values, scope and imports. | new |
| 14 | `func-interview` | Interview Questions: functions and modules | interview | beginner |  | Ten short questions: parameters vs arguments, default pitfalls, scope, import mechanics. | new |
| 15 | `func-task-converter` | Unit-converter module | task | intermediate |  | A conversions module with docstrings, hints and an assert-based self-check script. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-task-ticket-billing.md |

**Task scenario (ours):** Unit-converter module: write a small module of conversion functions (temperature, distance, storage size) with docstrings and type hints, then a separate script that imports it, reads conversions from a list and checks results with assert statements.

**Totals:** 15 lessons (1 quiz, 1 task, 1 optional deep dive), about 1.8 h of reading and practice.

## Files, JSON and errors (`files-json-errors`)

Read and write text, CSV and JSON files and handle failures gracefully.

**Chapter: Text files**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `file-read` | Reading text files | lesson | beginner |  | open(), read, readline, iterating lines and file modes. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-read-text.md |
| 2 | `file-with` | Closing files safely with with | lesson | beginner |  | Context managers, why files must be closed, and encodings. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-with-statement.md |
| 3 | `file-write` | Writing and appending text | lesson | beginner |  | Write and append modes, newlines and building output line by line. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-write-text.md |
| 4 | `file-paths` | Working with paths using pathlib | lesson | beginner |  | Building paths that work on every system, checking existence, listing folders. | new |

**Chapter: CSV and JSON**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `csv-read` | Reading CSV files | lesson | beginner |  | csv.reader and DictReader, headers and type conversion. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-read-csv.md |
| 6 | `csv-write` | Writing CSV files | lesson | beginner |  | csv.writer and DictWriter, quoting and newlines. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-write-csv.md |
| 7 | `json-basics` | JSON in Python: loads, dumps, load and dump | lesson | beginner |  | JSON types versus Python types, saving and loading structures. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-json-intro.md |
| 8 | `json-nested` | Navigating nested JSON | lesson | intermediate |  | Walking nested records, optional keys and pretty-printing. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-json-working.md |

**Chapter: When things go wrong**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 9 | `err-try` | try, except, else and finally | lesson | beginner |  | Catching specific exceptions, cleanup and what not to catch. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-exceptions.md |
| 10 | `err-common` | The exceptions you will meet most | lesson | beginner |  | ValueError, TypeError, KeyError, IndexError, FileNotFoundError and their causes. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-1/py-common-exceptions.md |
| 11 | `err-raise` | Raising exceptions and custom errors | lesson | intermediate |  | raise, error messages and defining your own exception class. | new |
| 12 | `err-validate` | Validating input defensively | lesson | intermediate |  | Checking data at the edges: types, ranges, required fields and clear messages. | new |
| 13 | `err-logging` | Logging instead of print | lesson | intermediate |  | Log levels, a basic configuration and writing logs to a file. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 14 | `files-quiz` | Module quiz: files, JSON and errors | quiz | beginner |  | Eight questions on file modes, CSV and JSON round trips and exception flow. | new |
| 15 | `files-interview` | Interview Questions: files, JSON and errors | interview | beginner |  | Ten short questions: with, encodings, JSON vs Python types, specific vs bare except. | new |
| 16 | `files-task-bookings` | Class-booking cleaner | task | intermediate |  | Validate JSON bookings, log bad records and write a clean CSV report. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-2/file-task-json.md |

**Task scenario (ours):** Class-booking cleaner: read a JSON file of gym-class bookings that contains a few bad records (missing name, impossible time, duplicate id). The learner validates each record, logs the bad ones with the logging module, and writes the good ones to a CSV report.

**Totals:** 16 lessons (1 quiz, 1 task), about 1.9 h of reading and practice.

## Classes and objects (`classes-objects`)

Model real things with classes, inheritance and special methods.

**Chapter: Classes**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `oop-why` | Why classes: bundling data and behaviour | lesson | beginner |  | The problem classes solve, with a before-and-after example. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-why.md |
| 2 | `oop-class` | Defining a class and creating objects | lesson | beginner |  | Class versus instance, attributes and creating several objects. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-classes-objects.md |
| 3 | `oop-init` | The constructor and self | lesson | beginner |  | __init__, self and default values for attributes. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-constructors.md |
| 4 | `oop-methods` | Instance methods and attributes | lesson | beginner |  | Methods that read and change state, and keeping attributes consistent. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-instance.md |
| 5 | `oop-class-level` | Class attributes, class methods and static methods | lesson | intermediate |  | Data shared by all instances and the three method kinds. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-class-members.md, content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-static.md |

**Chapter: Relationships between classes**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `oop-inherit` | Inheritance and super() | lesson | intermediate |  | Subclasses, overriding and calling the parent. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-inheritance.md |
| 7 | `oop-poly` | Polymorphism and duck typing | lesson | intermediate |  | One interface with many behaviours, without a shared parent. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-polymorphism.md |
| 8 | `oop-abstract` | Abstract base classes | lesson | intermediate |  | Defining a contract subclasses must follow with abc. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-abstraction.md |
| 9 | `oop-compose` | Composition: has-a versus is-a | lesson | intermediate |  | Building objects from objects and choosing it over inheritance. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-composition.md |

**Chapter: Pythonic objects**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 10 | `oop-special` | Special methods: str, repr, eq and len | lesson | intermediate |  | Making your objects print, compare and measure naturally. | adapt: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-dunder.md |
| 11 | `oop-dataclass` | Dataclasses for plain data | lesson | intermediate |  | The @dataclass decorator, defaults and ordering. | new |
| 12 | `oop-properties` | Properties and protecting attributes | lesson | intermediate |  | @property, setters, validation and naming conventions for private data. | new |
| 13 | `oop-design` | Designing small classes: a checklist | lesson | intermediate | yes | Single responsibility, naming and when not to use a class. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 14 | `oop-quiz` | Module quiz: classes and objects | quiz | beginner |  | Eight questions on instance vs class state, inheritance and special methods. | new |
| 15 | `oop-interview` | Interview Questions: classes and objects | interview | beginner |  | Ten short questions: self, inheritance vs composition, dunder methods, dataclasses. | new |
| 16 | `oop-task-car-park` | Car-park simulator | task | intermediate |  | Vehicle subclasses, spaces and a CarPark composed from them with fee polymorphism. | replace: content/courses/ai-engineer/python-essentials-for-genai-part-2/oop-task-computer.md |

**Task scenario (ours):** Car-park simulator: model a car park with Vehicle subclasses (Car, Van, Motorbike), a Space class and a CarPark that composes them. Vehicles park and leave, the park prints a readable status, and a fee is calculated with polymorphism.

**Totals:** 16 lessons (1 quiz, 1 task, 1 optional deep dive), about 1.9 h of reading and practice.

## NumPy essentials (`numpy-essentials`)

Fast numerical arrays: indexing, broadcasting and vectorised maths.

**Chapter: Arrays**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `np-why` | Why NumPy: arrays versus lists | lesson | beginner |  | Memory layout, speed and the one-type rule, with a small timing demo. | new |
| 2 | `np-create` | Creating arrays | lesson | beginner |  | array, arange, linspace, zeros, ones and full. | adapt: content/courses/ai-engineer/numpy/np-arrays.md |
| 3 | `np-shape` | dtypes, shape and reshaping | lesson | beginner |  | Dimensions, data types, reshape, flatten and transpose. | adapt: content/courses/ai-engineer/numpy/np-arrays.md |
| 4 | `np-axes` | Aggregations and axes | lesson | beginner |  | sum, mean, max and argmax along an axis, and keepdims. | new |

**Chapter: Selecting and combining**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 5 | `np-index` | Indexing and slicing | lesson | beginner |  | Positions, slices, 2D indexing and fancy indexing. | adapt: content/courses/ai-engineer/numpy/np-indexing-broadcasting.md |
| 6 | `np-masks` | Boolean masks and np.where | lesson | beginner |  | Filtering with conditions and choosing values with where. | new |
| 7 | `np-broadcast` | Broadcasting rules | lesson | intermediate |  | How shapes line up, with worked examples and the common error. | adapt: content/courses/ai-engineer/numpy/np-indexing-broadcasting.md |
| 8 | `np-stack` | Stacking, splitting and concatenating | lesson | intermediate |  | concatenate, stack, vstack, hstack and split. | new |

**Chapter: Fast maths**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 9 | `np-vectorise` | Vectorised operations instead of loops | lesson | beginner |  | Rewriting a loop as an array expression, with ufuncs. | adapt: content/courses/ai-engineer/numpy/np-vectorisation.md |
| 10 | `np-views` | Views versus copies | lesson | intermediate |  | When a slice shares memory, copy() and the bugs this causes. | adapt: content/courses/ai-engineer/numpy/np-vectorisation.md |
| 11 | `np-matrices` | Dot products and matrices: the maths behind embeddings | lesson | intermediate |  | dot, matmul, norms and cosine similarity in a few lines. | adapt: content/courses/ai-engineer/numpy/np-vectorisation.md |
| 12 | `np-random` | Random numbers and simple simulations | lesson | intermediate |  | The Generator API, seeds, distributions and a Monte Carlo example. | new |
| 13 | `np-timing` | Measuring speed with timeit | lesson | intermediate | yes | Timing code properly and reading the results. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 14 | `np-quiz` | Module quiz: NumPy | quiz | beginner |  | Eight questions on shapes, axes, broadcasting and views. | new |
| 15 | `np-interview` | Interview Questions: NumPy | interview | beginner |  | Ten short questions: lists vs arrays, broadcasting, views vs copies, vectorisation. | new |
| 16 | `np-task-step-counts` | Step-count analyser | task | intermediate |  | Daily totals, busiest hour, masked faulty readings, normalisation and a speed comparison. | new |

**Task scenario (ours):** Step-count analyser: a generated 30-day by 24-hour array of step counts (seeded random numbers, with a few faulty zero readings). The learner computes daily totals and the busiest hour, masks the faulty readings, normalises each day and compares a loop against the vectorised version for speed.

**Totals:** 16 lessons (1 quiz, 1 task, 1 optional deep dive), about 1.9 h of reading and practice.

## Pandas for data work (`pandas-for-data`)

Load, clean, select, group, combine and plot tabular data.

**Chapter: Series and DataFrames**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `pd-intro` | Series and DataFrames: the two core objects | lesson | beginner |  | What each is, how they relate to lists and dicts, and the index. | adapt: content/courses/ai-engineer/pandas/pd-series.md, content/courses/ai-engineer/pandas/pd-dataframe.md |
| 2 | `pd-load` | Loading CSV and Excel files | lesson | beginner |  | read_csv options: separator, header, dtypes, parse_dates and reading a few rows. | adapt: content/courses/ai-engineer/pandas/pd-read-csv.md |
| 3 | `pd-build` | Building DataFrames from Python data | lesson | beginner |  | From dicts, lists of records and NumPy arrays; naming columns. | adapt: content/courses/ai-engineer/pandas/pd-create-dataframe.md |
| 4 | `pd-inspect` | Inspecting a dataset | lesson | beginner |  | head, info, describe, shape, dtypes and spotting problems early. | adapt: content/courses/ai-engineer/pandas/pd-size.md, content/courses/ai-engineer/pandas/pd-dtypes.md |
| 5 | `pd-summaries` | Counting and summarising columns | lesson | beginner |  | value_counts, unique, mean, median and mode. | adapt: content/courses/ai-engineer/pandas/pd-unique-values.md, content/courses/ai-engineer/pandas/pd-central-tendency.md |

**Chapter: Selecting data**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `pd-select` | Selecting columns and rows: [], loc and iloc | lesson | beginner |  | Label versus position, selecting subsets and setting values. | adapt: content/courses/ai-engineer/pandas/pd-select-columns.md, content/courses/ai-engineer/pandas/pd-loc-iloc.md |
| 7 | `pd-filter` | Filtering rows with conditions | lesson | beginner |  | Boolean masks, combining with & and \|, isin and between. | adapt: content/courses/ai-engineer/pandas/pd-filtering.md, content/courses/ai-engineer/pandas/pd-filter-condition.md |
| 8 | `pd-query` | Filtering with query() | lesson | intermediate |  | Readable filters with query and using variables inside. | adapt: content/courses/ai-engineer/pandas/pd-query.md |
| 9 | `pd-sort` | Sorting and ranking | lesson | beginner |  | sort_values, nlargest, rank and sorting by several columns. | new |

**Chapter: Cleaning data**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 10 | `pd-missing` | Finding missing values | lesson | beginner |  | NaN and None, isna, counting and understanding why data is missing. | adapt: content/courses/ai-engineer/pandas/pd-missing-types.md, content/courses/ai-engineer/pandas/pd-find-missing.md |
| 11 | `pd-fill` | Dropping and filling missing values | lesson | beginner |  | dropna, fillna, forward fill and choosing a strategy. | adapt: content/courses/ai-engineer/pandas/pd-drop-missing.md, content/courses/ai-engineer/pandas/pd-replace-missing.md |
| 12 | `pd-fix-types` | Duplicates and fixing types | lesson | beginner |  | drop_duplicates, astype, to_numeric and categories. | new |
| 13 | `pd-strings` | Cleaning text columns with .str | lesson | intermediate |  | strip, lower, replace, split and extracting parts with simple patterns. | adapt: content/courses/ai-engineer/pandas/pd-split-combine.md, content/courses/ai-engineer/pandas/pd-string-case.md, content/courses/ai-engineer/pandas/pd-replace-chars.md, content/courses/ai-engineer/pandas/pd-chained-strings.md |
| 14 | `pd-dates` | Dates and times: parsing and the .dt accessor | lesson | intermediate |  | to_datetime, extracting parts, date differences and resampling basics. | adapt: content/courses/ai-engineer/pandas/pd-datetime-types.md, content/courses/ai-engineer/pandas/pd-extract-dates.md, content/courses/ai-engineer/pandas/pd-dt-accessor.md, content/courses/ai-engineer/pandas/pd-date-intervals.md |

**Chapter: Summarising and combining**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 15 | `pd-groupby` | Grouping and aggregating | lesson | intermediate |  | groupby with agg, several statistics and named results. | adapt: content/courses/ai-engineer/pandas/pd-groupby.md, content/courses/ai-engineer/pandas/pd-groupby-enhanced.md |
| 16 | `pd-pivot` | Pivot tables and crosstabs | lesson | intermediate |  | Reshaping summaries into tables. | adapt: content/courses/ai-engineer/pandas/pd-pivot-table.md |
| 17 | `pd-new-columns` | Creating columns: assign, apply and where | lesson | intermediate |  | Computed columns, conditional values and avoiding slow row loops. | adapt: content/courses/ai-engineer/pandas/pd-where.md |
| 18 | `pd-bins` | Binning numbers with cut and qcut | lesson | intermediate | yes | Turning numbers into categories for summaries. | adapt: content/courses/ai-engineer/pandas/pd-cut-qcut.md |
| 19 | `pd-merge` | Merging and concatenating tables | lesson | intermediate |  | Join types, keys, checking the result and stacking tables. | adapt: content/courses/ai-engineer/pandas/pd-concat.md, content/courses/ai-engineer/pandas/pd-merge.md |
| 20 | `pd-plot` | Plotting with Pandas and Matplotlib | lesson | beginner |  | Histograms, line and scatter charts, labels and saving a figure. | adapt: content/courses/ai-engineer/pandas/pd-histogram.md, content/courses/ai-engineer/pandas/pd-line-chart.md, content/courses/ai-engineer/pandas/pd-scatter-chart.md |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 21 | `pd-quiz` | Module quiz: Pandas | quiz | beginner |  | Ten questions on selecting, cleaning, grouping and merging, with small tables to read. | new |
| 22 | `pd-interview` | Interview Questions: Pandas | interview | beginner |  | Ten short questions: loc vs iloc, NaN handling, groupby, merge types, vectorised vs apply. | new |
| 23 | `pd-task-cafe-orders` | Cafe orders analysis | task | intermediate |  | Clean orders, add hour of day, merge menu prices, summarise by hour and category, plot. | replace: content/courses/ai-engineer/pandas/pd-task-sales-dashboard.md |

**Task scenario (ours):** Cafe orders analysis: a provided orders CSV (timestamp, item code, quantity, tip) and a separate menu CSV. The learner cleans it, adds an hour-of-day column, merges menu prices, finds revenue and tips by hour and item category, and plots the busiest hours.

**Totals:** 23 lessons (1 quiz, 1 task, 1 optional deep dive), about 2.5 h of reading and practice.

## Environments, packages and calling APIs (`environments-apis`)

Use virtual environments, install packages, keep secrets out of code and call a web API.

**Chapter: Environments and packages**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 1 | `env-why` | Why virtual environments | lesson | beginner |  | Dependency clashes, what an environment is and a mental model of site-packages. | new |
| 2 | `env-venv` | Creating and using a virtual environment | lesson | beginner |  | venv on Windows and macOS/Linux, activating, and VS Code integration. | new |
| 3 | `env-pip` | Installing packages with pip | lesson | beginner |  | pip install, versions, requirements.txt and reproducing an environment. | new |
| 4 | `env-secrets` | Keeping secrets out of code | lesson | beginner |  | Environment variables, .env files, python-dotenv and .gitignore. | new |
| 5 | `env-git` | Version control in thirty minutes | lesson | beginner | yes | init, add, commit, status and log; what to commit and what never to. | new |

**Chapter: Calling web APIs**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 6 | `api-http` | HTTP in plain words | lesson | beginner |  | Requests, responses, methods, status codes and headers. | new |
| 7 | `api-requests` | Calling an API with the requests library | lesson | beginner |  | GET with parameters, reading the response and POST with a body. | new |
| 8 | `api-json` | Reading JSON responses and handling errors | lesson | intermediate |  | Navigating the data, raise_for_status and friendly error messages. | new |
| 9 | `api-auth` | API keys and headers | lesson | intermediate |  | Where keys go, bearer tokens and reading keys from the environment. | new |
| 10 | `api-limits` | Timeouts, retries and rate limits | lesson | intermediate |  | Timeouts, simple retry with backoff and respecting 429 responses. | new |

**Chapter: Check and apply**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 11 | `env-quiz` | Module quiz: environments and APIs | quiz | beginner |  | Eight questions on environments, requirements files, secrets and status codes. | new |
| 12 | `env-interview` | Interview Questions: environments and APIs | interview | beginner |  | Ten short questions: why venv, requirements, secrets handling, HTTP basics, status codes. | new |
| 13 | `env-task-holidays` | Public-holiday countdown | task | intermediate |  | Call an API, cache the JSON, compute days to the next holiday and handle failures. | new |

**Chapter: Capstone**

| # | lesson id | title | type | level | optional | one-line plan | source |
|---|---|---|---|---|---|---|---|
| 14 | `capstone-data-brief` | Capstone: a command-line data briefing tool | capstone task | intermediate |  | A tool in its own virtual environment that loads data from a CSV or API, cleans it with Pandas, summarises with NumPy, logs problems, writes a report and a chart, and reads settings from a .env file. | new |

**Task scenario (ours):** Public-holiday countdown: call a public holidays API (no key; the lesson names one), save the response to a JSON file as a cache, and print the days until the next holiday and a list of the next five. Handles timeouts and a missing network with clear messages.

**Totals:** 14 lessons (1 quiz, 2 task, 1 optional deep dive), about 3.0 h of reading and practice.

## Coverage check

Checked against the topic list of a competing beginner Python path (used only as a checklist of important topics; no titles, order or exercises were taken).

**Covered**

| Important topic | Where |
|---|---|
| Installing Python, an editor, running a first program | `setup-first-program` |
| Variables, naming, built-in types, strings and f-strings, user input | `variables-types-strings` |
| Operators, conditionals, for and while loops, loop control | `conditions-loops` |
| Lists and their methods, dictionaries, sets, tuples, comprehensions | `collections` |
| Functions, arguments, return, `*args`/`**kwargs`, lambda, modules and the standard library | `functions-modules` |
| Files (text, CSV, JSON), `with`, exceptions and the common error types | `files-json-errors` |
| Classes, constructors, instance/class/static members, inheritance, polymorphism, abstraction, special methods, composition | `classes-objects` |
| NumPy arrays, indexing, reshaping, broadcasting, vectorisation | `numpy-essentials` |
| Pandas Series/DataFrame, filtering, strings, dates, missing data, grouping and pivoting, plotting, combining tables | `pandas-for-data` |
| Local environment setup | `setup-first-program` (install, editor), `environments-apis` (virtual environments, packages) |

**Left out on purpose**

| Topic | Reason |
|---|---|
| Advanced NumPy: memory layout deep dives, Game of Life, reaction-diffusion, fractals, flocking, GPU and beyond-NumPy vectorisation | Too advanced and too long for a free beginner course; the module keeps vectorisation, views and broadcasting, which is what AI work needs. |
| GenAI with Python: LLM APIs, chatbots, Streamlit apps, text/speech/image APIs, generative AI projects | Owned by `ai-engineer` (Gen AI with Python), `prompt-engineering` and `agentic-ai-engineer`. This course ends by calling a plain web API, which is the bridge. |
| RAG in plain Python | Owned by `rag-engineering` and the AI Engineer RAG modules. |
| Iterators, generators, decorators, context managers (writing your own), async Python, type checking in depth | Intermediate topics that belong after the basics (roadmap topics `apy-iter`, `apy-deco`, `aio-*`); no course owns them yet. See the decision list. |
| Object-oriented depth beyond the essentials (metaclasses, multiple inheritance details) | Not needed for AI work at this level. |
