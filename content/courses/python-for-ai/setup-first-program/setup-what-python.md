## Why this matters

You want to build things with AI: a chatbot that answers questions about your documents, a script that sorts support emails, or a chart that shows how a model is doing. Behind almost every one of those projects sits some Python code. Before you install anything, it helps to know what Python actually is, why so much AI work happens in it, and where this course will take you. Then each later lesson has a place to fit.

## The idea

**Python** is a programming language: a set of rules for writing instructions that a computer can follow. You write those instructions as plain text in a file, and a program called the **Python interpreter** reads the file and carries out the instructions one line at a time. "Installing Python" means installing that interpreter on your computer.

People choose Python for three reasons that matter to you as a beginner:

- **It reads almost like English.** `if temperature > 30: print("Too hot")` is close to what you would say out loud. You spend your energy on the problem, not on punctuation.
- **It is general purpose.** The same language runs a five-line script on your laptop and the server behind a web app.
- **It has a huge ecosystem.** An **ecosystem** is everything built around a language: free add-on code called **libraries** (or **packages**), tools, tutorials and people answering questions. A library is code someone else wrote and shared so you do not have to write it yourself.

That third point is why AI work leans on Python. When you train a model, prepare data or call a model provider, someone has usually already written a solid Python library for it. Here is where Python shows up along a typical AI project:

<figure class="diagram">
<svg viewBox="0 0 760 170" role="img" aria-labelledby="sfp-what-t sfp-what-d">
<title id="sfp-what-t">Where Python appears in an AI project</title><desc id="sfp-what-d">Four steps from left to right: collect data (files, spreadsheets, web APIs), prepare data (cleaning and reshaping with NumPy and Pandas), use a model (train one, or call a hosted model through a provider's Python library), and ship it (a script, notebook, chart or small web app). Python is used at every step.</desc>
<defs><marker id="ah-sfp-what" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#6c7bff"/></marker></defs>
<text class="d-label" x="30" y="28">ONE AI PROJECT, PYTHON AT EVERY STEP</text>
<rect class="d-box" x="30" y="50" width="150" height="70" rx="10"/><text class="d-txt" x="105" y="80">Collect data</text><text class="d-sub" x="105" y="100">files, sheets, APIs</text>
<rect class="d-box" x="220" y="50" width="150" height="70" rx="10"/><text class="d-txt" x="295" y="80">Prepare data</text><text class="d-sub" x="295" y="100">NumPy, Pandas</text>
<rect class="d-box alt" x="410" y="50" width="150" height="70" rx="10"/><text class="d-txt" x="485" y="80">Use a model</text><text class="d-sub" x="485" y="100">train it or call it</text>
<rect class="d-box good" x="600" y="50" width="130" height="70" rx="10"/><text class="d-txt" x="665" y="80">Ship it</text><text class="d-sub" x="665" y="100">script, chart, app</text>
<path class="d-line" d="M180 85H218" marker-end="url(#ah-sfp-what)"/><path class="d-line" d="M370 85H408" marker-end="url(#ah-sfp-what)"/><path class="d-line" d="M560 85H598" marker-end="url(#ah-sfp-what)"/>
<text class="d-sub" x="380" y="150">This course covers the Python you need for all four boxes</text>
</svg>
</figure>

- **Collecting data**: reading files and spreadsheets, or asking a website for data through a **web API** (a way for programs to talk to each other over the internet).
- **Preparing data**: cleaning, filtering and reshaping it. The libraries NumPy and Pandas do most of this work.
- **Using a model**: training one with a library such as scikit-learn or PyTorch, or sending text to a hosted model. Model providers such as OpenAI and Anthropic publish official Python libraries for this.
- **Shipping it**: a script a teammate can run, a notebook with charts, or a small web app.

### How this course is organised

The course has ten modules. Each one builds on the one before:

1. **Setup and first program** (you are here): install Python, run code, read errors.
2. **Variables, types and strings**: storing values and working with text.
3. **Conditions and loops**: making decisions and repeating work.
4. **Lists, dicts, sets and tuples**: holding many values at once.
5. **Functions and modules**: packaging code so you can reuse it.
6. **Files, JSON and errors**: reading and writing data, and handling problems.
7. **Classes and objects**: grouping data with the code that works on it.
8. **NumPy essentials**: fast maths on whole arrays of numbers.
9. **Pandas for data work**: tables of data, the everyday tool for AI data prep.
10. **Environments, packages and calling APIs**: setting up real projects and talking to web services.

Every module ends with a quiz, a set of interview questions and a hands-on task. The examples are tested with Python 3.11, and any newer Python 3 version works too.

## Example

You do not need to understand this code yet. It is here so you can see what Python looks like when it does a tiny "AI-flavoured" job: guessing whether short customer reviews are positive or negative by counting happy and unhappy words. Real models are far smarter, but the shape is the same: text goes in, a label comes out.

```python
# A very small review labeller: count good and bad words in each review.
good_words = {"fast", "hot", "friendly", "great", "fresh"}
bad_words = {"cold", "late", "rude", "soggy", "slow"}

reviews = [
    "Fast delivery and the pizza was hot",
    "Cold fries and a late driver",
    "Great food and a friendly driver but slow service",
]

for review in reviews:
    words = review.lower().split()
    good = sum(word in good_words for word in words)
    bad = sum(word in bad_words for word in words)
    label = "positive" if good > bad else "negative" if bad > good else "mixed"
    print(label, "-", review)
```

Output:

```text
positive - Fast delivery and the pizza was hot
negative - Cold fries and a late driver
positive - Great food and a friendly driver but slow service
```

The comment on the first line (starting with `#`) is a note for humans. The rest reads nearly like a recipe: for each review, split it into words, count the good and bad ones, pick a label, print it. By the end of module 3 you will be able to write code like this yourself.

## Common mistakes

- **Thinking you need maths or a computer science degree first.** You need neither to start. The course explains each idea when it first appears.
- **Jumping straight to AI libraries.** Calling a model is a few lines of code, but reading its output, cleaning data and fixing errors needs the basics. Skipping them makes everything later slower.
- **Mixing up Python 2 and Python 3.** Python 2 is retired. Old blog posts may still show it (for example `print "hello"` without brackets). Always use Python 3.
- **Copying code you do not understand into a project.** Run it in a small test file first and read what it does.

## Try it

No installation is needed for this one. Look at the review labeller above and predict, without running anything, what label it would give to the review `"Fresh bread but rude staff"`.

Expected result: `mixed`. The word `fresh` is a good word and `rude` is a bad word, so there is one of each and neither side wins. Once Python is installed (next lessons), you can add this review to the list and check your answer.

## Recap

- Python is a programming language; the Python interpreter is the program that runs your code line by line.
- Libraries are shared code you can reuse, and Python's large collection of them is the main reason AI work uses it.
- Python appears at every step of an AI project: collecting data, preparing it, using a model and shipping the result.
- This course goes from first script to NumPy, Pandas and calling a web API, in ten modules, each ending with a quiz, interview questions and a task.
