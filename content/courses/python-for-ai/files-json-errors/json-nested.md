## Why this matters

Real JSON is rarely flat. An order from a delivery app holds a customer, who has an address, and a list of items, each with a name and a price. Some orders have a tip, some have no phone number, and a few have the phone number set to `null`. Code that assumes every key is present works on your test data and crashes on the first real record. This lesson shows how to walk through nested JSON, how to deal with keys that may be missing, and how to print a large structure so you can see its shape. It assumes you can already use `json.loads` and have read the nested dictionaries lesson in module 4.

## The idea

After `json.loads`, nested JSON is nested Python: dictionaries inside lists inside dictionaries. You reach a value by chaining keys and indexes, one step at a time. Use this data in the examples. It is shown as a string inside the script so the example runs anywhere.

```python
# cafe_data.py - nested data used in this lesson
import json

TEXT = """
{
  "cafe": "Chai Corner",
  "orders": [
    {
      "id": 1,
      "customer": {"name": "Asha", "phone": null},
      "items": [
        {"name": "masala chai", "qty": 2, "price": 20},
        {"name": "samosa", "qty": 1, "price": 15}
      ],
      "tip": 5
    },
    {
      "id": 2,
      "customer": {"name": "Ravi"},
      "items": [{"name": "filter coffee", "qty": 1, "price": 30}]
    }
  ]
}
"""

data = json.loads(TEXT)
```

Save this as `cafe_data.py`. It prints nothing; the other examples start with `from cafe_data import data` to reuse the parsed data. A quick first look:

```python
# first_look.py - the top level of the data
from cafe_data import data

print(data["cafe"])
print(len(data["orders"]))
```

```text
Chai Corner
2
```

### Following a path

Read a chain from left to right. `data["orders"]` is a list, `[0]` is its first order, `["customer"]` is a dictionary, and `["name"]` is a string.

```python
# follow_path.py - chaining keys and indexes
from cafe_data import data

first = data["orders"][0]
print(first["customer"]["name"])
print(first["items"][1]["name"])
print(data["orders"][-1]["id"])
```

```text
Asha
samosa
2
```

Reading the chain in small steps, as in `first = ...`, is easier to debug than one long line.

### Keys that may be missing

Order 2 has no `tip` and no `phone`, and order 1 has `phone` set to `null`. Two different situations need two different checks.

- **Missing key:** `order["tip"]` raises a `KeyError`. Use `order.get("tip", 0)` to get a default instead.
- **Key present but `null`:** the value is `None`. `.get` returns `None` here too, because the key exists. Test with `is None`.

```python
# optional_keys.py - safe access to optional values
from cafe_data import data

for order in data["orders"]:
    tip = order.get("tip", 0)
    customer = order["customer"]
    phone = customer.get("phone")
    if phone is None:
        phone = "no phone on file"
    print(order["id"], tip, phone)
```

```text
1 5 no phone on file
2 0 no phone on file
```

Both customers end up with the same message, but for different reasons: order 1 has `null` and order 2 has no key. Often you do not care which, and one `is None` test covers both.

For nested optional parts, chain `.get` with an empty dictionary as the default: `order.get("delivery", {}).get("address")` returns `None` without an error even when `delivery` is absent.

## Example

Work out each order's bill, adding the optional tip, then print the first order in readable form.

```python
# order_totals.py - walk nested records and total them
import json
from cafe_data import data

for order in data["orders"]:
    subtotal = 0
    for item in order["items"]:
        subtotal += item["qty"] * item["price"]
    total = subtotal + order.get("tip", 0)
    print(f"Order {order['id']} for {order['customer']['name']}: {total} rupees")

print(json.dumps(data["orders"][0]["customer"], indent=2))
```

```text
Order 1 for Asha: 60 rupees
Order 2 for Ravi: 30 rupees
{
  "name": "Asha",
  "phone": null
}
```

The outer loop visits each order and the inner loop visits that order's items. `json.dumps(..., indent=2)` is also the quickest way to look at an unfamiliar structure. Print a piece of the data this way before you write code to dig into it.

## Common mistakes

- **`KeyError: 'tip'`.** The key is missing in that record. Use `.get("tip", 0)`, or check with `"tip" in order`.
- **`TypeError: 'NoneType' object is not subscriptable`.** A value was `null`, now `None`, and you tried `value["x"]` on it. Test for `None` first, or give `.get` an empty dictionary as the default for nested objects.
- **`TypeError: list indices must be integers or slices, not str`.** You used a key where a list needs a number, as in `data["orders"]["id"]`. Print the value at that step to see whether it is a list or a dictionary.
- **`IndexError: list index out of range`.** The list is shorter than you assumed, for example an order with an empty `items` list. Check `len(...)` first.
- **Writing one long chain such as `data["a"][0]["b"]["c"]` and not knowing which step failed.** Split it into several named variables.

## Try it

Using the same `cafe_data.py`, write `names.py` that prints the name of every item ordered across all orders, one per line, in the order they appear.

Expected result:

```text
masala chai
samosa
filter coffee
```

## Recap

- Parsed JSON is nested dictionaries and lists, and you reach a value by chaining keys and indexes.
- Read a long chain one step at a time and store the middle steps in variables.
- `.get(key, default)` handles a missing key, and `is None` handles a key whose value is `null`.
- Chain `.get(key, {})` to go through optional nested objects safely.
- `json.dumps(data, indent=2)` prints a structure in a readable shape, which helps you plan your code.
