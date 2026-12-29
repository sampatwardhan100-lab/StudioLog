# StudioLog — sessions, hours & invoices for audio engineers

### ▶ [Open the app](https://sampatwardhan100-lab.github.io/StudioLog/) · [Test version](https://sampatwardhan100-lab.github.io/StudioLog/beta/)

| | Version | Link |
|---|---|---|
| **Live app** | 2.26.1 | https://sampatwardhan100-lab.github.io/StudioLog/ |
| **Test version** | 2.26.1 | https://sampatwardhan100-lab.github.io/StudioLog/beta/ |

Log sessions in plain words, track client hours, bookings and balances, and issue GST-ready invoices, quotations and credit notes. Works offline as an installable app (PWA) with Firebase sync. Each person's data is private to their own login.

**Install it:** open the link in Safari (iPhone/iPad) → Share → *Add to Home Screen*. On Android or a Mac/PC in Chrome, use *Install app*. The test version shares the same account and data as the live app, so test with care.

**Desktop and Android apps:** everything is on the **[download page](https://sampatwardhan100-lab.github.io/StudioLog/download/)**. Mac and Windows files are also on the [Releases page](https://github.com/sampatwardhan100-lab/StudioLog/releases) (free, unsigned builds — Mac: right-click → Open the first time; Windows: More info → Run anyway). They open the live app in their own window with the same account and data. Android: the StudioLog APK (package `io.github.sampatwardhan100lab.studiolog`).

## What's inside
- **Quick bar** — type it like a message: `4 hours spent for Asha on Dhun EP` · `client: Asha, project: Dhun EP, 3 hours` · `Asha 8 hours at Rs 800 on 25th Nov`. A preview shows Hours, Client, Project, Rate and Total engineering fees before you save · `Soundcheck 9am to 1pm` · `Add ₹900 cab reimbursement to Asha` · `discount Rs 500` · `note:` for entries to finish later.
- **Rate card per profile** — each profile (you, your studio, any business) has its own services: name, invoice wording, the words you type for it (any language, e.g. `dub, dubbing, डबिंग`), rate per hour / song / session / day / minute or flat, and GST (none, +18% on top, or included). Ready-made templates for freelance engineers, recording studios, rehearsal spaces, dubbing/post, teachers and general freelancers.
- **Projects** — each project is billed *Hourly* (default), as a *Flat deal* or *Not billed*. Hours are always tracked; for a deal you see value at your rates vs the deal and your real hourly rate. Advance / part invoices, then *bill the deal* (optionally listing the hours) or *bill the hours instead*. Project rates per service. Type `flat deal Rs 25000 for Asha on Dhun EP` to set one up. More → Projects.
- **Logo & letterhead** — upload a logo and place it in the header or anywhere on the page (drag, resize, snap to corners/centre); or use your own letterhead (image or the first page of a PDF) behind the invoice, with space kept for its header and footer, on the first or every page. Invoice designer → Logo & letterhead.
- **Default profile** — choose which profile (e.g. Engineer or Studio) StudioLog opens in. Settings → Opens in.
- **Signature** — draw, type or upload your signature once; it's printed above “Authorised signatory” on every invoice, quotation and credit note.
- **Rates** — a default engineering fee in Settings; a rate you type once (`at Rs 1000`) is kept for that project (or that client) until you change it. Settings → *Saved rates* lists and edits them.
- **Bookings** — a future date (`tomorrow`, `next Friday`, `in 3 days`) saves a *Booked* entry. It doesn't count in totals until you confirm it happened.
- **Calendar reminders** — add bookings and invoice due dates to Google Calendar or Apple Calendar (.ics) in one tap.
- **Quotations** — `quote Asha 20h mixing at 900`, or make one from a booking or from selected Ledger entries.
- **Quick tab** — Google Home–style tiles: live totals, your own shortcuts, your most repeated entries (tap to log again), and one-tap create actions.
- **Board** — totals for this month, last month, 6 months, this FY or custom dates, by client or by project; upcoming bookings; follow-ups; packages to keep old or side work apart; hide entries, clients or projects. *Customise Board* lets you show, hide and reorder sections.
- **Invoices, quotations, credit notes** — fully editable, with GST (CGST+SGST or IGST), SAC, TDS, round-off, partial payments and reminders. Several invoice designs, or import your own invoice (Word, Excel or XML) as a template.
- **PDF engine** — StudioLog writes the PDF itself with embedded fonts, so it looks the same everywhere.
- **Files** — keep old invoice PDFs, receipts and contracts in one place (cloud backup when signed in), with a built-in PDF reader.
- **Search** — across entries, clients, invoices and files.
- **Reports** — billed vs received, by client, ageing, GST summary, hours by task, CA pack Excel.
- **Account** — email or Google sign-in, guest mode, demo mode, profiles for separate kinds of work, import from CSV/Excel/XML, full backup, delete account and all data. Light and dark themes; layouts for phone, iPad and Mac.
- **Links into the app** — `?log=Today TML 4h edit` fills the quick bar, `?new=quote` or `?new=invoice` starts one, `?search=rajan` searches. Works with the iPhone Shortcuts app for a one-tap Home Screen icon.

## What's new
- **2.26.1** — Gujarati, Bengali, Tamil, Telugu and Kannada now also cover sign-in, the entry form, the invoice and payment screens, Reports headings and most of Settings, plus counts like “7 entries” and “33 days overdue” (about two-thirds of what was still in English).
- **2.26.0** — **client timeline**: tap a client (Clients tab, or *Timeline* on Board cards) for one chat-style thread of everything with them — work on the left, money in on the right, invoices and credit notes in the middle, grouped by month — with Log · Received · Make invoice · Statement · Edit at the top. **Your clients** row on the Quick tab (tap to log, hold for their timeline). **Pull down to search** from the top of any screen. **Sound when money comes in** (a soft chime, plus a buzz on Android). **Open ready to type** option. **QR colours** for the UPI scan-to-pay code on invoices (navy, deep green, maroon, deep purple, with or without a frame — dark shades only so every UPI app scans it). New options are in Settings → Appearance and Business profile. Includes everything in 2.23–2.25.
- **2.25.0** — **money that always adds up**: one rule links entries, invoices and payments (an invoice fully paid → all its work Paid; part-paid → only the work you marked; credit notes settle the work too); paying more than an invoice owes keeps the extra as the client's advance; Reports now count money paid without an invoice. **Invoices for work that's already paid** (entry → *Invoice it (already paid)*, swipe *Invoice*, or select in the Ledger) — the PDF shows PAID and nothing is counted twice. **Mark unpaid** on entries and invoices (any advance used goes back), with Undo; entries show which invoice they're on and its balance. **Quick bar understands far more**: number words (“two and a half hours”, “an hour”, “half day”), “2:30 hours”, “10 till 6”, “from 11 to 3”, noon / midnight, “day before yesterday”, “3 days ago”, “on 24th”, “for 5000”, “Asha sent / got / transferred 5000”, “cab 450”, small typos (mixng, recordng), Hinglish (teen ghante, 3 tas), Hindi/Marathi number words (तीन, डेढ़, साढ़े तीन, अडीच, दीड), and digits and hour words in Gujarati, Bengali, Punjabi, Tamil, Telugu, Kannada and Malayalam. **Five more screen languages**: ગુજરાતી, বাংলা, தமிழ், తెలుగు, ಕನ್ನಡ (main screens and buttons). Includes everything in 2.23 and 2.24.
- **2.24.0** — **Hindi and Marathi screens** (Settings → Appearance → Language; per device; invoices, quotations and client messages stay in English); the quick bar understands Hindi/Marathi — Devanagari digits, आज / कल / काल / उद्या, सुबह 10 से शाम 6, सकाळी 11 ते संध्याकाळी 5, 3 घंटे / 3 तास, पैसे मिले / पैसे मिळाले, नकद / रोख — and a plain “10 to 6” is read as 10am–6pm. Includes everything in 2.23.
- **2.23.0** — **profile sharing** like Google Drive: share any profile by email as *Can view* or *Can edit*, invitations appear on the other person's Board, shared profiles open next to your own, changes show who made them, remove someone and their access stops at once; **client links** — a private page per client (what's due, unpaid invoices, work not invoiced, UPI pay button + QR) that updates by itself; **receipt photos** on reimbursements (saved in Files → Receipts); the **session timer syncs** across your devices when signed in. *Needs the new Firestore rules — see “Firebase” below.*
- **2.22.0** — clearer everywhere: one set of words (Unbilled · Invoiced · **Paid** · Booked · **To finish**; invoices *Unpaid* instead of *Issued*), a *What do these mean?* guide, “Not synced” instead of “Guest”, icons instead of S/R/F letters; Board shows the summary first with a clearer “vs Nov” change, compact client cards (Make invoice · Statement · Entries) and an optional **monthly goal** bar; Ledger filters in one *Filters* button; invoice screen with two main actions and the rest under *More actions*; Settings jump menu. New: **session timer** (Quick tab or type “start Asha” / “stop” — pauses count as break, stopping fills the entry), **client statements** (everything a client owes, ready for WhatsApp), and **UPI scan-to-pay QR** on unpaid invoices (add your UPI ID in Settings → Business profile).
- **2.21.0** — advances: money paid beyond what's due is kept on the client and used automatically on their next work (shown in previews, client list and client totals, with *Use on what's due* and *Refunded / clear*); part payments on work that isn't invoiced (the entry splits into a paid part and an unbilled rest), from the quick bar or the Mark paid sheet; swipe menus on invoices (Payment · Share · Remind · Delete, swipe right to record a payment) and clients (Log · Invoice · Received · Edit, swipe right to log); client/project totals sheets update live; learned typing patterns sync across your devices.
- **2.20.0** — swipe an entry left for Paid · Invoice · Edit · Delete, or right to mark it paid; tap any entry to open it, including from Board client cards and client/project totals; quick bar understands already-paid work (“New entry for Syntalk 10am to 6pm paid in cash” logs 8h as Settled · Cash) and payments (“Whitelight received ₹10,000 on 3 Dec by UPI”, “Whitelight for project Neon amount received”) — paid against the oldest invoices first, then unbilled work, with Undo; pattern suggestions under the quick bar that learn from how you type, plus a *What can I type?* guide; delete an entry with Undo.
- **2.19.0** — times work in any direction: fill hours + start and the end is suggested (or end → start), fill start + end and hours are worked out, with an optional break taken off (“10am–6pm with 1h break”); suggested values are shown in italics and stay editable; **Mark paid…** on entries and in the Ledger records the payment against its invoice (proportional share with GST, editable amount, Undo); invoice editor: **Sheet** view for line items (spreadsheet-style cells, Enter/Tab/arrow keys, Enter on the last row adds one), **Undo / Redo** for every edit (buttons or Ctrl/⌘+Z), long business and client names and addresses wrap instead of overlapping the logo or running off the page, divider lines with adjustable length, position and style (solid, dashed, dotted, double).
- **2.18.0** — Board tiles split into Unbilled · Invoiced (awaiting payment) · Received, adding up to the total; tap any tile (or Right now cards) to open the matching list; delete any invoice, quotation or credit note (entries return to Unbilled, with Undo; the last number is freed); warning before issuing a duplicate invoice; duplicate quick-log warning; delete a client together with its entries.
- **2.17.0** — choose the profile StudioLog opens in; one-tap default service; free-placed, resizable logo with snapping; letterhead from an image or PDF behind invoices; fixes stray “?” from hidden line breaks in imported addresses.
- **2.16.0** — projects with Hourly / Flat deal / Not billed; deal vs hours, effective hourly rate, planned hours; advance invoices; bill the deal with hours listed, or bill the hours instead; project rates per service; Projects list in More.
- **2.15.0** — rate card per profile with your own words, units and GST; quick bar picks the service and shows GST in the preview; per-song / per-day / flat services; invoices group lines by service and turn on GST automatically; project and client rates per service; Hindi/Marathi hours (घंटे, तास); signature pad (draw / type / upload) printed on PDFs.
- **2.14.0** — quick bar understands “4 hours spent for *client* on *project*” in any order, including new clients; clear preview card with the rate used; default engineering fee plus remembered project and client rates; changing an invoiced entry back to Unbilled (or deleting it) now takes it off the invoice and recalculates; tidier form boxes on iPhone; pop-ups no longer pile up over panels.
- **2.13.1** — check-pass fixes: bookings no longer counted in the Ledger "All" total; bookings show "Booked for"; a plain number in a quote is the price (`quote Asha 25000 album mix`); clearer shortcut descriptions; Files screen wording.
- **2.13.0** — Quick tab with tiles; opens straight to Quick from the app-icon shortcut.
- **2.12.0** — Board shortcuts and *Customise Board*; bookings (future entries) with start/end times; Google/Apple Calendar reminders; quotations from the quick bar, bookings and the Ledger; links into the app and app-icon shortcuts.
- **2.11.0** — search everywhere.
- Earlier — files vault with PDF reader, invoice templates and importing your own invoice, guest and demo modes, Google sign-in, larger-screen layouts, retainers and follow-ups, packages, period totals.

