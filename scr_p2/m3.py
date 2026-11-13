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
print(df.dropna())
print(len(df.dropna()), len(df))
print(df.dropna(how="all", subset=["temp", "humidity"])["sensor"].tolist())
print(df.dropna(subset=["temp"])["sensor"].tolist())
print(df.dropna(thresh=4)["sensor"].tolist())
print(df.dropna(axis=1).columns.tolist())
print(df.dropna(axis=1, thresh=5).columns.tolist())
df.dropna()
print(len(df))
clean = df.dropna(subset=["temp", "humidity"]).reset_index(drop=True)
print(clean["sensor"].tolist(), clean.index.tolist())
