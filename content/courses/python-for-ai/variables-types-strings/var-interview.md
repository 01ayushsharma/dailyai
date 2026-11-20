These questions come up in screening calls and first technical rounds for junior Python, data and AI roles. Interviewers like them because they are short but quickly show whether you understand the basics or only copy code. Read each question, answer it aloud yourself, then compare with the model answer. They also appear as practice flashcards.

**Q1. What is a variable in Python?**

A variable is a name that refers to a value stored in memory. The line `servings = 4` creates the value 4 and attaches the name `servings` to it. Assigning again with `servings = 6` points the name at a new value. The old value is not changed. Python does not need me to declare a type, because the type belongs to the value, not to the name.

**Q2. What are the basic built-in types, and how do you check one?**

The four I use daily are `int` for whole numbers, `float` for decimals, `str` for text and `bool` for `True` and `False`. There is also `None`, which means "no value". I check a type with `type(value)`, and I check whether something is of a given type with `isinstance(value, int)`. The type decides which operations are allowed and what they mean, for example `+` adds numbers but joins strings.

**Q3. Is Python statically or dynamically typed? Is it strongly typed?**

Python is dynamically typed: types are checked while the code runs, and a name can be reassigned to a value of a different type. It is also strongly typed, because it does not quietly mix incompatible types. Writing `"3" + 4` raises a `TypeError` instead of guessing. Languages that would produce `"34"` or `7` automatically are weakly typed in that respect. Optional type hints, covered in module 5, can help tools catch mistakes before the code runs.

**Q4. What is the difference between `/`, `//` and `%`?**

`/` is true division and always returns a `float`, so `7 / 2` is `3.5` and `6 / 2` is `3.0`. `//` is floor division and returns how many whole times the right number fits into the left, so `7 // 2` is `3`. `%` is the remainder, so `7 % 2` is `1`. Together they split a quantity, such as 100 biscuits into boxes of 12, which is 8 full boxes with 4 left over. With negative numbers, floor division rounds down, so `-7 // 2` is `-4`.

**Q5. How do you convert between types, and what goes wrong?**

I use `int()`, `float()`, `str()` and `bool()`, each of which builds a new value. The most common failure is a `ValueError` when text is not number-shaped, for example `int("abc")` or `int("2.5")`. Another trap is that `int(2.9)` truncates to `2` instead of rounding. I also remember that data from files and from `input()` arrives as text, so it must be converted before arithmetic. When the source is untrustworthy, I would catch the error, which module 6 covers.

**Q6. What counts as falsy in Python, and why is `bool("False")` true?**

Falsy values are `False`, `None`, zero in any numeric type, and empty containers such as `""`. Everything else is truthy. `bool("False")` is `True` because the string has characters in it, and Python only checks whether it is empty, not what it says. This catches people who read a setting such as `"false"` from a file and test it directly. The safe approach is to compare the text, for example `value.lower() == "true"`.

**Q7. What does it mean that strings are immutable?**

An immutable object cannot be changed after it is created. With a string, `s[0] = "J"` raises a `TypeError`, and a method like `s.upper()` returns a new string instead of altering `s`. A common beginner bug is calling `s.strip()` and forgetting to store the result. Immutability makes strings safe to share and means they can be used as dictionary keys, which module 4 covers. Lists, by contrast, can be changed in place, which has its own consequences. Building a long string with repeated `+` creates many new strings, so `"".join(pieces)` is the better pattern.

**Q8. Explain slicing, and a common trap with it.**

A slice `text[start:stop:step]` takes characters from `start` up to but not including `stop`. Indexes start at 0, and negative indexes count from the end, so `text[-1]` is the last character. Leaving a number out means "from the start" or "to the end", and `text[::-1]` reverses the string. The traps are the off-by-one at the end, because `stop` is excluded, and the difference in behaviour out of range. A single index past the end raises `IndexError`, while a slice quietly returns what it can, which can hide a bug.

**Q9. Why use f-strings instead of `+` or `.format()`?**

An f-string lets me put expressions directly inside the text, such as `f"Total: {price * cups:.2f}"`, and it converts values to text for me. It is easier to read than a chain of `+` and `str()` calls, and it avoids the `TypeError` from joining text to a number. Format specifiers give control over decimals, separators, alignment and padding in one place. The older `%` style and `.format()` still work and appear in older code. One thing to watch is that in Python 3.11 you cannot reuse the same quote type inside the braces, although newer versions relax this.

**Q10. Why does `0.1 + 0.2 == 0.3` return `False`, and what would you do about it?**

Floats are stored in binary, and 0.1 and 0.2 cannot be represented exactly, so their sum is `0.30000000000000004`. This is true in nearly every language, not only Python. For display I format the number, for example with `:.2f`. For comparison I use `math.isclose(a, b)` or round both sides. For money, where exactness matters, I use `decimal.Decimal` built from strings, or store whole paise as integers. I also point out that `Decimal(0.1)` copies the float's error, so the string form is the right one.

**Q11. How would you make a script that reads a number from the user reliable?**

`input()` returns text, so I first strip spaces and then convert with `int()` or `float()`. I would expect empty input and words where numbers belong, so the conversion needs a guard. At this level that means catching `ValueError` with `try` and `except`, covered in module 6, and asking again. I would also keep the conversion in one small function so it can be tested with known inputs. Finally, I would put limits on the result, for example rejecting negative quantities, because a valid number can still be a wrong one.
