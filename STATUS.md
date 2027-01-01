# Status

## Hosting
- Moved from Firebase Hosting to GitHub Pages on 31 December 2026. Pages source is GitHub Actions;
  pushes to `main` deploy through `.github/workflows/deploy.yml`.
- Domain records are at Squarespace Domains. For GitHub Pages:
  `@` A 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` CNAME mikalmorello.github.io.
- Firebase Hosting and `firebase.json` stay so the site can be switched back. To do that, restore
  `@` A 151.101.1.195 and 151.101.65.195, and `www` CNAME mikalmorello.com. Leave the email (Mailgun) records alone.
- If a deploy fails at `deploy-pages` saying no `github-pages` artifact was found, start a new run.
  Re-running the failed one leaves two artifacts and fails again.

## Analytics
- `public/analytics.js` is the shared template (basics only, no cookies in Europe and the UK). It uses Google Analytics G-SHXJ88W7E8. The old UA-140539916-1 tag already forwarded
  visits there, so that tag was removed to avoid counting twice.
- The Firebase scripts were removed: they only load on Firebase Hosting and nothing used them.

## Removed
- `src/assets/backup`, the unused 2019 code of an earlier version of this site, was deleted on 31 December 2026
  with the owner's OK. Its lockfile caused all 103 Dependabot alerts. To look at it again, use commit 67d6136.

## Open
- Leftovers from the old hosting: issue 16.
