# Wedding invitations

An animated, light-themed wedding invitation site — no RSVP, no dependencies.

| Site | Domain | Config |
|---|---|---|
| Full wedding day (Muhurtham, Sadya, Reception) | `invite.weyem.in` | `configs/invite.config.js` |

## Editing
- **Text, date, time, venue, map, contacts:** edit `configs/invite.config.js` (every `[PLACEHOLDER]` is marked).
- **Photos:** drop `bride.jpg`, `groom.jpg`, `couple.jpg` into `src/assets/images/` and point the config `photo` paths at them (square-ish crops work best).
- **SEO / link previews:** edit the `seo` block in the config (description, 1200×630 `og.png` preview image, `index: false` to hide the page from search engines). `build.mjs` injects the meta/Open Graph/JSON-LD tags and generates `robots.txt` and `sitemap.xml`.
- **Countdown:** set `dateISO` (use `+05:30` for IST).
- **Map:** `mapQuery` drives the embed; `mapLink` is the "Open in Google Maps" button (paste Google Maps → Share → Copy link).
- Look & feel: `src/styles.css` (colours are CSS variables at the top). Animations: `src/app.js`.

## Preview locally
```bash
node build.mjs
npx serve dist/invite
```

## Deploy on GitHub Pages
The workflow deploys straight from this repo with GitHub's official Pages actions — no token or second repo.

1. In this repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Deploy by pushing a version tag (or run the workflow from the Actions tab):
   ```bash
   git tag v1.0.0 && git push origin v1.0.0
   ```
3. **Settings → Pages → Custom domain**: enter `invite.weyem.in`, save, then tick **Enforce HTTPS** once the certificate is issued.
4. DNS at your weyem.in provider: `CNAME  invite  manesh-vm.github.io`
