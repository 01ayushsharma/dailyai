A variable is a name that points to a value so you can use it again later. Think of a labelled box: the label is the name, and the thing inside is the value. Nearly every program you write for AI will store things like model names, prompts and settings in variables.

## Creating a variable

```python
model_name = "gpt-demo"
print(model_name)
# gpt-demo
```

Step by step:

1. `model_name` is the label (the variable name).
2. `=` is the assignment operator. It does not mean "equals" here; it means "store the value on the right under the name on the left".
3. `"gpt-demo"` is the value, a piece of text.
4. `print(model_name)` looks up the label and shows what is inside. Notice there are no quotes around the name, because we want the value, not the word.

Change the text on line one and the output changes. The print line stays the same, which is the whole point of variables.

## Changing a value

Boxes can be emptied and refilled. This is called reassignment.

```python
max_tokens = 100
print(max_tokens)
max_tokens = 250
print(max_tokens)
# 100
# 250
```

The second assignment replaces the old value. Python reads top to bottom, so the first print still sees 100. A token, by the way, is a small chunk of text that language models read and write; `max_tokens` is a limit on how many.

## Using a variable in a calculation

```python
tokens_used = 40
tokens_used = tokens_used + 10
print(tokens_used)
# 50
```

Python first works out the right side (40 + 10 = 50), then stores the answer back under the same name. The old value is replaced.

## Several variables at once

```python
temperature, top_p = 0.7, 0.9
a = b = 0
print(temperature, top_p, a, b)
# 0.7 0.9 0 0
```

The first line gives two names two values in order. The second gives the same value to both names. `print` accepts several things separated by commas and puts a space between them.

## Variables pointing to variables

```python
first = "hello"
second = first
first = "goodbye"
print(second)
# hello
```

`second = first` copies the current value across. Changing `first` later does not touch `second`. Each label simply points to its own value.

## Checking what is inside: type()

Every value has a type, meaning its kind. `type()` tells you.

```python
price = 2.5
print(type(price))
# <class 'float'>
```

`float` means a number with a decimal point. You will meet all the types in a later lesson.

## Common mistakes

- Using a name before creating it: `print(user_name)` gives `NameError: name 'user_name' is not defined`. Create it on an earlier line.
- Typing the name differently: `Model_name` and `model_name` are different, so the wrong one raises the same `NameError`.
- Writing it backwards: `5 = score` gives `SyntaxError: cannot assign to literal`. The name goes on the left.
- Putting quotes around the name: `print("model_name")` shows the words `model_name`, not the value.

## Practice

Create a variable `prompt` holding `"Tell me a joke"`, then reassign it to `"Tell me a fact"` and print it.

**Solution**

```python
prompt = "Tell me a joke"
prompt = "Tell me a fact"
print(prompt)
# Tell me a fact
```

The second line replaces the first value, so only the newest text is left when `print` runs.

## Key takeaways

- A variable is a name tag attached to a value.
- `=` stores the right-hand value under the left-hand name.
- Reassigning replaces the old value; Python works top to bottom.
- `type()` tells you the kind of value a variable holds.
- Using a name that does not exist gives a `NameError`.
