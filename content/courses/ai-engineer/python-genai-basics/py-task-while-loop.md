## The brief

You are building the terminal version of a tiny chat assistant. It greets the user, then keeps accepting messages until they type `quit`. It does not call an AI yet - it just echoes a reply and keeps score of how many messages were sent and how many characters were typed. This is the skeleton every chatbot loop grows from.

## What your program must do

1. Print a welcome message that explains how to quit.
2. Use a `while True` loop that asks `You: ` each time.
3. Stop with `break` when the user types `quit` (in any capitals).
4. Skip empty messages with `continue` without counting them.
5. Reply with `Bot: You said <message>` and count each real message and its characters.
6. When finished, print how many messages were sent and the total characters.

## Hints

- `.strip()` removes spaces from both ends of the text, and `.lower()` handles capitals.
- Create `count` and `chars` before the loop.
- An empty string is false, so `if not text:` detects an empty message.
- Put the `quit` check before you do any counting.

## Expected output

```text
Type quit to leave.
You: hello
Bot: You said hello
You: 
You: how are you
Bot: You said how are you
You: Quit
Messages: 2
Characters: 16
```

## Solution

```python
print("Type quit to leave.")

count = 0
chars = 0

while True:
    text = input("You: ").strip()
    if text.lower() == "quit":
        break
    if not text:
        continue
    print("Bot: You said", text)
    count += 1
    chars += len(text)

print("Messages:", count)
print("Characters:", chars)
```

Walkthrough:

1. `count` and `chars` start at zero outside the loop so they survive each pass.
2. `while True` keeps asking. The input is stripped of spaces.
3. `"Quit".lower()` is `"quit"`, so `break` ends the loop immediately.
4. A blank line makes `text` empty, so `continue` goes straight back to the question.
5. "hello" is 5 characters and "how are you" is 11, which is 16 in total. The empty line was skipped.

## Stretch goals

- Print the average message length at the end.
- Reply `Goodbye!` when the user types `bye` as well as `quit`.
- Stop automatically after 5 messages.
