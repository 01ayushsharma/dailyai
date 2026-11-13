import pandas as pd
s = pd.Series(["Price: $85.00", "Price: $9.50", "  Sale (new)"])
print(s.str.replace("$", "", regex=False))
p = pd.Series(["(555) 123-4567", "555.987.6543"])
print(p.str.replace(r"\D", "", regex=True))
x = pd.Series(["__id_7__", "xx-name--"])
print(x.str.strip("_").tolist())
print(pd.Series(["a.b.c"]).str.replace(".", "-", regex=True).tolist())
