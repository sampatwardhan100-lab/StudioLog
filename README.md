# StudioLog — sessions, hours & invoices for audio engineers

Log sessions in plain words, track client hours and balances, and issue GST-ready invoices, quotations and credit notes. Works offline as an installable app (PWA) with Firebase sync. Each person's data is private to their own login.

- **Live app:** `https://<username>.github.io/StudioLog/`
- **Test version:** `https://<username>.github.io/StudioLog/beta/` — new changes land here first. It uses the same account and data as the live app, so test with care.

## Releasing a change
1. Put the new files in `beta/` and bump `VERSION` in `beta/sw.js`.
2. Try it on your phone at `/StudioLog/beta/`.
3. When it's good, copy `beta/` over the top-level files (keep the top-level `manifest.json`) and bump `VERSION` in `sw.js`.

The live app and the test version keep separate offline caches, so one never overwrites the other.

## Files
`index.html`, `sw.js`, `manifest.json`, `firestore.rules`, and the folders `icons/`, `brand/`, `fonts/`, `js/` — plus the same set inside `beta/`. Keep the folder names.
**Never upload** backups or import files (`*.json` exports) — they hold your clients and bank details.

## Firebase (one time)
1. Authentication → Sign-in method → enable **Email/Password**; Settings → Authorized domains → add `<username>.github.io`.
2. Firestore → Rules → paste `firestore.rules` → Publish (each user can only read and write their own `users/{uid}` data).
3. The web config is in `index.html` (`FIREBASE_CONFIG`). Publishing your own copy? Replace it with your project's config.

## What's inside
- **Quick bar**: `Asha 8 hours at Rs 800 on 25th Nov` · a price next to hours is per hour unless you say *flat / total / project fee* · `discount Rs 500` · `Add ₹900 cab reimbursement to Asha` · time ranges like `Soundcheck 9am to 1pm` · `note:` for entries to finish later.
- **Board**: totals for this month, last month, 6 months, this FY or custom dates, by client or by project; packages to keep old or side work apart; hide entries, clients or projects.
- **Invoices, quotations, credit notes** — fully editable, with GST (CGST+SGST or IGST), SAC, TDS, round-off, partial payments, reminders.
- **PDF engine**: StudioLog writes the PDF itself with embedded fonts, so it looks the same everywhere. Every part of the design is editable.
- **Reports**: billed vs received, by client, ageing, GST summary, hours by task, CA pack Excel.
- **Profiles** for separate kinds of work; **import** CSV/Excel/XML; JSON backup; light and dark themes.
- **Account**: email confirmation, password reset, full backup, delete account and all data.

## Before inviting others
- Consider Firebase **App Check** and a budget alert on the Blaze plan.
- Add a privacy policy & terms page (you store users' client data). As the Firebase project owner you can see stored data in the console — say so.
- Fonts are open-licensed — keep `fonts/LICENSES.txt`.
- GST/TDS logic follows common practice for service invoices in India; have a CA review it before you advertise compliance.
