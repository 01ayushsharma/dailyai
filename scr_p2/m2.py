import pandas as pd, io
csv = """sensor,site,temp,humidity,status
s1,north,21.5,40,ok
s2,north,,42,ok
s3,south,19.0,,fault
s4,south,,,
s5,east,22.1,38,ok
s6,east,20.4,41,ok
"""
df = pd.read_csv(io.StringIO(csv))
report = pd.DataFrame({
    "missing": df.isna().sum(),
    "percent": (df.isna().mean() * 100).round(1),
})
print(report)
print(df[df.isna().any(axis=1)])
print(df[df["temp"].notna()]["sensor"].tolist())
