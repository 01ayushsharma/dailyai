Interviewers for Python and AI roles ask about functions and imports because every script you write depends on them. Read each question, say the answer aloud in under a minute, then check it against the model answer. The practice mode turns each question into a flashcard, so you can test yourself in random order.

**Q1. What is the difference between a parameter and an argument?**

A parameter is the name in the function definition, such as `name` in `def greet(name)`. An argument is the actual value passed when the function is called, such as `"Asha"` in `greet("Asha")`. Inside the function the parameter holds the argument's value. People mix the two terms in everyday talk, so I make sure I understand which one a person means. The distinction matters when reading error messages, which mention missing or unexpected arguments.

**Q2. What is the difference between `print` and `return`?**

`print` displays text for a person and the function still gives back `None`. `return` hands a value to the calling code and ends the function at once. If I want to use a result later, for example in another calculation or in a test, the function must return it. I keep the printing outside the function, in the code that decides how to show the answer. That also makes the function easier to test.

**Q3. What happens if a function has no `return` statement?**

It still finishes and returns `None`, which is Python's value for "nothing". A common bug is writing `result = my_function()` for a function that only prints, and then finding `None` in `result`. A function with several branches can also return `None` by accident if one branch forgets to return. I check every path through the code, and I check for `None` with `is None` when it is a valid answer.

**Q4. Explain positional, keyword and default arguments.**

Positional arguments are matched to parameters by their place in the call. Keyword arguments are matched by name, so their order does not matter and the call is self-explanatory. A default value, written `cups=1` in the definition, makes an argument optional. In a call, positional arguments must come before keyword ones, and in a definition, parameters without defaults must come before those with defaults. I use keywords for flags such as `sugar=False` because a bare `False` says nothing.

**Q5. Why is a mutable default argument such as `def f(items=[])` a problem?**

A default value is evaluated once, when the function is defined, not on every call. So all calls that rely on the default share the same list, and data from one call leaks into the next. The usual fix is `def f(items=None)` and then `if items is None: items = []` inside the body. Immutable defaults such as numbers, strings, booleans and `None` are safe. The bug is silent, so I treat it as a standard review check.

**Q6. What do `*args` and `**kwargs` do?**

`*args` in a definition collects extra positional arguments into a tuple, and `**kwargs` collects extra keyword arguments into a dictionary. In a call, `*` and `**` work the other way and spread a sequence or a dictionary into arguments. The typical use is a wrapper function that forwards everything to another function without knowing its parameters, for example a logging wrapper. I would not use them for ordinary functions, because named parameters document the expected inputs and catch typos.

**Q7. What is scope, and what does the LEGB rule describe?**

Scope is the region where a name is visible. Python looks a name up in four places in order: local to the current function, enclosing functions, global in the module, and built-ins. A variable assigned inside a function is local by default, so it does not change a global of the same name. To rebind a global I would use the `global` keyword, and for an enclosing variable `nonlocal`. I prefer passing values in and returning results, because hidden global state makes code hard to test.

**Q8. What is a lambda, and when would you avoid it?**

A lambda is an anonymous function limited to one expression, written `lambda x: x + 1`. It is handy for short one-off jobs such as `sorted(rows, key=lambda row: row[1])`. I avoid it when the logic needs a name, a docstring, several statements or a clear traceback. Assigning a lambda to a variable to reuse it is a style smell; a normal `def` is better there. In many cases a list comprehension is clearer than `map` or `filter` with a lambda.

**Q9. What do type hints do, and does Python enforce them?**

Type hints such as `def double(n: int) -> int` state the expected input and output types. Python stores them but does not enforce them at run time, so passing a string still runs. Their value is in documentation and tooling: editors give better autocomplete, and a static type checker such as mypy can find mismatches before the code runs. Hints plus a docstring let a colleague use a function without reading its body. If I need runtime validation, I write explicit checks.

**Q10. What happens when you write `import mymodule`, and how does Python find it?**

Python checks whether the module is already loaded. If it is not, it searches the folders in `sys.path` in order: the script's folder first, then the standard library and installed packages. It runs the module's code once from top to bottom and binds the module object to the name `mymodule`. Later imports reuse the loaded copy. That is why a file of mine called `random.py` can hide the standard `random`, and why top-level code in a module runs on import.

**Q11. What does `if __name__ == "__main__":` do?**

When a file is run directly, Python sets its `__name__` to `"__main__"`. When it is imported, `__name__` is the module's name instead. The check lets a file work both ways: other code can import its functions without side effects, and running it directly performs a demo or the main program. I keep definitions at the top level and put the script's actions under that check. It also stops accidental code execution during testing.

**Q12. What is the difference between a module, a package and a library?**

A module is a single `.py` file. A package is a folder of modules, usually with an `__init__.py`, imported with dotted names such as `shop.prices`. Library is a looser word for a collection of code that others reuse, and it is often a package. The standard library ships with Python, while third-party packages are installed with `python -m pip`, ideally inside a virtual environment. I choose relative or absolute imports inside a package and stay consistent.
