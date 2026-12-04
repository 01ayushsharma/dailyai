# pm-trust-risk: independent review notes

## 0. Server PID

- **PID 34808**, port 3989, `HOST=127.0.0.1 SHOW_DEV_OTP=true DB_FILE=.tmp\r-pm-trust-risk\t.db
  ADMIN_EMAILS=ptr-reviewer@local.test` (this process only). Started 2026-12-04 by the pm-trust-risk reviewer.
  Stop with `Stop-Process -Id 34808` alone. Started via `Start-Process`, so this is the node PID itself.

## 1. Blind quiz key (derived before reading `answer` or `explain`)

- My key from stems and options only: **2, 0, 3, 1, 2, 1, 3, 0**. File key: 2, 0, 3, 1, 2, 1, 3, 0. **8/8 agree.**
- Q2 arithmetic by division: 3/12 = 0.25 = 25%, consistent with the "25%" in option 2 and explain.
- Index spread 0x2, 1x2, 2x2, 3x2; longest run of one index is 1. Every explain names why each wrong option is wrong.
- Coverage by unit and Try-it reuse checked in section 3 after reading the lessons.
