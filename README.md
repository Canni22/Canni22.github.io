# canni22.github.io

Portfolio of Canni: graphic, media, web and sound design. Designer and sound specialist at [Code Labor](https://code-labor.com/?utm_source=github&utm_medium=repo&utm_campaign=portfolio).

**Live:** https://canni22.github.io

## Add work

```sh
node scripts/add-work.mjs <image> "<Title>" "<Category>" <Year> "<Description>" "<Alt text>"
```

Images go to `works/` (JPG or WebP, about 1600 px wide, under 500 KB), the entry to `works.json`.
The "Selected work" section appears as soon as there is at least one entry; categories become filter buttons.

## Preview locally

Run `node scripts/serve.mjs` and open http://localhost:4323 (the page loads `works.json`, so it needs a server).

© 2026 Canni. All work shown here belongs to its respective owners and clients.
