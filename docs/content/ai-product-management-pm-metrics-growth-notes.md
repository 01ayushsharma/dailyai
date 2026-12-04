# AI Product Management: module 10 (`pm-metrics-growth`) writer notes

Writer notes for "Measuring Value and Growth". Written unit by unit, committed after each. No separate reviewer
(owner ruling); the writer self-checks.

## 1. Server

- Render server: PORT 3983, HOST 127.0.0.1, DB_FILE `.tmp\w-pm-metrics2\t.db`, SHOW_DEV_OTP=true, ADMIN_EMAILS a
  local test address for this process only. PID: recorded below when started.

## 2. Decisions

- **The north star for categorisation is "transactions carrying a category the user did not change"**, per 100
  transactions seen. Table 1 does not split manual recategorisations into "changed a label" and "filled a blank",
  so the November baseline is given as a bound by division, 79.3% to 81.5% (19,259,000 / 24,300,000 and
  19,800,000 / 24,300,000), not as a point. See proposed canon row.
- **No tool prices are quoted** in "The measurement stack". The canon has no tool-price row and section 5.2 forbids
  invented real-world prices, so the lesson computes the billing drivers (tracked users, events) from Table 1 and
  tells the learner to read the vendor's published price list.
- **A/B test, treatment and control are not re-defined**; module 9 defines them and defers design to this module.
- **Sample size** uses the common rule of thumb n per group = 16 x p(1-p) / d^2 (about 80% power, 5% two-sided),
  stated as a rule of thumb, with p from Table 1 (32% 30-day retention).
- **New users per month**: Table 1 gives registered users only, so 23,000 a month (991,000 - 968,000 and
  1,014,000 - 991,000) is **net** growth in registrations, a floor on gross sign-ups. Every unit that uses it says so.
- Inherited open positions kept open: consent for training on corrections is scoped and conditional with two
  conditions unmet (module 4); Ask Pocketwise is "no road, this quarter" (module 5).

## 3. Case File

See section 5.

## 4. Word counts (prose only)

Filled in as units are written.

## 5. Case File verification

Filled in with the Case File.

## PROPOSED SHARED-FILE CHANGES

Filled in as units are written.
