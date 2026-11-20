## Goal

Build a library shelf manager. A dictionary holds the books, a set of members is kept for each book, set operations find genres nobody has borrowed, and a sorted report prints how many copies are still on the shelf.

## Scenario

A small community library has a handful of shelves, and the volunteer, Meena, keeps the records on paper. She wants a script that answers three questions: "How many copies of each book are on the shelf right now?", "Which genres has nobody borrowed yet?" and "Who has borrowed more than one book?" The titles and names are made up for this exercise. Every loan removes one copy from the shelf and records the member's name; every return puts the copy back and removes the name.

## Starter code

Create `shelf.py` in your `python-for-ai` folder and paste this in. The comments mark where your code goes.

```python
# shelf.py - library shelf manager
books = {
    "Emma": {"genre": "classic", "copies": 3},
    "Dune": {"genre": "science fiction", "copies": 2},
    "Persuasion": {"genre": "classic", "copies": 1},
    "The Hobbit": {"genre": "fantasy", "copies": 2},
    "Kim": {"genre": "adventure", "copies": 1},
}

# who currently has each book (a set of names per title)
borrowers = {title: set() for title in books}

loans = [
    ("Asha", "Emma"),
    ("Ravi", "Dune"),
    ("Asha", "Dune"),
    ("Meena", "Persuasion"),
]
returns = [("Ravi", "Dune")]

# step 1: for every loan, take one copy off the shelf and add the member to the set
# step 2: for every return, put one copy back and remove the member from the set
# step 3: build a set of genres that have at least one borrower
# step 4: use set difference to find the genres nobody has borrowed
# step 5: print the availability report, sorted by title
# step 6: print the members who hold more than one book
```

## Steps

1. Loop over `loans`. Unpack each tuple into `member` and `title`. Subtract 1 from `books[title]["copies"]` and call `borrowers[title].add(member)`.
2. Loop over `returns` the same way. Add 1 back to the copies and call `borrowers[title].discard(member)`.
3. Make `all_genres = {info["genre"] for info in books.values()}`, a set comprehension.
4. Make `borrowed_genres` with a loop or comprehension: the genres of every title whose borrower set is not empty. Truthiness helps here, because an empty set counts as false.
5. Print `sorted(all_genres - borrowed_genres)` after a label, so you see the genres nobody has borrowed.
6. Print the report with a loop over `sorted(books)`. Print each title left-aligned in 12 characters, then the copies right-aligned in 8, then the borrowers sorted and joined with `", ".join(...)`, or `-` when nobody has the book.
7. Count how many books each member holds. Use a dictionary and `.get(name, 0) + 1`, looping over every set in `borrowers.values()`. Print members with a count above 1, in sorted order.

## Expected output

```text
Genres nobody has borrowed: ['adventure', 'fantasy']

Title        On shelf  Borrowed by
Dune                1  Asha
Emma                2  Asha
Kim                 1  -
Persuasion          0  Meena
The Hobbit          2  -

Members with more than one book: ['Asha']
```

Spacing may differ slightly, but the numbers and names must match.

## Self-check

- [ ] The script runs with no error and prints three parts: genres, the report and the members.
- [ ] Dune shows 1 copy on the shelf, because Ravi returned his copy.
- [ ] The report is sorted by title.
- [ ] Persuasion shows 0 on the shelf and Meena as the borrower.
- [ ] The genre list contains only genres whose books have no borrowers.
- [ ] You used sets for borrowers and set difference for the genres.

## Stretch goal

Add a check that stops a loan when no copies are left: before subtracting, test `if books[title]["copies"] == 0` and print `Sorry, <title> is out` instead. Add the loan `("Kabir", "Persuasion")` at the end of `loans` to try it; skip the rest of that pass with `continue` (module 3).

Expected result (the line appears before the report, and Persuasion still shows 0 copies and only Meena):

```text
Sorry, Persuasion is out
```
