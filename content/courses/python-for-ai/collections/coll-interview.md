Interviewers for Python and AI roles often start with the built-in collections, because almost every program stores data in them. Read each question, say the answer aloud in under a minute, then check it against the model answer. The practice mode turns each question into a flashcard, so you can test yourself in random order.

**Q1. What is the difference between a list and a tuple?**

Both are ordered and both allow indexing and slicing. A list is mutable, so you can add, remove and replace items. A tuple is immutable, so once it is created its items cannot be replaced. I use a list for a collection that grows or is sorted, and a tuple for a small fixed group such as a coordinate pair or a record. Because tuples cannot change, they can be used as dictionary keys and set members, and lists cannot.

**Q2. What does "mutable" mean, and why does it matter?**

A mutable object can be changed in place after it is created. Lists, dictionaries and sets are mutable, while numbers, strings and tuples are not. It matters because two names can point at the same mutable object, so a change through one name shows through the other. With immutable values that cannot happen, because any "change" creates a new object. Knowing which type I hold tells me whether a method returns a new value or alters the original.

**Q3. What happens when you write `b = a` for a list, and how do you get a real copy?**

Nothing is copied. The assignment gives the same list a second name, so `b.append(1)` also changes `a`. To get an independent list I use `a.copy()`, `list(a)` or `a[:]`. These make a shallow copy, which copies the outer list but still shares any inner lists. For nested data I would use `copy.deepcopy` from the standard library.

**Q4. How does a dictionary differ from a list, and when would you pick each?**

A list is accessed by position and a dictionary by key. I choose a dictionary when I want to look up a value by a meaningful name, such as a price by product name, because it avoids searching through items one by one. I choose a list when the order matters, when I will sort or slice the data, or when I need duplicates. Since Python 3.7 a dictionary also remembers the order in which keys were added.

**Q5. What is the difference between `d[key]` and `d.get(key)`?**

Square brackets raise a `KeyError` when the key is missing. `get` returns `None` instead, or a default value if I pass one as the second argument. I use brackets when a missing key means a bug and I want the program to stop loudly. I use `get` when a missing key is normal, for example an optional field in a record. `get` never adds the key to the dictionary.

**Q6. What makes a value usable as a dictionary key or a set member?**

It has to be hashable, which means it has a fixed value that never changes while it is stored. Strings, numbers and tuples of those qualify. Lists, sets and dictionaries do not, because they can be modified, and Python raises `TypeError: unhashable type`. Python uses a hash of the key to find the entry quickly, which is why changing a key after storing it would break the lookup. If I need a list as a key, I convert it to a tuple first.

**Q7. When would you use a set instead of a list?**

I use a set when I need uniqueness, fast membership tests or set arithmetic. Converting a list to a set removes duplicates. The test `x in a_set` is fast even for large collections, while `x in a_list` checks items one by one. Union, intersection and difference answer questions like "who is in both groups" in one expression. The costs are that a set has no order and no positions, so I cannot index it or keep duplicates.

**Q8. How do list comprehensions work, and when should you avoid them?**

A list comprehension builds a new list from a source in one expression: `[price * 2 for price in prices if price > 10]`. The part before `for` is what to produce and the optional `if` filters items. Dictionary and set comprehensions use the same pattern with curly braces. I avoid them when the logic needs several steps, side effects such as printing, or nested loops that are hard to read. A plain loop is clearer in those cases, and readability is the goal.

**Q9. Why does `items = items.sort()` leave you with `None`, and what is the fix?**

`list.sort()` sorts the list in place and, like most methods that change a list, returns `None`. Assigning that result throws the list away. The fix is to call `items.sort()` on its own line, or use `sorted(items)` when I want a new sorted list and want to keep the original. `sorted` works on any collection and accepts `key` and `reverse`.

**Q10. How would you sort a list of records by two fields?**

I pass a `key` function that returns a tuple, because Python compares tuples one item at a time. For example, `sorted(students, key=lambda s: (-s["score"], s["name"]))` sorts by highest score first and then by name from A to Z. The minus sign flips the order for numbers only. Sorting is stable, so records with equal keys keep their original order, which also allows sorting in two passes when one field is text and needs the opposite direction.

**Q11. How would you count word frequencies in a text and find the top three?**

I split the text into words, then count them. The basic way is a dictionary with `counts[word] = counts.get(word, 0) + 1`. The shorter way is `Counter(words)` from the `collections` module, and `most_common(3)` returns the top three as (word, count) pairs. I would normalise the words first, for example lowercase them and strip punctuation, so that "Tea" and "tea" are counted together.
