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
GitHub Pages allows one custom domain per repository, so the site lives in its own Pages repo; this repo is the source.

1. Create a repo under the same account as this one: `invite-site` (change `INVITE_REPO` at the top of `.github/workflows/deploy.yml` if you prefer another name). Initialise it with a README so it has a default branch.
2. Create a fine-grained personal access token with **Contents: read & write** on that repo, and add it to *this* repo as the Actions secret `PAGES_DEPLOY_TOKEN`.
3. Push this repo to GitHub, then create and push a version tag to deploy: `git tag v1.0.0 && git push origin v1.0.0`. The workflow (also runnable manually from the Actions tab) runs `node build.mjs` and publishes `dist/invite` to the Pages repo's `gh-pages` branch (it includes its `CNAME`).
4. In the Pages repo: Settings → Pages → source `gh-pages` branch, then tick **Enforce HTTPS** once the certificate is issued.
5. DNS at your weyem.in provider:
   - `CNAME  invite     <github-username>.github.io`

Manual alternative: run `node build.mjs` and push the contents of each `dist/` folder to its Pages repo.
