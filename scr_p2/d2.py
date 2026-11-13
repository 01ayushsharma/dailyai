import pandas as pd
subs = pd.DataFrame({
    "customer": ["Ada", "Alan", "Grace", "Linus"],
    "signup": pd.to_datetime(["2024-12-31", "2025-01-15", "2025-02-14", "2025-07-04"]),
})
subs["year"] = subs["signup"].dt.year
subs["month"] = subs["signup"].dt.month
subs["day"] = subs["signup"].dt.day
print(subs)
subs["weekday"] = subs["signup"].dt.dayofweek
subs["day_name"] = subs["signup"].dt.day_name()
subs["quarter"] = subs["signup"].dt.quarter
print(subs[["customer", "weekday", "day_name", "quarter"]])
print(subs["signup"].dt.month_name().tolist())
try:
    pd.Series(["2025-01-05"]).dt.year
except Exception as e: print(type(e).__name__, e)
print(subs[subs["signup"].dt.dayofweek >= 5]["customer"].tolist())
print(subs["signup"].dt.is_month_end.tolist())
print(subs["signup"].dt.month.value_counts().sort_index().to_dict())
