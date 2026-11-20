## Why this matters

Data from outside your program cannot be trusted: a user types a letter where a number belongs, a CSV has an empty cell, a JSON reply is missing a field. When that data flows deep into your code, the error appears far from its cause, and the message ("`NoneType` is not subscriptable") says nothing about the real problem. **Validation** means checking data at the edges, where it enters your program, and rejecting or fixing it there with a clear message. This lesson combines `raise` and `try`/`except` into a small, repeatable pattern. It assumes the previous lessons in this chapter.

## The idea

Validate at the **edges**: where you read a file, parse JSON, or accept typed input. Inside the program, you can then trust the data. A validation function does three things for each record.

1. **Check the type.** Is `seats` a number at all?
2. **Check the range or shape.** Is it at least 1? Is the time between 0 and 23?
3. **Check that required fields exist.** Is `name` present and non-empty?

When a check fails, raise an error whose message names the field and the bad value. Collect the failures instead of stopping at the first one, so that a person sees everything wrong in one go.

### One value at a time

```python
# validate_value.py - small checking functions
def parse_seats(value):
    if isinstance(value, bool) or not isinstance(value, int):
        raise TypeError(f"seats must be a whole number, got {value!r}")
    if not 1 <= value <= 10:
        raise ValueError(f"seats must be between 1 and 10, got {value}")
    return value


for candidate in [2, "3", 0, 4.5, 12]:
    try:
        print("ok:", parse_seats(candidate))
    except (TypeError, ValueError) as error:
        print("bad:", error)
```

```text
ok: 2
bad: seats must be a whole number, got '3'
bad: seats must be between 1 and 10, got 0
bad: seats must be a whole number, got 4.5
bad: seats must be between 1 and 10, got 12
```

`isinstance(value, int)` asks whether a value is an integer. In Python, `True` counts as an integer, so the extra `isinstance(value, bool)` test rejects it. The chained comparison `1 <= value <= 10` reads like a maths statement.

### A whole record

For a dictionary, check that the required keys exist before reading them. Return a list of problems rather than raising on the first one.

```python
# validate_record.py - collect every problem with a record
REQUIRED = ["name", "seats", "hour"]


def find_problems(record):
    problems = []
    for field in REQUIRED:
        if field not in record or record[field] in (None, ""):
            problems.append(f"{field} is missing")
    if problems:
        return problems
    if not isinstance(record["seats"], int) or record["seats"] < 1:
        problems.append(f"seats must be a positive whole number, got {record['seats']!r}")
    if not isinstance(record["hour"], int) or not 6 <= record["hour"] <= 21:
        problems.append(f"hour must be between 6 and 21, got {record['hour']!r}")
    return problems


print(find_problems({"name": "Asha", "seats": 2, "hour": 7}))
print(find_problems({"name": "Ravi", "seats": 0, "hour": 25}))
print(find_problems({"seats": 1, "hour": None}))
```

```text
[]
['seats must be a positive whole number, got 0', 'hour must be between 6 and 21, got 25']
['name is missing', 'hour is missing']
```

An empty list means the record is valid. The function returns early when fields are missing, because checking the type of something that is not there would only add confusing messages.

### Cleaning input you accept from a person

Typed or CSV data arrives as text. Strip it, convert it, and handle the failure in one place.

```python
# read_whole_number.py - convert text safely
def to_whole_number(text, low, high):
    cleaned = text.strip()
    try:
        number = int(cleaned)
    except ValueError:
        return None, f"{cleaned!r} is not a whole number"
    if not low <= number <= high:
        return None, f"{number} is outside {low} to {high}"
    return number, None


for text in [" 4 ", "four", "40"]:
    number, problem = to_whole_number(text, 1, 10)
    print(repr(text), "->", number if problem is None else problem)
```

```text
' 4 ' -> 4
'four' -> 'four' is not a whole number
'40' -> 40 is outside 1 to 10
```

The function returns a pair: the number and `None`, or `None` and a reason. That lets the caller decide whether to skip, log or stop. Printing `repr(text)` shows the input, including its spaces, next to each result.

## Example

Split a batch of booking records into good and rejected ones, and report why each one was rejected. A `;` joins several problems into one line.

```python
# split_records.py - separate good records from bad ones
def find_problems(record):
    problems = []
    if not record.get("name"):
        problems.append("name is missing")
    seats = record.get("seats")
    if not isinstance(seats, int) or seats < 1:
        problems.append(f"seats must be a positive whole number, got {seats!r}")
    return problems


records = [
    {"name": "Asha", "seats": 2},
    {"name": "", "seats": 3},
    {"name": "Ravi", "seats": "two"},
    {"seats": 0},
]

good = []
rejected = []
for record in records:
    problems = find_problems(record)
    if problems:
        rejected.append((record, problems))
    else:
        good.append(record)

print(len(good), "good,", len(rejected), "rejected")
for record, problems in rejected:
    print(record.get("name", "?"), "->", "; ".join(problems))
```

```text
1 good, 3 rejected
 -> name is missing
Ravi -> seats must be a positive whole number, got 'two'
? -> name is missing; seats must be a positive whole number, got 0
```

The empty name prints as nothing before the arrow, because `record.get("name", "?")` returns the empty string when the key exists. Only a missing key gives `?`. Good records continue through the program, and the rejected list is ready to log or show to a person.

## Common mistakes

- **Validating deep inside the program instead of at the edge.** The error then shows up far from its cause. Check data as soon as it arrives.
- **Stopping at the first problem.** A person fixing a file wants the full list. Collect the problems, then report them together.
- **Messages without the bad value.** "Invalid seats" does not help. Include the field name and the value, using `!r` so that stray spaces show.
- **Trusting `if value:` to mean "present".** `0` and an empty string are both false. Test `is None` or `== ""` when `0` is a legal value.

## Try it

Write `check_price.py` with a function `check_price(value)` that returns the price if it is an `int` or `float` greater than 0, and otherwise raises `ValueError` with the message `price must be a positive number, got <value>`. Call it for `25`, `0` and `"free"` inside `try`/`except ValueError`, printing the result or the message each time.

Expected result:

```text
25
price must be a positive number, got 0
price must be a positive number, got free
```

## Recap

- Validate at the edges of the program, where data from files, JSON or people comes in.
- Check the type, the range and the required fields, and put the field name and bad value in each message.
- Return or collect a list of problems when a person needs to see them all, and raise an exception when the caller must stop.
- Convert text with `strip()` and `int()` in one function, so the handling is in one place.
- Use `isinstance` to check types, remembering that `True` is also an `int`.
