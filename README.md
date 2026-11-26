# Al Manara (المنارة) - online courses platform

Bilingual (Arabic RTL + English) multi-page site. Static, no framework. Built with a small Node generator.

- `data.mjs` all content (every text has `ar` and `en`)
- `build.mjs` page templates, writes `public/`
- `assets/` CSS and JS source

Build: `node build.mjs` (output in `public/`, deployed as a static site).
Pages per language: home, courses (filter + search), 9 course pages, paths, instructors, blog (+3 posts), about, contact, login. Arabic at `/`, English at `/en/`.

Signature idea: the beacon. The hero reveals hidden skills under your cursor, the page scroll is a beam, and the "voyage" and learning paths light up stop by stop.

Names, numbers and reviews are sample content. The site is marked noindex.
