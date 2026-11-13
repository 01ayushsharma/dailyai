import sys, re, io, contextlib, pandas as pd
bad=0
for f in sys.argv[1:]:
    t=open(f,encoding="utf8").read()
    blocks=re.findall(r"```(\w+)\n(.*?)```",t,re.S)
    ns={}
    for i,(lang,code) in enumerate(blocks):
        if lang=="python":
            buf=io.StringIO()
            try:
                with contextlib.redirect_stdout(buf): exec(code,ns)
            except Exception as e:
                print("ERR",f,i,type(e).__name__,e); bad+=1; continue
            nxt=blocks[i+1] if i+1<len(blocks) else None
            if nxt and nxt[0]=="text" and buf.getvalue().strip():
                if buf.getvalue().rstrip()!=nxt[1].rstrip():
                    bad+=1; print("MISMATCH",f,i); print(buf.getvalue()); print("--- doc"); print(nxt[1])
print("done bad=",bad)
