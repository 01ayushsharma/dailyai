# Admin guide

Day-to-day operations for DailyAI. Everything here is done in the browser at `#/admin` unless a command is shown.

## Getting in

- Add your email to `ADMIN_EMAILS` in `.env` (comma-separated) and restart the app. Sign in with that email; the **Admin** link appears in the account menu.
- The server warns at startup while a placeholder such as `admin@dailyai.local` is listed. Replace it with an address you own before anyone else can reach the site.
- Every change you make in the admin panel is recorded in the **Audit log** tab.

## Daily checklist

1. **Overview**: new messages and upcoming calls at the top; the last 30 days below.
2. **Messages**: reply or mark handled.
3. **Calls**: add meeting links for upcoming sessions (the customer is emailed when you set or change a link).
4. **Feedback**: skim new comments; hide anything abusive.

## Overview and analytics

| Figure | Meaning |
|---|---|
| Revenue, Paid orders | Sum and count of orders paid in the period (what customers actually paid, after coupons and credits). |
| Average order | Revenue divided by paid orders. |
| Refunds | Orders marked refunded in the period. |
| Revenue / Paid orders by day | Per IST day. Hover a bar for the exact value, or open "Show as a table". |
| Sign-up to purchase | Of the people who signed up in the period: how many started a checkout and how many paid. |
| Top items | Units sold and their list value (before coupons and bundle credits). |
| Coupon usage | Paid orders per code, the discount given and the revenue from those orders. |
| Where people came from | First-touch `utm_source` for sign-ups and for paid orders; "(direct)" means no campaign link. |

Share campaign links such as `https://your-domain/?utm_source=linkedin&utm_campaign=launch` to see them here.

## Orders

- Search by order number, email, phone, coupon or item; filter by status; page through results; **Export CSV** uses the current search (spreadsheet formulas are neutralised).
- **Mark refunded** revokes the access that order granted and cancels its confirmed bookings. It does **not** move money: refund the payment in the Razorpay dashboard yourself.
- Statuses: `created` (checkout started), `paid`, `failed` (customer can retry), `abandoned` (unpaid after 24 hours), `refunded`.

## Users and access

- **Manage access** on a user lets you grant a single item, a whole section or Pro (all access), or revoke access.
- Manual grants show as "manual"; order grants show the order number. Manual grants do not make someone a "verified buyer" for ratings.

## 1:1 calls, slots and blocked dates

- **Calls**: set the meeting link (the customer is emailed and sees it in My Learning), mark sessions done or no-show, and keep private notes the customer never sees.
- **Slots**: weekly availability per weekday in IST, `HH:MM` 24-hour, comma-separated. Customers can book up to 14 days ahead and at least 12 hours before the start.
- **Blocked dates** remove a whole day. If bookings already exist on that day you are told how many; contact those customers to reschedule.
- Reminders go out 24 hours and 1 hour before each session, unless the customer turned reminders off on their Profile page.

## Messages

Reply by email from the panel (the message is marked handled), or reply on WhatsApp and use **Mark handled**. **Re-open** puts a message back in the New list.

## Coupons

- Code (3-24 letters, digits, `-` or `_`), percent off (1-100), the label shown in the cart, an optional expiry date and an optional usage limit.
- Usage counts paid orders, so a refund frees a use. **Deactivate** keeps the history; **Delete** removes the code.
- A 100% coupon completes the order without the payment gateway.

## Feedback (verified-buyer ratings)

- Only people who bought an item (not manual grants) can rate it, once each; they can edit or delete their rating.
- Item pages show the average, count and comments only once 5 buyers have rated the item. Nothing is shown before that, and no numbers are ever invented.
- **Hide comment** removes the text from the item page; the star rating still counts. Hidden comments stay hidden if the customer edits them. **Show comment** reverses it.

## Audit log

Lists who granted or revoked access, marked refunds, saved or deleted coupons, changed weekly slots or blocked dates, updated bookings, moderated comments and handled messages, newest first. Filter by type at the top.

## Common support cases

| Situation | What to do |
|---|---|
| "I paid but I can't see the course" | Find the order. If it is `paid`, ask them to sign in with the same email/phone used at checkout (they can add the other one on their Profile page). If the gateway shows a payment but the order is `created` or `failed`, wait a minute for the webhook, then grant access manually and note the payment id. |
| Refund request | Refund the money in the payment gateway, then **Mark refunded** on the order. |
| Wants a different session time | Customers can cancel up to 12 hours before the start and rebook with the same credit. Inside 12 hours they cannot. If you agree to move it, mark the session no-show (this frees the slot) and give them a one-use 100% coupon to buy and book a new session. |
| Lost access to their email/phone | Verify identity, then use **Manage access** on their new account, or ask them to add the new contact on their Profile while still signed in. |
| Wants their data or account deleted | They can do both themselves on the Profile page (download JSON / delete account). Paid orders stay as anonymous records for tax purposes. |

## Health, logs and backups

- Health check: `GET /healthz` answers `{"ok":true}` while the database is reachable.
- Logs are one line per request plus warnings and errors. Login codes, tokens and keys are always masked.
- Backups: `npm run backup` writes a consistent copy to `BACKUP_DIR` (default `backups/`) and keeps the newest `BACKUP_KEEP`. Set `BACKUP_EVERY_HOURS` to let the app do it. To restore, stop the app, copy a backup over `DB_FILE` (delete the old `-wal`/`-shm` files) and start it again.

## Demo data for trying things out

Never on the real database. These commands only use `data/dailyai-dev.db` (or `DEV_DB_FILE`) and refuse `NODE_ENV=production`:

```bash
npm run seed:dev            # demo users, orders (one refunded, one unpaid), bookings, progress and practice
npm run start:dev-db        # run the app on the demo database
npm run reset:dev -- --yes  # delete the demo database
```

Sign in as `demo1@demo.test` to `demo8@demo.test` (codes are shown on screen in development), or with your admin email. Demo data never includes ratings or reviews.
