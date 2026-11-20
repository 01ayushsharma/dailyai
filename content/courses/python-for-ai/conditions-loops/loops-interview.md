Interviewers for Python and AI roles usually start with loops and conditions, because they show whether you can think through a program step by step. Read each question, say the answer aloud in under a minute, then check it against the model answer. The practice mode turns each question into a flashcard so you can drill them.

**Q1. What is the difference between `if`, `elif` and `else`?**

`if` runs its block when its condition is true. `elif` adds another condition that is only checked when every earlier test was false. `else` has no condition and runs when nothing above matched. Python checks the tests from top to bottom and runs only the first block that matches. That is why the order of the tests matters, and why separate `if` statements behave differently from an `if`/`elif` chain.

**Q2. How does Python know which lines belong to an `if` or a loop?**

It uses indentation, which means the spaces at the start of a line. The line with `if` or `for` ends with a colon, and the lines indented under it form the block. The standard is four spaces, and mixing tabs and spaces causes an `IndentationError`. Unlike many languages, there are no curly braces, so the layout is part of the code.

**Q3. When would you choose a `for` loop and when a `while` loop?**

I use `for` when I have a collection to walk through or a known number of repeats, such as every order in a list or `range(10)`. I use `while` when the number of repeats depends on something that changes, such as waiting until a savings goal is met or a user types a stop word. A `for` loop cannot run forever by accident, while a `while` loop can. If both would work, I pick `for` because it is shorter and safer.

**Q4. What does `range(2, 10, 3)` produce?**

It produces 2, 5 and 8. The first number is where it starts, the second is where it stops, and the stop value is never included. The third number is the step. With one argument, `range(5)` gives 0 to 4. Forgetting that the stop value is left out is the most common cause of off-by-one mistakes.

**Q5. What is the difference between `break` and `continue`?**

`break` ends the whole loop immediately, and the script carries on after it. `continue` abandons only the current pass and moves to the next one. A search loop uses `break` once the item is found, while a loop that cleans data might use `continue` to skip empty entries. In nested loops, both affect only the innermost loop.

**Q6. What does `else` do on a loop?**

The `else` block of a loop runs when the loop finishes without meeting a `break`. It is useful for a search: the loop looks for an item and breaks when it finds it, and the `else` reports that nothing was found. If the loop is left through `break`, the `else` is skipped. Because the behaviour surprises many readers, I would add a comment, or use a flag variable if the team prefers that style.

**Q7. What is an infinite loop and how do you avoid one?**

An infinite loop is one whose condition never becomes false, usually because nothing inside the block changes the variable that the condition tests. To avoid one, I check that the loop has a set-up, a test and a change that moves towards the stopping point. If I do start one by accident, I press `Ctrl+C` in the terminal to stop it. Some programs, such as servers, use an infinite loop on purpose, with a `break` or a shutdown signal to leave.

**Q8. What is an off-by-one error, and how do you find it?**

It is a loop that runs one time too many or too few, for example `range(1, 5)` when you wanted 1 to 5, or `<` where `<=` was needed. The result is wrong but there is no error message. I find it by tracing the first and the last pass by hand, or by adding a labelled `print` inside the loop. Testing with edge cases, such as an empty list or a single item, catches these early.

**Q9. How do you loop over two lists together, or over a list with positions?**

For positions I use `enumerate(items, start=1)`, which gives a number and an item on each pass. For two lists I use `zip(a, b)`, which pairs items up and stops at the shorter list. If a different length would be a bug, `zip(a, b, strict=True)` raises a `ValueError`. These are clearer than looping over `range(len(items))` and indexing by hand.

**Q10. How would you tidy a deeply nested set of `if` statements?**

I turn the problem cases into guard clauses at the top, as a flat chain of `if` and `elif` tests, or an early `return` inside a function (module 5). Then the main path sits at the end with no extra indentation. I also combine related tests with `and` and `or`, with brackets when they are mixed. If one value is compared against many fixed options, a `match` statement can read better than a long chain.

**Q11. Your loop prints the wrong total but raises no error. What do you do?**

First I predict the result by hand, using a trace table with one row per pass. Then I add a labelled `print` inside the loop that shows the variables in the condition and the running total. I look for the first pass where my prediction and the output differ. That points at the bug, which is often a wrong start value, a misplaced update line or an off-by-one limit. Once fixed, I remove the debug lines and test the edges again.
