## The brief

You are starting a learning journal and want a small "details notebook" that prints a tidy card about you. It will be the first thing your program shows each time it runs. Use only `print`, comments and strings. Start from this skeleton:

```python
# Details notebook
# 1. print a title
# 2. print a separator line
# 3. print your details
```

## What your program must do

1. Print a title line, such as `MY DETAILS NOTEBOOK`.
2. Print a separator made of repeated dashes, on its own line.
3. Print four lines: your name, your city, your favourite AI tool and your learning goal.
4. Print a blank line between the details and a closing message.
5. Include at least three comments explaining each part.

## Hints

- `print()` with nothing inside prints an empty line.
- Type the separator by hand, for example `print("--------------------")`.
- Write the label and the value in one string, like `"Name: Asha"`.
- Run the file after every few lines so mistakes are easy to find.

## Expected output

```text
MY DETAILS NOTEBOOK
--------------------
Name: Asha
City: Pune
Favourite AI tool: ChatGPT
Goal: Build my own chatbot

Keep learning, one line at a time!
```

## Solution

```python
# Title of the notebook
print("MY DETAILS NOTEBOOK")
print("--------------------")

# My personal details
print("Name: Asha")
print("City: Pune")
print("Favourite AI tool: ChatGPT")
print("Goal: Build my own chatbot")

# Blank line, then a closing message
print()
print("Keep learning, one line at a time!")
```

How it works:

1. The first two prints show the title and a dashed line. Python runs them in order, top to bottom.
2. The four detail lines each print one string, so each gets its own line on the screen.
3. `print()` has nothing to show, so it just moves down a line and creates the blank gap.
4. The final print shows the closing message. The comments are ignored.

## Stretch goals

- Add a second separator under the details.
- Add a line with your favourite programming language and your reason for learning.
- Add a short comment above every print line saying what it shows.
