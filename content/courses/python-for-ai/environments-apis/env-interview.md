These questions come up in screening calls and early technical rounds for junior AI, data and Python roles, and the later ones show up in conversations about tooling, security and reliability. Each model answer is short enough to say out loud in under a minute. Read the question, answer it yourself first, then compare. They also appear as practice flashcards.

**Q1. What is a virtual environment, and why do you use one?**

A virtual environment is a private folder that holds its own installed packages and a launcher for Python. I use one per project so that the projects cannot disturb each other. Without it, all projects share one site-packages folder, which can hold only one version of each package. Then an upgrade for one project can silently break another. Environments also make a project easier to reproduce, because the package list belongs to the project and not to the whole computer.

**Q2. How do you create and activate a virtual environment?**

I run `python -m venv .venv` in the project folder, which creates the environment once. To use it I activate it in each new terminal: `.venv\Scripts\Activate.ps1` in PowerShell on Windows, or `source .venv/bin/activate` on macOS and Linux. The prompt then shows `(.venv)`. From that point `python` and `python -m pip` use the environment. In VS Code I also select the `.venv` interpreter, so that scripts and notebooks use the same one.

**Q3. Why write `python -m pip install` instead of `pip install`?**

`python -m pip` runs pip as a module of the exact interpreter named `python`, so the package is installed into that interpreter's environment. A bare `pip` command is a separate launcher that may belong to a different Python, which causes the classic case of a package that installs fine but cannot be imported. With the module form, I know which Python I am talking to. It is one extra word for a lot fewer confusing mistakes.

**Q4. What is a requirements file, and how do you reproduce an environment from it?**

A requirements file is a text file that lists the packages a project needs, usually one per line with a version rule such as `pandas==2.2.*`. To reproduce the environment I create a fresh one, activate it and run `python -m pip install -r requirements.txt`. I keep the file in version control next to the code. A hand-written file stays readable, while `pip freeze` produces a complete list with exact versions for a perfect snapshot. The second is thorough, but it also includes packages I did not choose.

**Q5. What is the difference between pinning a version and leaving it unpinned?**

Pinning, as in `requests==2.32.*`, tells pip which versions are acceptable, so a fresh install months later behaves like today's. Unpinned means "whatever is newest", which can bring a new major version with changed behaviour and break working code. I pin the major and minor version for ordinary projects and use exact pins from `pip freeze` when I need an exact repeat. I upgrade on purpose, one change at a time, and run the project afterwards.

**Q6. How do you keep an API key out of your code?**

I read it from an environment variable with `os.environ`, so the code contains only the variable name. For local work I put the variable in a `.env` file, load it with python-dotenv, and add `.env` to `.gitignore` so that it is never committed. I share a `.env.example` with empty values so that others know what to set. I also never print the key in logs; at most I print whether it exists. If a key ever reaches a shared place, I revoke it and issue a new one, since deleting the file does not remove it from history.

**Q7. What happens when you call a missing environment variable with `os.environ["NAME"]`, and what do you do about it?**

It raises a `KeyError`, because `os.environ` behaves like a dictionary. For a required setting, I check early and stop with a clear message that names the variable and says where to set it. For an optional setting, I use `os.environ.get("NAME", default)`. I also remember that every value is text, so numbers like a retry count need `int(...)`.

**Q8. Explain what an HTTP request and response contain.**

A request has a method, a URL (with an optional query string), headers and sometimes a body. The method says what to do: GET reads and POST sends data. A response has a status code, headers and a body. The status code tells me whether it worked, and the `Content-Type` header tells me how to read the body, usually JSON. HTTP is stateless, so each request must carry everything the server needs, including the credentials.

**Q9. What do the status codes 200, 401, 403, 404, 429 and 500 mean, and which of them would you retry?**

200 means success. 401 means the server does not know who I am, so I check the key; 403 means it knows me but I lack permission. 404 means the path or item does not exist. 429 means I am sending too fast, and 500 is a fault on the server's side. I retry 429 and 5xx errors, plus timeouts and connection errors, because those are temporary. I do not retry 401, 403 or 404, since repeating a wrong request gets the same answer.

**Q10. How would you make an API script reliable?**

I give every call a timeout so that a silent server cannot freeze the script. After each response I call `raise_for_status()` so that a 4xx or 5xx reply cannot pass as data. I catch the `requests` exceptions in one function and turn them into clear messages. For temporary failures I retry a limited number of times with growing waits, and I obey a `Retry-After` header if it is present. Finally I cache results to a file where it makes sense, which reduces the number of calls and keeps me inside rate limits.

**Q11. A teammate cannot run your project on their machine. How do you debug the environment?**

I ask for the output of `python --version`, `python -m pip list` and `python -c "import sys; print(sys.executable)"`, run inside the project. These show whether they use the project's environment or the main Python, and which versions are installed. Then I compare their list with `requirements.txt`. Most of the time they have not activated the environment or have skipped the install step, which a fresh environment and `pip install -r requirements.txt` fixes. If versions still differ, I pin more tightly.

**Q12. When would you commit a lock file of exact versions, and when is a short requirements file enough?**

For a quick personal analysis, a short file with ranges such as `==2.2.*` is enough, and it stays readable. When a result must be repeated exactly, for a report or a deployment, I also store an exact list from `pip freeze` and install from it. The cost is that the lock file includes every dependency and needs refreshing when I upgrade on purpose. I would say the choice depends on how expensive a surprise change is for the project.
