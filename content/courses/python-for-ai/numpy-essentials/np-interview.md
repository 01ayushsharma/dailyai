Interviewers for data and AI roles often start with NumPy to check that you think in arrays instead of loops. Say each answer aloud in under a minute, then use the practice mode to turn these questions into flashcards.

**Q1. Why is a NumPy array faster than a Python list for numbers?**

An array stores items of one data type side by side in one block of memory. NumPy therefore knows the size of every item and does not have to check types one by one. Operations on the whole array run in compiled C code instead of a Python loop. The difference is large for big data, but for a handful of items a list can be as fast or faster, because calling into NumPy has a small fixed cost.

**Q2. What is a dtype, and what happens when you mix types in one array?**

The dtype is the data type shared by every item, such as `int64`, `float64` or a text type. When you mix types, NumPy picks one that fits all of them, which is called upcasting. For example, whole numbers and a decimal give all decimals, and numbers with a string give all text. This can surprise you, so check `dtype` when results look odd. The default whole-number type also depends on your platform and NumPy version, so name it when size matters.

**Q3. What do `shape`, `ndim` and `size` tell you?**

`shape` is a tuple with the length along each dimension, for example `(30, 24)` for 30 days by 24 hours. `ndim` is the number of dimensions, here 2, and `size` is the total number of items, here 720. Most NumPy errors are shape errors, so printing the shapes is the first debugging step. `reshape` changes the shape without changing the data, and `-1` lets NumPy work out one length.

**Q4. How does `axis` work in `sum` or `mean`?**

The axis you name is the one that gets collapsed. For a table with rows as days and columns as hours, `axis=0` sums down the rows and gives one result per column, which is a total per hour. `axis=1` sums across the columns and gives one result per row, which is a total per day. If I am unsure, I check the shape of the result. Adding `keepdims=True` keeps the collapsed axis with length 1, which is useful for later arithmetic.

**Q5. Explain broadcasting and give an example of when it fails.**

Broadcasting lets NumPy combine arrays of different shapes by virtually stretching dimensions of length 1. It compares shapes from the right, and each pair of lengths must be equal or one of them must be 1. A `(3, 4)` table minus a `(4,)` row of column averages works. A `(3, 4)` table plus a `(3,)` array of one bonus per row fails, because 4 and 3 clash. The fix is to reshape the second array to `(3, 1)`.

**Q6. What is the difference between a view and a copy?**

A view looks at the same memory as the original, so changing one changes the other. A copy has its own data. Basic slicing, and usually `reshape` and transpose, give views, while fancy indexing and boolean masks give copies. `b = a` makes no copy at all, it is just another name. I use `.copy()` when I plan to change data and need the original kept, and `np.shares_memory` to check a doubt.

**Q7. How do boolean masks work, and why do you need `&` instead of `and`?**

A comparison such as `a > 5` gives an array of `True` and `False`, one per item. Indexing with it filters the array, and `mask.sum()` counts the matches. To combine conditions, I use `&`, `|` and `~` with brackets around each condition. The keywords `and` and `or` ask for one truth value of the whole array, which is ambiguous, so NumPy raises an error. For choosing between two values while keeping the shape, I use `np.where`.

**Q8. How would you replace a loop with a vectorised version?**

First I identify what the loop does to a single item. Then I write that calculation using the whole array instead, such as `celsius * 9 / 5 + 32`. Conditions inside the loop become masks or `np.where`, and functions such as `math.sqrt` become `np.sqrt`. If each step depends on the previous result, a loop may be unavoidable. I also check that both versions give the same answer before comparing speed.

**Q9. What is the dot product, and how do you compute cosine similarity?**

The dot product multiplies two vectors item by item and adds the results; in NumPy it is `a @ b`. Cosine similarity divides it by the product of the two vector lengths, with `np.linalg.norm` giving each length. The result runs from -1 to 1, and values near 1 mean the vectors point in a similar direction. It is used to compare embeddings, because it ignores the size of the vectors. For many rows at once, `matrix @ query` gives all the dot products in one step.

**Q10. How do you generate random numbers reproducibly?**

I create one generator with `rng = np.random.default_rng(seed)` and call its methods, such as `rng.integers`, `rng.normal` or `rng.choice`. The same seed gives the same sequence, so experiments and tests can be repeated. I create the generator once and pass it around, instead of making a new one each time. NumPy only promises identical numbers within one version, so tests should check properties such as shapes and ranges rather than exact values.

**Q11. How would you check that a speed-up is real?**

I time both versions with `timeit.repeat`, build the data outside the timer, and use realistic data sizes. I take the minimum of the repeats, because it is the run least disturbed by other programs. I check that the two versions return the same result first. Finally I report the ratio, for example "about 20 times faster", because the ratio carries over between machines better than raw times.

**Q12. A teammate's function changes the caller's array unexpectedly. What is probably happening, and how do you fix it?**

Arrays are passed by reference, and operations such as assignment into a slice change the shared memory. If the function modifies its argument in place, the caller's array changes too. The fix is to copy at the start with `values = values.copy()`, or to build a new array instead of assigning into the old one. I would also say in the docstring whether the function changes its input.
