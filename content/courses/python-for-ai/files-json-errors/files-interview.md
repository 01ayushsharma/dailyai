Interviewers for Python and AI roles ask about files and error handling because nearly every data job starts by reading something and has to survive bad input. Read each question, say the answer aloud in under a minute, then check it against the model answer. The practice mode turns each question into a flashcard, so you can test yourself in random order.

**Q1. Why do you use `with open(...)` instead of calling `open()` and `close()`?**

A `with` block closes the file for me when the block ends, even if an exception is raised inside it. If I call `close()` by hand, any error before that line leaves the file open. For files I write, an unclosed file may not have flushed its data to disk, so work can be lost. Open files are also a limited resource, which matters in a long-running program. The `with` form is shorter and safer, so I use it by default.

**Q2. What is the difference between the file modes `"r"`, `"w"` and `"a"`?**

`"r"` reads and fails with `FileNotFoundError` if the file does not exist. `"w"` writes and erases any existing content the moment the file is opened, creating the file if needed. `"a"` appends, keeping existing content and adding at the end. The dangerous one is `"w"`, so before using it on a path that comes from user input or a config file I check what is already there. I also write results to a new file instead of overwriting the original.

**Q3. Why should you name an encoding when opening a text file?**

An encoding maps characters to bytes, and if I do not name one Python uses a default that depends on the operating system. The same script can then read a file correctly on my machine and raise `UnicodeDecodeError` or show garbled characters on another. I write `encoding="utf-8"`, which handles every character, including accents and the rupee sign. If I have to read a file from an older system, I ask which encoding it uses rather than guessing.

**Q4. Why does the `csv` module exist when `line.split(",")` seems enough?**

Real CSV fields can contain commas, quotes and even line breaks, enclosed in quotes. `split(",")` cuts those fields in the wrong places, so the columns shift. The `csv` module follows the format's rules for quoting on both reading and writing. I also open the file with `newline=""` so the module controls line endings. And I remember that every field comes back as a string, so I convert numbers myself.

**Q5. What is the difference between `json.load` and `json.loads`?**

The letter `s` means string. `json.loads(text)` parses JSON from a string, and `json.load(file)` parses JSON from an open file object. The same pattern holds for `dumps`, which returns a string, and `dump`, which writes to a file. The common mistake is passing a string to `load` and getting an `AttributeError` about `read`. I check whether my data is in a variable or in a file and choose accordingly.

**Q6. How do JSON types map to Python types, and what does not survive a round trip?**

Objects become dictionaries, arrays become lists, strings stay strings, numbers become `int` or `float`, `true` and `false` become `True` and `False`, and `null` becomes `None`. A round trip changes some things: tuples come back as lists, dictionary keys come back as strings, and sets cannot be serialised at all without converting to a list. Dates are not a JSON type either, so I store them as text, usually in ISO format such as `2025-03-14`. Anything I need to preserve exactly needs a convention that both sides agree on.

**Q7. How do you handle optional keys in nested JSON?**

I use `.get(key, default)` for a key that may be missing, and chain `.get(key, {})` to pass through optional nested objects. I also remember that a key can be present with the value `null`, which becomes `None`, so I test `is None` where that matters. Direct indexing such as `data["tip"]` is reserved for fields that must be there, so a missing one fails loudly. For deeply nested data I print a piece with `json.dumps(..., indent=2)` before writing the access code.

**Q8. Why is a bare `except:` or `except Exception:` considered bad practice?**

It catches far more than I intended, including typos such as a `NameError`, so a real bug turns into silent wrong behaviour. A bare `except:` even catches `KeyboardInterrupt`, which stops me from pressing Ctrl+C to quit. I catch the specific exception I expect, for example `FileNotFoundError` around a file read, and keep the `try` block to the one or two lines that can raise it. There are places for a broad handler, such as the top of a long-running service that logs the failure, but there it always logs and never hides.

**Q9. What do `else` and `finally` do in a `try` statement?**

`else` runs only when the `try` block finished without raising, so it is the place for code that depends on success. That keeps the `try` block short, which makes it clear which line the handler is guarding. `finally` runs always, whether there was an error, a `return` or nothing at all, so it is used for cleanup that must happen. Files are usually handled by `with`, so `finally` shows up for things like releasing a lock or writing a closing log line.

**Q10. When would you raise your own exception or define a custom exception class?**

I raise an exception when a function cannot do its job with the input it was given, instead of returning a magic value like `-1` or `None` that the caller may not check. I choose the closest built-in type, such as `ValueError`, and a message that includes the bad value. I define a custom class, usually a child of `Exception`, when the caller needs to catch a problem from my package specifically, for example `BookingError`, without also catching unrelated errors. When I convert a low-level error into mine, I use `raise MyError(...) from error` so the original cause stays visible.

**Q11. Why use `logging` instead of `print` in a program that runs unattended?**

Logging gives each message a level, so I can show only warnings and errors in normal use and turn on `DEBUG` detail when investigating. I can send the output to a file with a consistent format that includes timestamps. Messages can be filtered or redirected without editing the code that produces them. With `print`, I would delete or comment out lines, and the output would have no structure. I configure it once with `basicConfig`, pass values as `%s` arguments, and never log secrets.

**Q12. A script must process 10,000 input records, and some are bad. How do you design it?**

I validate each record at the edge, as it is read, and collect a list of problems for it instead of stopping at the first. Good records continue and bad ones are logged with the record number and the reason. At the end I report counts, such as 9,870 processed and 130 rejected, and I write the rejects to a separate file so a person can fix them. I make sure one bad record cannot stop the run, but I do not swallow unexpected errors with a broad handler. Finally, I never overwrite the input file, so the run can be repeated safely.
