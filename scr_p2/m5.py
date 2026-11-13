import numpy as np
import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus", "Edsger", "Barbara"],
    "age": [34, np.nan, 41, 29, np.nan, 38],
    "salary": [85000, 92000, np.nan, 78000, 99000, np.nan],
    "department": ["AI", None, "Data", "AI", None, "Data"],
    "bonus": [5000, np.nan, 7000, np.nan, np.nan, 6000],
})
print(df.isna().sum().to_dict())
df["age"] = df["age"].fillna(df["age"].median())
df["salary"] = df["salary"].fillna(df["salary"].mean())
df["department"] = df["department"].fillna("Unassigned")
df["bonus"] = df["bonus"].fillna(0)
print(df)
print(df.isna().sum().sum())
