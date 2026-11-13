## The challenge

A shop wants a price band for each grocery item.

```python
import pandas as pd

groceries = pd.DataFrame({
    "item": ["Bread", "Milk", "Cheese", "Steak", "Eggs", "Apples", "Salmon", "Rice"],
    "price": [1.20, 0.95, 3.00, 12.50, 2.40, 1.00, 8.75, 3.40],
})
```

**Goal:** add a `band` column: "cheap" for prices up to 1.00, "medium" above 1.00 up to 3.00, and "expensive" above 3.00. Then count the items in each band.

## Hints

- Bin edges must cover every price. The top bin needs an upper edge larger than any price; `float("inf")` works.
- Bins include their right edge by default, so 1.00 is cheap and 3.00 is medium.
- `value_counts()` on the new column gives the counts.

## Solution

```python
groceries["band"] = pd.cut(
    groceries["price"],
    bins=[0, 1, 3, float("inf")],
    labels=["cheap", "medium", "expensive"],
)
print(groceries)
print(groceries["band"].value_counts())
```

```text
     item  price       band
0   Bread   1.20     medium
1    Milk   0.95      cheap
2  Cheese   3.00     medium
3   Steak  12.50  expensive
4    Eggs   2.40     medium
5  Apples   1.00      cheap
6  Salmon   8.75  expensive
7    Rice   3.40  expensive
band
medium       3
expensive    3
cheap        2
Name: count, dtype: int64
```

Step by step:

1. The edges 0, 1, 3 and infinity create three bins: (0, 1], (1, 3] and (3, inf].
2. Milk (0.95) and Apples (1.00) fall in the first bin, because the right edge is included.
3. Cheese at exactly 3.00 lands in medium for the same reason.
4. Steak, Salmon and Rice exceed 3, so they are expensive.
5. `value_counts()` tallies the three labels.

## Why this works

cut compares each price with your edges and assigns the matching label, so the business rule lives in one visible list. If you had used `bins=[1, 3, 20]`, Milk and Apples would become NaN because they sit outside the first edge. Using qcut instead would ignore your thresholds and give roughly equal-sized bands, which is a different question.

## Key takeaways

- Use cut when the thresholds come from a business rule.
- Remember bins are right-closed: the upper edge belongs to the lower bin.
- Check for NaN after binning to catch uncovered values.
