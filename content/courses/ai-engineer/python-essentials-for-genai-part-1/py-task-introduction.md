## The brief

A community AI club is printing name badges for a meetup. Each member answers a few questions at a computer, and the program prints a neat introduction card. You will use `input()`, conversion and f-strings, all taught earlier. Starter skeleton:

```python
# 1. ask for name, role, favourite model, years of experience
# 2. convert years to a number
# 3. print the introduction
```

## What your program must do

1. Ask for the person's name, role and favourite AI model.
2. Ask for years of experience and convert the answer to a number.
3. Print a title line and a separator.
4. Print an introduction sentence using an f-string, such as `Hi, I'm Asha, a student...`.
5. Print how many years of experience there will be in 5 years.

## Hints

- Every `input()` returns a string, so only the years need `int()`.
- Put the whole `input()` call inside `int(...)` to convert in one step.
- In an f-string, any expression fits inside the curly braces, for example `{years + 5}`.
- Use `.title()` on the name if you want it capitalised neatly.

## Expected output

```text
Name: asha
Role: student
Favourite model: Claude
Years of experience: 2
=== MEMBER CARD ===
Hi, I'm Asha, a student.
My favourite model is Claude.
I have 2 years of experience, so that will be 7 in five years.
```

## Solution

```python
name = input("Name: ")
role = input("Role: ")
model = input("Favourite model: ")
years = int(input("Years of experience: "))

print("=== MEMBER CARD ===")
print(f"Hi, I'm {name.title()}, a {role}.")
print(f"My favourite model is {model}.")
print(f"I have {years} years of experience, so that will be {years + 5} in five years.")
```

How it works:

1. Three `input()` calls store text answers. The fourth is wrapped in `int()`, so `years` is a real number.
2. The title line prints once.
3. Each f-string fills the curly braces with variable values; `name.title()` turns `asha` into `Asha`.
4. `{years + 5}` is calculated first and then placed in the sentence.

## Stretch goals

- Also ask for the person's city and add it to the card.
- Ask for years as a decimal (like 1.5) using `float()`.
- Print the name in capitals on its own line using `.upper()`.
