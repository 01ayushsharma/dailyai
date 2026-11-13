Some functions belong with a class by topic but need neither an object nor the class itself. Python calls these static methods. Think of a calculator printed on the back of a recipe book: it lives with the book but does not use any recipe.

## Three kinds of method

| Kind | Decorator | First parameter | Can use |
| --- | --- | --- | --- |
| Instance method | none | `self` | the object's data |
| Class method | `@classmethod` | `cls` | the class's data |
| Static method | `@staticmethod` | none | only what you pass in |

## A static method

A **static method** is a plain function placed inside a class. It gets no `self` and no `cls`.

```python
class TokenTools:
    @staticmethod
    def rough_tokens(text):
        return len(text.split())

print(TokenTools.rough_tokens("Hello brave new world"))
# 4
```

Python does not pass anything automatically here. `rough_tokens` receives exactly the text you give it, so it works without creating an object. This is a rough word count, not a real token count - real tokenisers split text differently.

## Using it from an instance too

```python
class TokenTools:
    def __init__(self, limit):
        self.limit = limit

    @staticmethod
    def rough_tokens(text):
        return len(text.split())

    def fits(self, text):
        return TokenTools.rough_tokens(text) <= self.limit

tools = TokenTools(3)
print(tools.fits("one two"))
print(tools.fits("one two three four"))
# True
# False
```

The instance method `fits` uses `self.limit` and calls the static helper for the calculation. Static methods are a tidy way to group helper logic with the class that uses it.

## When to choose which

- Need the object's data? Use an instance method.
- Need shared class data? Use a class method.
- Need neither? Use a static method (or a normal function if it has nothing to do with the class).

## Common mistakes

Forgetting `@staticmethod` while leaving out `self`:

```python
class TokenTools:
    def rough_tokens(text):
        return len(text.split())

TokenTools().rough_tokens("a b")
# TypeError: TokenTools.rough_tokens() takes 1 positional argument but 2 were given
```

Python passed the object as `text`, plus your argument. Fix: add `@staticmethod` above the method. The opposite mistake is adding `self` to a static method, then getting `TypeError: ... missing 1 required positional argument`.

## Practice

Write a static method `is_empty(text)` on a class `TextTools` returning `True` for blank text.

**Solution**

```python
class TextTools:
    @staticmethod
    def is_empty(text):
        return text.strip() == ""

print(TextTools.is_empty("   "))
# True
```

`strip()` removes spaces at both ends, so a string of only spaces becomes empty.

## Key takeaways

- A static method uses `@staticmethod` and takes no `self` or `cls`.
- It is a helper that belongs to the class by topic only.
- Call it on the class or on an object.
- Pick instance, class or static based on what data the method needs.
