import pandas as pd
df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus", "Edsger"],
    "salary": ["$85,000", " $92,500 ", "$110,000", "$78,250", "$99,000"],
})
print(df["salary"].dtype)
step = df["salary"].str.replace("$", "", regex=False).str.replace(",", "", regex=False).str.strip()
print(step.tolist())
df["salary"] = step.astype(int)
print(df.dtypes)
print(df["salary"].mean())
print(df)
try:
    pd.Series(["$85,000"]).astype(int)
except Exception as e: print(type(e).__name__, e)
print(pd.to_numeric(pd.Series(["85000", "n/a"]), errors="coerce").tolist())
print(pd.Series(["$85,000", " $92,500 "]).str.replace(r"[$,\s]", "", regex=True).astype(int).tolist())
