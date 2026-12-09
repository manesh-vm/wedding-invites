# Wedding invitations

An animated, light-themed wedding invitation — no RSVP, no dependencies. One codebase builds three sites:

| Site | Shows | Venues on map |
|---|---|---|
| `invite.weyem.in` | Muhurtham + Reception | Wedding + Reception (tabs) |
| `marriage.weyem.in` | Muhurtham only | Wedding |
| `reception.weyem.in` | Reception only | Reception |

All shared details live in **`configs/wedding.config.js`**; the `variants` block at the bottom controls what each site shows (and its title/wording).

## Editing
- **Details** (date, time, venues, map links, phone numbers, parents): `configs/wedding.config.js` — every `[PLACEHOLDER]` is marked. Edit an event or venue once and all sites update.
- **Photos:** replace `src/assets/images/groom.jpg` / `bride.jpg` (square-ish crops work best). Link-preview cards: `og.jpg` / `og-reception.jpg` (1200×630).
- **Countdown:** each event's `iso` (use `+05:30` for IST).
- **Search engines:** `seo.index: false` keeps the pages out of Google (noindex + robots.txt); link-preview bots (WhatsApp etc.) are still allowed.
- Look & feel: `src/styles.css`. Animations: `src/app.js`.

## Preview locally
```bash
node build.mjs
npx serve dist/invite     # or dist/marriage, dist/reception
```

## Deploy on GitHub Pages
GitHub Pages allows one custom domain per repo, so `invite.weyem.in` is served from this repo and the other two from small companion repos.

1. **This repo → invite.weyem.in:** Settings → Pages → Source: **GitHub Actions**; Settings → Environments → github-pages → allow tags `v*`; Pages → Custom domain `invite.weyem.in` (+ Enforce HTTPS).
2. **Companion repos:** create two repos in the same account, `marriage-site` and `reception-site` (each with a README so it has a default branch). Create a fine-grained token with **Contents: read & write** on those two repos and add it to *this* repo as Actions secret `PAGES_DEPLOY_TOKEN`.
3. **Deploy:** `git tag v1.2.0 && git push origin v1.2.0` (or run the workflow from the Actions tab). The first run creates the `gh-pages` branch in each companion repo.
4. In each companion repo: Settings → Pages → Source: **Deploy from a branch → `gh-pages` / root**, Custom domain `marriage.weyem.in` / `reception.weyem.in`, then Enforce HTTPS.
5. DNS at your weyem.in provider (all three point to your GitHub Pages host):
   - `CNAME  invite     manesh-vm.github.io`
   - `CNAME  marriage   manesh-vm.github.io`
   - `CNAME  reception  manesh-vm.github.io`
