So far your programs have used values you typed into the file. With `input()` a program can ask the person running it a question and wait for the answer. That is the first step towards a chatbot, which is simply a program that listens and then replies.

## The idea

`input()` shows a message (the prompt), pauses, and waits while the user types and presses Enter. Whatever they typed comes back as a value you can store.

```python
name = input("Enter your name: ")
print(f"Hello, {name}!")
```

A sample run looks like this:

```text
Enter your name: Asha
Hello, Asha!
```

Step by step:

1. Python prints `Enter your name: ` and stops.
2. The user types `Asha` and presses Enter.
3. `input()` hands back the text `"Asha"`, which is stored in `name`.
4. The f-string uses it to build the greeting.

If the user typed `Ravi`, the greeting would say Ravi. The code did not change.

## Writing a good prompt message

Tell the user what to type, and end with a space so their answer is not squashed against your text. `input("Age: ")` is clearer than `input()`, which shows nothing and leaves the user wondering what happened.

## Input is always a string

Even if the user types digits, `input()` gives you text.

```python
age = input("Enter your age: ")
print(type(age))
```

```text
Enter your age: 30
<class 'str'>
```

So `age + 1` would fail. You must convert first.

## Converting the answer

```python
tokens = int(input("How many tokens? "))
print(tokens * 2)
```

```text
How many tokens? 150
300
```

The inside runs first: `input()` returns `"150"`, then `int()` turns it into the number 150. For decimals use `float()`:

```python
temperature = float(input("Temperature: "))
print(temperature * 2)
```

```text
Temperature: 0.7
1.4
```

Floating point can occasionally show tiny extra digits, such as `0.30000000000000004` for `0.1 + 0.2`. That is normal for computers, and f-string formatting such as `{value:.1f}` tidies it.

## Putting it together

```python
prompt = input("Your question: ")
words = len(prompt.split())
print(f"You asked {words} words.")
```

```text
Your question: what is a token
You asked 4 words.
```

`prompt.split()` cuts the text at spaces into a list of words, and `len` counts them.

## Common mistakes

- Doing sums on text: `input("Number: ") + 1` gives `TypeError: can only concatenate str (not "int") to str`. Wrap the input in `int()`.
- Typing words when a number is expected: `int("abc")` gives `ValueError: invalid literal for int() with base 10: 'abc'`. Checking for this comes later in the course.
- Decimal into `int`: typing `2.5` for `int(input(...))` gives the same `ValueError`. Use `float()`.
- Forgetting brackets: `name = input` stores the function itself, not the user's text.

## Practice

Ask for the user's favourite model and print `Great choice: <model>`.

**Solution**

```python
model = input("Favourite model: ")
print(f"Great choice: {model}")
```

```text
Favourite model: Claude
Great choice: Claude
```

The answer is already text, so no conversion is needed before putting it in the f-string.

## Key takeaways

- `input("message")` pauses and returns what the user typed.
- The result is always a string.
- Use `int()` or `float()` to turn it into a number.
- Always include a clear prompt message.
- Bad input causes errors for now; you will handle that later.
