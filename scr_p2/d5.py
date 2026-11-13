import pandas as pd

TODAY = pd.Timestamp("2025-01-15")
emp = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus", "Edsger"],
    "birth": pd.to_datetime(["1990-03-12", "1985-01-15", "1992-11-30", "1988-07-04", "1979-01-16"]),
    "hired": pd.to_datetime(["2018-06-01", "2015-01-15", "2022-09-12", "2020-02-29", "2010-05-20"]),
})
age = ((TODAY - emp["birth"]).dt.days // 365.25).astype(int)
print(age.tolist())
emp["age"] = age
emp["tenure_years"] = ((TODAY - emp["hired"]).dt.days / 365.25).round(1)
print(emp[["name", "age", "tenure_years"]])
print((TODAY - emp["birth"]).dt.days.tolist())
