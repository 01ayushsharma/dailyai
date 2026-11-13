import pandas as pd
df = pd.DataFrame({"salary": ["$85,000", " $92,500 "]})
df["salary"] = df["salary"].str.replace(r"[$,\s]", "", regex=True).astype("int64")
print(df.dtypes)