## Releasing a change
1. Put the new files in `beta/` and bump `VERSION` in `beta/sw.js`.
2. Try it on your phone at `/StudioLog/beta/`.
3. When it's good, copy `beta/` over the top-level files (keep the top-level `manifest.json`) and bump `VERSION` in `sw.js`.
4. Update the version table and *What's new* above, and the repo's About description.

The live app and the test version keep separate offline caches, so one never overwrites the other.

## Files
`index.html`, `portal.html` (client links), `sw.js`, `manifest.json`, `firestore.rules`, and the folders `icons/`, `brand/`, `fonts/`, `js/` — plus the same set inside `beta/`. Keep the folder names.
**Never upload** backups or import files (`*.json` exports) — they hold your clients and bank details.

## Firebase (one time)
1. Authentication → Sign-in method → enable **Email/Password** and **Google**; Settings → Authorized domains → add `sampatwardhan100-lab.github.io`.
2. Firestore → Rules → paste the whole of `firestore.rules` → Publish. Your own data stays private to you; the rules also allow **sharing** (only people you invite, by their verified email, with view or edit access) and **client links** (anyone with a link can read that one page, nothing else). Re-publish whenever `firestore.rules` changes — it last changed in 2.23.
3. The web config is in `index.html` (`FIREBASE_CONFIG`). Publishing your own copy? Replace it with your project's config.

## Before inviting others
- Consider Firebase **App Check** and a budget alert on the Blaze plan.
- Add a privacy policy & terms page (you store users' client data). As the Firebase project owner you can see stored data in the console — say so.
- Fonts are open-licensed — keep `fonts/LICENSES.txt`. The PDF reader (PDF.js) is Apache-2.0 — keep `js/vendor/pdfjs/LICENSE`.
- GST/TDS logic follows common practice for service invoices in India; have a CA review it before you advertise compliance.
