import pandas as pd
t = pd.DataFrame({"user": ["Ada", "Alan", "Grace"],
  "start": pd.to_datetime(["2025-01-01", "2025-01-10", "2025-02-01"]),
  "end": pd.to_datetime(["2025-01-31", "2025-03-11", "2025-02-15"])})
t["gap"] = t["end"] - t["start"]
print(t)
t["days"] = t["gap"].dt.days
print(t[["user", "days"]])
print(pd.Timedelta(days=2, hours=3))
print(t["start"] + pd.Timedelta(days=30))
print(t["start"] + pd.DateOffset(months=1))
print(pd.Timestamp("2025-01-31") + pd.DateOffset(months=1))
print(t["gap"].mean())
print(t["gap"].dt.total_seconds().tolist())
try:
    print(t["start"] + 7)
except Exception as e: print(type(e).__name__, e)
print(t["end"] - pd.Timestamp("2025-02-01"))
print((t["gap"] > pd.Timedelta(days=30)).tolist())
