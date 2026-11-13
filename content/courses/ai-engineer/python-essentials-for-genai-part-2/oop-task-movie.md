## The brief

You are building the data layer for a small film-recommendation app that will later feed movie details into an AI assistant. Each movie needs a title, a release year and a rating. Ratings must be sensible, so the class should refuse anything outside 0 to 10. You will practise constructors, `self`, attributes and methods.

## What your program must do

1. Define a `Movie` class whose constructor takes `title`, `year` and an optional `rating` (default `0`).
2. Add a `describe()` method that returns a sentence such as `Inception (2010) - rated 8.8/10`.
3. Add a `rate(score)` method that updates the rating only when `score` is between 0 and 10, and returns `True` or `False` to say whether it worked.
4. Create two movies, rate them (one valid, one invalid) and print the descriptions.

## Hints

- Store everything with `self.` in `__init__`.
- `describe()` should `return` a string, not print it, so it stays reusable.
- A chained comparison such as `0 <= score <= 10` is valid Python.
- Methods can use their own attributes, for example `self.rating`.

## Expected output

```text
Inception (2010) - rated 0/10
Inception (2010) - rated 8.8/10
Rejected rating 11
Dune (2021) - rated 8/10
```

## Solution

```python
class Movie:
    def __init__(self, title, year, rating=0):
        self.title = title
        self.year = year
        self.rating = rating

    def describe(self):
        return f"{self.title} ({self.year}) - rated {self.rating}/10"

    def rate(self, score):
        if 0 <= score <= 10:
            self.rating = score
            return True
        return False

film = Movie("Inception", 2010)
print(film.describe())
film.rate(8.8)
print(film.describe())

if not film.rate(11):
    print("Rejected rating 11")

dune = Movie("Dune", 2021, 8)
print(dune.describe())
```

Walkthrough:

1. `Movie("Inception", 2010)` runs `__init__`, which stores the title, year and the default rating `0` on the new object.
2. `describe()` reads those attributes through `self` and builds an f-string.
3. `film.rate(8.8)` passes the check `0 <= 8.8 <= 10`, so the rating is replaced and `True` is returned.
4. `film.rate(11)` fails the check, leaves the rating untouched and returns `False`, so the `if not` branch prints the rejection.
5. `dune` is a second, independent object with its own data.

## Stretch goals

- Add a `genre` attribute with a default of `"Unknown"`.
- Keep a list of every score in `self.scores` and add an `average()` method.
- Raise a `ValueError` in `rate()` instead of returning `False`, and catch it with `try/except`.
