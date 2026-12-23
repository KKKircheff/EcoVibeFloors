# How we deploy the website

Last checked against the Firebase docs and the live project: 2026-12-22 (firebase-tools 14.9.0).

## Short answer

```bash
firebase deploy --only apphosting
```

This puts the whole Next.js site (pages, chat, server code) live on https://ecovibefloors.com.

## What runs where

| Thing | Where | How it changes |
|---|---|---|
| Website | Firebase **App Hosting**, `ecovibe-floors-backend`, `europe-west4` | `firebase deploy --only apphosting` |
| Products, chat knowledge | **Firestore**. Local and live use the **same database** | Scripts and the admin panel. A deploy never changes data |
| Product images | Firebase **Storage** | Scripts and the admin panel |
| Firestore rules / indexes | `firestore.rules`, `firestore.indexes.json` | `--only firestore:rules` / `--only firestore:indexes`, only when the file changed |
| Image access rules | `storage.rules` | `--only storage`, only when the file changed |

- "Backend" is Firebase's word for the whole app. We have one app, so there is no separate backend to deploy.
- The project is **not linked to GitHub**. A push does not deploy. The CLI uploads the files from this folder,
  **including uncommitted changes**, and builds them in the cloud.
- Files in `.gitignore` (`.env*`, `tmp/`) and in the `ignore` list of `firebase.json` are not uploaded.
- **Do not run plain `firebase deploy`.** It sends everything, also the `functions` folder (not live today) and all rules.
- The old Firebase Hosting site (`ecovibe-floors.web.app`) still exists, but the domain does not use it.

## Before a deploy

1. Commit. `git status` should be clean, because uncommitted files go live too.
2. `npx tsc --noEmit`
3. Stop the dev server, then `npm run build`. Never build while `npm run dev` runs.
4. **Draft products.** A production build always hides products with `metadata.status: "draft"`. Locally `SHOW_DRAFTS=1`
   shows them, so everything can look fine on your computer and be empty on the live site. Check and publish:
   ```bash
   npx tsx scripts/ter-hurne/publish-drafts.ts           # dry run: how many drafts
   npx tsx scripts/ter-hurne/publish-drafts.ts --write   # publish (needs the founder's yes)
   ```
   `--undo` hides the same products again.
5. **New product photos?** Run `npm run images:light` (first `npm run images:light:dry`). The site shows ready 640 and
   1200 px copies from Storage; without them a new photo is broken (404). Photos replaced under the same name: add
   `-- --force --prefix=products/<folder>/`.
6. A new secret or env variable? See "Secrets" below. A new Firestore index? Deploy it first and wait until it is ready.
7. The founder says yes to the deploy. Then push to GitHub, so `main` matches the live site.

Order matters: most pages are built once, during the deploy. **Change the data first, deploy second.** After a data change
by script, deploy again to refresh the pages. (Edits in the admin panel refresh their own pages.)

## After a deploy

"Deploy complete" and status 200 are **not** proof. An empty category page also returns 200.

- Open the site in a real browser: home, one page per category, one product page, `/bg/certificates`.
- Check that products and images show.
- Ask the chat one question.
- The page content is drawn by JavaScript. `curl` shows no `<img>` tags even when the page is fine, so use a browser
  (or Playwright), not `curl`, to check content.

Progress and logs: https://console.firebase.google.com/project/ecovibe-floors/apphosting

## Roll back

Firebase console → App Hosting → `ecovibe-floors-backend` → Rollouts → pick the last good one → roll back.
This brings back the old site code and pages. It does **not** bring back old data in Firestore.

## Free limits (checked 2026-12-23)

We are on the paid plan: above a limit the site keeps working and we pay for the extra use.

| Service | Free | Then |
|---|---|---|
| Storage (`firebasestorage.app`, us-central1) | 5 GB stored, 100 GB downloads/month | about $0.02/GB stored, $0.12/GB downloaded |
| App Hosting traffic | 10 GiB/month | $0.15–0.20/GiB |
| Firestore | 50,000 reads/day, 20,000 writes/day | about $0.03 per 100,000 reads |

- Photos come straight from Storage (`lib/images/imageLoader.ts`), not through the App Hosting optimizer: Storage has 10x more free traffic.
- `next build` reads the product list once per build worker (`readBuildProducts` in `lib/firebase/admin-products.ts`). New page code
  must use the functions in that file. A direct query in a page runs again for each of the 1200+ pages.

## Secrets

`apphosting.yaml` lists the variables of the live site. Normal values use `value:`. Passwords and keys use `secret:` and live
in Google Secret Manager. `.env` is only for your computer.

```bash
firebase apphosting:secrets:set NAME                                            # asks for the value
firebase apphosting:secrets:grantaccess NAME --backend ecovibe-floors-backend   # let the site read it
firebase apphosting:secrets:describe NAME                                       # does it exist? (shows no value)
```

Then add it to `apphosting.yaml` and deploy:

```yaml
- variable: NAME
  secret: NAME
  availability:
    - BUILD    # only if the build needs it
    - RUNTIME
```

An agent can copy a key from `.env` without printing it:

```bash
grep '^NAME=' .env | cut -d= -f2- | tr -d '\r\n"' | firebase apphosting:secrets:set NAME --data-file - --non-interactive
```

This command stops with an error at its last question, but the secret is saved. Confirm with `describe`, then run `grantaccess`.

## If the build or the site fails

A failed cloud build does not replace the live site. Read the build log in the console.

| Error | Cause and fix |
|---|---|
| `Misconfigured Secret` / `Error resolving secret version` | The secret is missing, or the site may not read it. Run `describe`, then `grantaccess` |
| `Firebase Admin credentials not found` in the build | `FIREBASE_PRIVATE_KEY` needs `BUILD` and `RUNTIME` in `apphosting.yaml` |
| `Failed to parse private key` | The saved key is broken. It must have real line breaks, not the characters `\n`. Set it again from the service account JSON |
| New category pages are empty | The products are drafts, or they were published after the deploy. See "Before a deploy", step 4 |
| Chat answers with an error | Check the credit and the key of the AI company, then the logs in the console |

## Next.js version

The Firebase docs (checked 2026-12-22) list Next.js up to 15.2 as supported and call newer versions "preview".
We run 16.5.3 and it builds and runs. After a Next.js upgrade, check the live site with extra care.

## Sources

- https://firebase.google.com/docs/app-hosting/alt-deploy (deploy from your computer)
- https://firebase.google.com/docs/app-hosting/frameworks-tooling (supported versions)
- https://firebase.google.com/docs/cli (the `--only` targets)
- [Firebase Admin SDK setup](./firebase-admin-setup.md)
