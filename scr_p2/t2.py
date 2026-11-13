import pandas as pd

TODAY = pd.Timestamp("2025-01-15")
subs = pd.DataFrame({
    "customer": ["Acme", "Bolt", "Cobalt", "Delta", "Echo", "Fjord", "Gamma"],
    "plan": ["Pro", "Basic", "Pro", "Team", "Basic", "Team", "Pro"],
    "renews": ["20/01/2025", "05/02/2025", "14/01/2025", "31/12/2025", "15/02/2025", "unknown", "10/03/2025"],
})

subs["renews"] = pd.to_datetime(subs["renews"], format="%d/%m/%Y", errors="coerce")
subs["days_left"] = (subs["renews"] - TODAY).dt.days
subs["month"] = subs["renews"].dt.month_name()
subs["status"] = "ok"
subs.loc[subs["days_left"] <= 30, "status"] = "expiring"
subs.loc[subs["days_left"] < 0, "status"] = "lapsed"
subs.loc[subs["renews"].isna(), "status"] = "check date"

print(subs.sort_values("renews")[["customer", "renews", "month", "days_left", "status"]])
print()
print("Expiring within 30 days:", subs.loc[subs["status"] == "expiring", "customer"].tolist())
print(subs["status"].value_counts().to_string())

