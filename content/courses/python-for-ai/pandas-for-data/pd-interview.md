Data and AI roles almost always include a Pandas question, because most real work starts with cleaning and summarising a table. Interviewers look for clear thinking about rows, columns and missing data more than for memorised syntax. Say each answer aloud in under a minute, then use the practice mode to turn these questions into flashcards.

**Q1. What are a Series and a DataFrame, and how are they related?**

A Series is one labelled column: a sequence of values of one type with an index that labels each value. A DataFrame is a table of Series that share the same index, where each column has a name and may have its own type. Selecting one column from a DataFrame gives you a Series. I think of a Series as a dictionary-like column and a DataFrame as a dictionary of those columns. The shared index is what lets Pandas line up values by label when I combine columns.

**Q2. What is the difference between `loc` and `iloc`?**

`loc` selects by label, meaning the index values and column names, while `iloc` selects by integer position counted from 0. Their slices behave differently. A `loc` slice includes the end label, and an `iloc` slice excludes the end position, like a Python list. When the index is the default 0, 1, 2 the two look alike, which hides bugs after sorting or filtering. If I mean "the row for this order", I use `loc`, and I use `iloc` only when position is truly what I want.

**Q3. How do you filter rows on several conditions?**

I build boolean masks from comparisons and combine them with `&`, `|` and `~`, putting each condition in its own brackets. The Python words `and` and `or` fail on a column with an error about an ambiguous truth value. For membership I use `isin`, and for ranges `between`. When the condition is long, `query()` can read better, and `@variable` brings in Python values. To change values where a condition holds, I use `df.loc[mask, "column"] = value`, so I never modify a copy by accident.

**Q4. How do you find and handle missing values?**

First I measure them: `df.isna().sum()` for counts per column and `isna().mean()` for shares, and I also look for placeholders such as -1, 999 or empty strings, because Pandas does not see those as missing. Then I decide based on why the values are missing and how many there are. I might drop rows with `dropna(subset=...)`, fill with a median or a constant using `fillna`, or carry values forward with `ffill` for ordered data. I add a flag column when the fact that a value was missing matters.

**Q5. What does `groupby` do, and how would you get several statistics at once?**

`groupby` splits the rows by the values of one or more columns, applies a summary to each group and combines the results into one row per group. I follow it with `agg`, and my preferred form is named aggregation, such as `agg(total=("revenue", "sum"), orders=("revenue", "count"))`. That gives clearly labelled columns in one step. Grouping by a list of columns gives one row per combination, and `reset_index()` turns the group labels back into columns.

**Q6. Explain the join types in `merge`.**

An inner merge keeps only rows whose key is in both tables. A left merge keeps every row of the left table and fills NaN where the right table has no match, which is what I use when the left table is the main data and the right is a lookup. A right merge is the mirror image, and an outer merge keeps all rows from both. After any merge I compare the row counts, and I use `validate="many_to_one"` to catch duplicate keys and `indicator=True` to see which rows did not match.

**Q7. Why can a merge give more rows than the original table, and how do you prevent it?**

If the key is not unique in the right table, each left row matches every duplicate, and the rows multiply. It is a quiet bug because the result still looks like a normal table. I prevent it by checking `right["key"].is_unique` and by passing `validate="many_to_one"`, which raises an error if the assumption is wrong. The usual fix is to remove duplicates from the lookup table, or to fix the data that caused them.

**Q8. When should you avoid `apply`, and what do you use instead?**

`apply(axis=1)` runs a Python function once per row, so on large tables it is far slower than a vectorised operation. For arithmetic I write column expressions such as `df["qty"] * df["price"]`. For conditions I use `np.where` or `np.select`, and for lookups I use `map` with a dictionary or a merge. The `.str` and `.dt` accessors handle most text and date work. I keep `apply` for logic that truly has no vectorised form.

**Q9. How do you fix wrong column types?**

I check `dtypes` and `info()` first, since an `object` column that should hold numbers means some entry is not a number. For clean text I use `astype`. For messy text I use `pd.to_numeric(errors="coerce")` for numbers or `pd.to_datetime` with an explicit `format` for dates, then count the NaN values that appear to see what could not be read. If I need whole numbers with gaps I use the nullable `Int64` type. Repeated labels can become `category`, which saves memory and records the allowed values.

**Q10. How do you work with dates in Pandas?**

I convert text with `pd.to_datetime` and state the format, so day and month cannot be swapped by a guess, and I use `errors="coerce"` to expose bad entries as `NaT`. The `.dt` accessor then gives year, month, weekday name and hour for grouping. Subtracting two datetime columns gives a timedelta, and `dt.total_seconds()` or `dt.days` makes it a number. For regular summaries I set the date as the index and use `resample`, such as `"D"` for days or `"W"` for weeks. In Pandas 2.2 the month-end code is `"ME"`, not `"M"`.

**Q11. What is the difference between `value_counts`, `groupby().size()` and `pivot_table`?**

`value_counts` counts the distinct values in one column and sorts them by frequency. `groupby(...).size()` also counts rows per group, but it generalises to several keys and to other summaries through `agg`. A `pivot_table` is a group-by reshaped into a grid, with one key as rows and another as column headings, which is easier for people to read. I pick `value_counts` for a quick look, `groupby` when the result feeds more code, and `pivot_table` or `crosstab` when the result is for a reader.

**Q12. How do you make an analysis reproducible and trustworthy?**

I keep the whole cleaning process in a script, so that running it from the raw file gives the same result every time, and I never edit the raw data by hand. I pin library versions, such as `pandas==2.2.*`, because behaviour changes between releases (for example, the `fillna(method=...)` form and the `"M"` resample code are deprecated). I avoid chained assignment and `inplace`, which can behave differently in future versions. I print row counts and missing counts before and after each step as simple checks.
