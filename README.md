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

## Deploy on Firebase Hosting
One Firebase project (`wedding-invite-8f30d`) hosts all three sites — no extra repos.

| Hosting target | Site ID | Custom domain |
|---|---|---|
| `invite` | `wedding-invite-8f30d` (default site) | `invite.weyem.in` |
| `marriage` | `wedding-marriage-8f30d` | `marriage.weyem.in` |
| `reception` | `wedding-reception-8f30d` | `reception.weyem.in` |

**One-time setup**
```bash
npm i -g firebase-tools
firebase login
firebase hosting:sites:create wedding-marriage-8f30d --project wedding-invite-8f30d
firebase hosting:sites:create wedding-reception-8f30d --project wedding-invite-8f30d
```
Then in the Firebase console → Hosting, pick each site → **Add custom domain** and add the DNS records Firebase shows at your weyem.in provider (remove any old `CNAME … github.io` records for these names first).

**Deploy manually**
```bash
node build.mjs && firebase deploy --only hosting
```

**Deploy from GitHub on a version tag**
1. Firebase console → Project settings → Service accounts → *Generate new private key* (or run `firebase init hosting:github` once). Add the JSON as repo secret `FIREBASE_SERVICE_ACCOUNT` (Settings → Secrets and variables → Actions).
2. `git tag v1.2.0 && git push origin v1.2.0`
