# Xgo PDF Helper Offline v1000.0

Offline PDF organiser: list PDF files by metadata only, keep annotation notes and a reading checklist per document, plan clean rename suggestions, and build an ordered merge / split **plan** to export. Original code, inspired by the idea of offline PDF tools — no code copied from any other app.

Subscription A$20/month. By Joel Garland / Xgo.

## How to use — step by step

1. Open `index.html` (preview link first — nothing goes live until moelzy approves).
2. In **Documents**, pick PDF files. Only the name, size, type and last-modified date your browser reports are kept — file contents are never read or uploaded. Or add an entry by hand, or load the sample docs.
3. Add annotation notes per document and tick the reading checklist: Opened, Skimmed, Key pages noted, Filed / rename planned. Watch the checklist progress on Home.
4. Search your list by name, note, group or suggested name.
5. In **Plan**, reorder documents with ↑ Up / ↓ Down, set a merge group (A, B, …) and type your own page-range notes (for example `1-3, 5`).
6. In **Rename**, check the suggested clean names (lower-case, hyphen-joined, tidy `.pdf`) and export or copy the rename list. Rename the actual files yourself in your file manager.
7. In **Learn**, read the simple picture guide to what is inside a PDF: pages, fonts, images, metadata and the cross-reference table.
8. In **Data**, export notes / plan as `.txt`, export a full `.json` backup, or import a backup you exported before.

## Honest limits

- **This app does not edit, render, merge or split actual PDFs yet.** No real PDF editing/rendering library is bundled. The merge / split output is an ordered plan you export — not a merged PDF.
- 100% local / offline. Files are never uploaded and their contents are never read; only browser-reported metadata (name, size, type, lastModified) is stored.
- It does not guess or fake page counts. Page ranges in the plan are your own typed notes.
- Rename suggestions do not rename files on your device.
- No cloud, no account, no tracking in this page. Data stays in localStorage on this device/browser; clearing browser data can delete it, so export a backup.
- Single-file app, phone-first, left scrolling spacey 3D nebula icon rail, dark terminal style, smaller clearer font (15.5px, 15px on phone).
- Preview before going live: moelzy checks the local `index.html` preview first; nothing is published to GitHub or a payment checkout until he approves.

## Price

Subscription A$20/month. By Joel Garland / Xgo.

## Permission to code

Ask first: open an issue, pull request only, at least one approval from moelzy, moelzy merges himself. All Rights Reserved.

## Tests

Run `node test.js` — structural checks plus pure-logic checks (clean filename, format size, reorder, checklist %) extracted from between the `/*LOGIC-START*/` and `/*LOGIC-END*/` markers.

## Style + picture guide

- Big transparent 3D realistic icon (`icon.webp`, 256×256, AI-generated illustration) behind the title writing, embedded as base64 for the favicon and watermark; spacey 3D nebula icon rail buttons.
- Labelled SVG picture diagram in Guide: “How it works — picture guide” — Pick files → Add notes → Order plan → Export plan, with an honest caption.
- A second labelled SVG diagram in Learn explains PDF structure (pages / fonts / images / metadata) in simple terms.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo PDF Helper Offline uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Demo / starter limits apply — see package page.
