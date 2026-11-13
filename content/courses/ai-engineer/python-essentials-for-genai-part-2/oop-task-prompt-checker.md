## The brief

LLMs have limits, and long prompts get rejected or cost more. Your team wants a small checker that tells whether a prompt is short enough before it is sent. The pure check does not need any object, so it suits a static method. A friendlier instance version remembers a chosen limit and reuses that check.

## What your program must do

1. Create a `PromptChecker` class.
2. Add a static method `is_within_limit(prompt, max_chars)` returning `True` when the prompt length is at most `max_chars`.
3. The constructor takes `max_chars` and stores it.
4. Add an instance method `check(prompt)` that uses the static method and returns a message saying whether the prompt is accepted or how many characters over it is.
5. Test it with a short and a long prompt.

## Hints

- A static method needs the `@staticmethod` decorator and no `self`.
- Inside the instance method, call `PromptChecker.is_within_limit(...)`.
- `len(prompt)` gives the number of characters.
- Subtract the limit to find how far over the prompt is.

## Expected output

```text
True
False
Accepted (18/20 characters)
Too long by 24 characters
```

## Solution

```python
class PromptChecker:
    def __init__(self, max_chars):
        self.max_chars = max_chars

    @staticmethod
    def is_within_limit(prompt, max_chars):
        return len(prompt) <= max_chars

    def check(self, prompt):
        if PromptChecker.is_within_limit(prompt, self.max_chars):
            return f"Accepted ({len(prompt)}/{self.max_chars} characters)"
        over = len(prompt) - self.max_chars
        return f"Too long by {over} characters"

print(PromptChecker.is_within_limit("Hello", 10))
print(PromptChecker.is_within_limit("Hello there, friend", 10))

checker = PromptChecker(20)
print(checker.check("Explain tokens now"))
print(checker.check("Write a detailed essay about neural networks"))
```

Walkthrough:

1. `is_within_limit` only looks at the two values it is given, so it needs no object and is called straight on the class.
2. `"Hello"` has 5 characters, within 10, so `True`; the second prompt has 19, so `False`.
3. `PromptChecker(20)` stores the limit on the object.
4. `check` passes `self.max_chars` into the static helper, then builds a message either way.
5. The first prompt has 18 characters, within 20; the long one has 44, so it is over by 24.

## Stretch goals

- Add a static method `count_words(prompt)` and include it in the message.
- Add a class variable `DEFAULT_LIMIT = 100` and use it when no limit is given.
- Add a `trim(prompt)` method that cuts the prompt to the limit.
