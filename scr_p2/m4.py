import pandas as pd, numpy as np
r = pd.DataFrame({
    "time": ["09:00", "09:05", "09:10", "09:15", "09:20", "09:25"],
    "temp": [20.0, np.nan, np.nan, 23.0, -999, 24.0],
    "site": ["north", None, "north", "south", None, "south"],
})
print(r["temp"].fillna(0).tolist())
r["temp"] = r["temp"].replace(-999, np.nan)
print(r["temp"].tolist())
print(r["temp"].fillna(r["temp"].mean()).tolist())
print(r["temp"].fillna(r["temp"].median()).tolist())
print(r.fillna({"temp": 0, "site": "unknown"}))
print(r["temp"].ffill().tolist())
print(r["temp"].bfill().tolist())
print(r["temp"].interpolate().tolist())
r.fillna(0)
print(r["temp"].isna().sum())
r["temp"] = r["temp"].interpolate()
print(r)
print(r["site"].fillna(r["site"].mode()[0]).tolist())
