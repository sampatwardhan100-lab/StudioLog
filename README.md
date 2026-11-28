# StudioLog — studio session tracker & invoicing (v2.0)

Log sessions in plain English, track client balances, and issue pixel-exact GST invoices, quotations and credit notes. Works offline as an installable app (PWA) with Firebase sync.

## Files to upload (GitHub Pages)
`index.html`, `sw.js`, `manifest.json`, `firestore.rules`, and the folders `icons/`, `fonts/`, `js/`. Keep the folder names.
**Do not upload** `StudioLog-import-SP26-27-001-019.json` — it holds bank details.

After every update bump `VERSION` in `sw.js` so installed phones refresh.

## Firebase (one time)
1. Authentication → Sign-in method → enable **Email/Password**; Settings → Authorized domains → add `<username>.github.io`.
2. Firestore → Rules → paste `firestore.rules` → Publish (each user can only read/write their own `users/{uid}` data).
3. The web config is already in `index.html` (`FIREBASE_CONFIG`). Other people publishing their own copy: replace it with theirs.

## What's inside
- **Quick bar**: `Syntalk EP 198 Podcast for 8 hours at Rs 500 (Per Hour) on 25th Nov` · a price next to hours is per hour unless you say *flat / total / project fee* · `discount Rs 500` · `Add ₹900 food reimbursement to Ranjit Barot` · `TML 4h ep 15 edit`.
- **Invoices, quotations, credit notes** — fully editable: number, dates, due terms, client name/address/GSTIN/PAN/state, project details, any number of lines (hourly, flat, reimbursement, discount, SAC), notes & terms. Drafts, issue, edit after issuing, duplicate, cancel.
- **GST**: GSTIN check-digit validation, state from GSTIN, CGST+SGST (same state) or IGST (other state), SAC (default 999611 sound recording), reimbursements untaxed, round-off, TAX INVOICE title. **TDS** note (10% / 2% / custom) with net receivable.
- **Payments**: partial payments, UPI/Bank/Cash/Cheque, references, part-paid & overdue statuses, WhatsApp/email reminders, credit notes reduce balance. Fully-paid invoices settle their logged entries.
- **PDF engine**: StudioLog writes the PDF itself with embedded fonts, so it's identical on iPhone, iPad, Mac and Android. The preview is drawn from the same layout. Share / download / open-print.
- **Invoice design** (Settings): every block, size, font, colour, spacing, column, label, paper size, margins, date & money format, logo — tap a block on the preview to edit, drag to move. Presets: *Classic SP* (matches the original Google-Sheets invoice to within ~1pt) and *Modern*.
- **Reports**: FY billed vs received chart, by-client, ageing, monthly GST summary, hours by task, **CA pack** Excel (register, payments, TDS for 26AS).
- **Import** old CSV/Excel/XML, JSON backup/restore, Excel/Word/CSV exports, demo data, first-run setup for new users, delete-all-data.

## Load your past invoices (Sameer)
Settings → Backup & data → **Import JSON** → `StudioLog-import-SP26-27-001-019.json`. Then mark paid ones via **Record payment**.

## Before publishing for others
- Use your own Firebase project and these rules; consider enabling App Check.
- Add a privacy policy & terms page (you store users' client data).
- Fonts are open-licensed — keep `fonts/LICENSES.txt`.
- GST/TDS logic follows common practice for service invoices in India; have a CA review it before you advertise compliance.
