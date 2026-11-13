import pandas as pd
logs = pd.DataFrame({"model": ["a", "b", "c"], "ts": pd.to_datetime(["2025-03-09 14:47:35", "2025-03-09 23:59:10", "2025-03-10 00:12:45"])})
view = pd.DataFrame({
    "ts": logs["ts"],
    "floor_h": logs["ts"].dt.floor("h"),
    "round_h": logs["ts"].dt.round("h"),
})
print(view)
print(logs["ts"].dt.normalize().value_counts().sort_index())
