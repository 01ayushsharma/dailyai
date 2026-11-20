## Why this matters

You change a working script, it stops working, and you cannot remember what the old version looked like. Copies called `report_final`, `report_final2` and `report_really_final` do not solve that. **Version control** records the history of your project as a series of saved snapshots, so you can see what changed, when, and go back. This optional lesson gives you the small set of **Git** commands (Git is the most widely used version control tool) that covers daily work on a personal project. It also repeats the rule from the last lesson: some files must never be saved into history.

## The idea

A **repository** (or repo) is a project folder that Git is watching, with its history stored in a hidden `.git` folder inside it. A **commit** is one saved snapshot of the files, with a short message that says why you made it. Git does not snapshot everything automatically. You choose what goes into the next commit in two steps:

1. **Stage** the changed files with `git add`. Staging means "include this in the next snapshot".
2. **Commit** the staged files with `git commit -m "message"`.

The commands to know:

| Command | What it does |
|---|---|
| `git init` | Starts a repository in the current folder |
| `git status` | Shows what is changed, staged or not tracked |
| `git add file.py` | Stages one file (`git add .` stages everything not ignored) |
| `git commit -m "message"` | Saves the staged files as a commit |
| `git diff` | Shows line by line what changed since the last commit |
| `git log --oneline` | Lists commits, newest first |

Install Git from the official Git website if the command is missing. Before the first commit, tell Git who you are, once per computer:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### What to commit and what never to

Commit your **source**: scripts, small sample data, `requirements.txt`, a `README.md` and `.gitignore`. Never commit:

- Secrets: `.env`, key files.
- The environment: `.venv/`, which can be rebuilt.
- Generated clutter: `__pycache__/`, notebooks' temporary files, big data files and output charts you can recreate.

Write these into `.gitignore` before your first commit. Git then pretends those files do not exist.

## Example

A complete first session in a new project folder. Commands are the same in PowerShell, Command Prompt and macOS or Linux terminals.

```bash
git init
```

Create `tea.py` containing `print("tea")` and a `.gitignore` file with three lines: `.env`, `.venv/` and `__pycache__/`. A `.env` file with a dummy line also exists. Check the state:

```bash
git status
```

```text
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore
	tea.py

nothing added to commit but untracked files present (use "git add" to track)
```

Your branch may be called `main` instead of `master`; the name depends on your Git settings. Notice that `.env` is not listed, because `.gitignore` hides it. Now stage both files and commit:

```bash
git add tea.py .gitignore
git commit -m "First version of the tea script"
```

```text
[master (root-commit) f5aa348] First version of the tea script
 2 files changed, 4 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 tea.py
```

The code in square brackets, `f5aa348`, is a shortened commit identifier; yours will differ. Change the script to `print("tea", 2)` and look at the difference:

```bash
git diff
```

```text
diff --git a/tea.py b/tea.py
index 55125f2..54e81b0 100644
--- a/tea.py
+++ b/tea.py
@@ -1 +1 @@
-print("tea")
+print("tea", 2)
```

A line starting with `-` was removed and a line starting with `+` was added. Commit the change and list the history:

```bash
git add tea.py
git commit -m "Print the number of cups"
git log --oneline
```

```text
46f4768 Print the number of cups
f5aa348 First version of the tea script
```

Notice:

1. `git status` is the command to run whenever you are unsure. It tells you what to do next.
2. Each commit message states the reason in a short sentence, so the log reads like a diary.
3. Nothing here needed the internet. Git works locally. Sharing a repository online (for example on GitHub) is a separate step that this course does not need.

### Getting an old version back

If you break a file and have not committed yet, `git restore tea.py` puts back the last committed version of that file. Use it carefully, because it throws away the changes you have not committed.

## Common mistakes

- **Committing a secret.** Check `git status` before every commit. If a key was committed, revoke it (previous lesson); removing the file later does not remove it from history.
- **`Author identity unknown` when committing.** Git does not know your name. Run the two `git config --global` commands above.
- **Writing `.gitignore` after the files are already committed.** Ignoring has no effect on files Git already tracks. Remove them from tracking first with `git rm --cached filename`.
- **Vague messages such as "changes".** Write what and why, for example "Skip rows with no price".
- **Running Git commands outside the repository.** The error `fatal: not a git repository` means you are in the wrong folder or forgot `git init`.

## Try it

Make a new folder, run `git init`, add a script, a `.gitignore` that lists `.env` and `.venv/`, and a `.env` file. Run `git status`, commit the script and `.gitignore`, change the script, check `git diff`, commit again and show `git log --oneline`.

Expected result: `git status` before the first commit lists the script and `.gitignore` but not `.env`. The final log shows two lines, newest first, each with a different short identifier and your messages.

## Recap

- A commit is a saved snapshot of your project with a message; staging chooses what goes into it.
- The daily loop is `git status`, `git add`, `git commit -m` and `git log --oneline`.
- `git diff` shows exactly which lines changed since the last commit.
- Commit source files, requirements and a `.gitignore`; never commit `.env`, `.venv/` or other secrets and clutter.
- Git works on your own computer; no online service is needed.
