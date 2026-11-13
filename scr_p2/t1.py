import pandas as pd

raw = pd.DataFrame({
    "name": ["  ada LOVELACE", "Alan  turing", "GRACE hopper ", "ada lovelace", "Linus Torvalds"],
    "email": ["ADA@Lab.AI ", "alan@lab.ai", " Grace@Navy.org", "ada@lab.ai", "linus@KERNEL.org"],
    "phone": ["(555) 123-4567", "555.987.6543", "555 222 3333", "555-123-4567", "5554441212"],
})

df = raw.copy()
df["name"] = df["name"].str.split().str.join(" ").str.title()
df[["first", "last"]] = df["name"].str.split(" ", n=1, expand=True)
df["email"] = df["email"].str.strip().str.lower()
digits = df["phone"].str.replace(r"\D", "", regex=True)
df["phone"] = digits.str[:3] + "-" + digits.str[3:6] + "-" + digits.str[6:]
before = len(df)
df = df.drop_duplicates(subset="email").reset_index(drop=True)
print(df[["first", "last", "email", "phone"]])
print("removed", before - len(df), "duplicate row(s)")
print(df["email"].str.split("@").str[1].value_counts().to_string())
