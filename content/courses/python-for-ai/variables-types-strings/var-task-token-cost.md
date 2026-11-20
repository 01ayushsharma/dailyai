## Goal

Measure a piece of text, estimate how many tokens it contains and print a neat cost table for three price levels. You will use variables, strings, `len()`, `split()`, integer division and f-string formatting, all from this module.

## Scenario

The owner of Chai Corner wants to try an AI model that rewrites the monthly newsletter in different languages. Before agreeing, she asks one question: "How much will it cost per newsletter?"

AI models do not read text letter by letter. They read **tokens**, small chunks of text that can be a whole short word or a piece of a longer one. Providers charge by the thousand tokens. As a rough rule of thumb for English, one token is about four characters. That is only an estimate, but it is good enough for planning.

The prices below are **imaginary**, made up for this exercise. They are not the prices of any real service.

## Starter code

Create `token_cost.py` in your `python-for-ai` folder and paste this in. The four comments mark where your code goes:

```python
# token_cost.py - estimate the cost of sending a text to a language model
newsletter = """Welcome to the Chai Corner newsletter. This month we are
launching a new Darjeeling blend that is light, floral and best
drunk without milk.

Our delivery team now covers three more neighbourhoods. Orders
placed before noon arrive the same afternoon, still hot.

Thank you for reading, and see you at the counter."""

# imaginary prices in rupees per 1000 tokens
price_small = 0.10
price_medium = 0.50
price_large = 2.00

# step 1: count the characters
# step 2: count the words
# step 3: estimate the tokens
# step 4: print the cost table
```

## Steps

1. **Count the characters.** Store `len(newsletter)` in a variable called `characters`. Line breaks and spaces count as characters.
2. **Count the words.** Use `newsletter.split()` to cut the text into words, and store `len(...)` of that in `words`.
3. **Estimate the tokens.** Divide `characters` by 4 using floor division (`//`) so you get a whole number. Store it in `tokens`.
4. **Print the summary.** Use f-strings to print `Characters`, `Words` and `Estimated tokens`. Show the characters with a thousands separator.
5. **Print a blank line,** then the table header. Left-align the model name in 8 spaces and right-align the other two columns in 10.
6. **Print a line of 28 dashes** using repetition.
7. **Print one row per model.** The cost is `tokens / 1000 * price`. Show the price with 2 decimals and the cost with 4.

## Expected output

```text
Characters: 313
Words: 52
Estimated tokens: 78

Model     Per 1000      Cost
----------------------------
Small         0.10    0.0078
Medium        0.50    0.0390
Large         2.00    0.1560
```

## Self-check

- [ ] Your character count is 313 and your word count is 52. If not, check that you pasted the text exactly.
- [ ] `tokens` is a whole number, not `78.25`, because you used `//`.
- [ ] The table columns line up, and the dashes are exactly as wide as the header.
- [ ] Each price shows two decimals and each cost shows four, because of the format specifiers.
- [ ] The three prices are stored in variables, not typed into the `print` lines.
- [ ] The output changes if you edit the text, with no other change to your code.

## Stretch goal

The owner sends this newsletter to an AI model 5,000 times a month, once for each reader. Add two lines at the end of your script. Store the monthly token total in a variable and print the monthly cost for the Large model. Use a thousands separator for the tokens and two decimals for the cost.

Expected result:

```text
Monthly tokens: 390,000
Large model per month: 780.00 rupees
```
