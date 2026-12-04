# MEPC — Mauritanian Energy Pioneers Club

Static bilingual (English / Arabic) landing page. HTML, CSS and vanilla JavaScript only.

```
index.html    page structure
styles.css    design
script.js     translations, language switch, membership form, archive links
assets/       logo (WebP, sRGB), favicon, touch icon and photos
```

## Preview locally

```bash
cd mepc-landing
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com: **Add New → Project**, import the repository.
3. Framework preset **Other**, no build command, no output directory. Click **Deploy**.
4. Analytics: in the project, open **Analytics** and click **Enable**. The tracking script is already in `script.js` and only loads on the live site.

Or from a terminal: `npm i -g vercel`, then `vercel --prod` inside this folder.

## Common edits

- **Archive Google Drive links:** in `script.js`, fill in `ARCHIVE_LINKS`. An empty value shows "Coming soon".
- **Club email and WhatsApp:** `MEMBERSHIP_EMAIL` and `WHATSAPP_NUMBER` at the top of `script.js`.
  The email is written in two parts so spam bots don't harvest it from the page. Set `WHATSAPP_NUMBER`
  to `""` to hide the WhatsApp button. The form has no backend: it opens the applicant's email app or
  WhatsApp with the application pre-written, and always shows a copyable version as a last resort.
- **Board members:** in `index.html`, replace a `<li class="board-slot">` with the `board-member` example in the comment just above it, and put the photo in `assets/`.
- **Text:** every visible sentence is in the `dict.en` / `dict.ar` objects in `script.js`. Edit both languages.
