import sys,re,io,contextlib
f=sys.argv[1]
t=open(f,encoding="utf8").read()
bl=re.findall(r"```(\w+)\n(.*?)```",t,re.S)
exp=[c for l,c in bl if l=="text"][0]
code=[c for l,c in bl if l=="python"][-1]
buf=io.StringIO()
with contextlib.redirect_stdout(buf): exec(code,{})
print("OK" if buf.getvalue().rstrip()==exp.rstrip() else "DIFF\n"+buf.getvalue())
