# Publishing to Strato

## How it works

1. A pull request is merged into `main`.
2. GitHub Actions (`.github/workflows/deploy.yml`) runs `npm run build`.
3. It uploads the `out/` folder to Strato over **SFTP**.

Until the secrets below are set, the workflow only builds (no upload) and
stays green.

## One-time setup (a person with Strato access)

1. In Strato: **Hosting → SFTP/SSH access** – note host, user and password.
   Best: make a **test subdomain** first, e.g. `neu.cue-point.se`, pointing
   to its own folder (e.g. `/cuepoint-next`).
2. In GitHub: repo → **Settings → Secrets and variables → Actions →
   New repository secret**. Add:

   | Name | Example |
   |---|---|
   | `STRATO_SFTP_HOST` | `ssh.strato.de` |
   | `STRATO_SFTP_USER` | your SFTP user |
   | `STRATO_SFTP_PASSWORD` | your SFTP password |
   | `STRATO_REMOTE_DIR` | `/cuepoint-next` (the folder of the domain) |

   **Never** write these into a file in the repo.
3. Merge to `main` (or run the workflow by hand: Actions → Deploy → Run
   workflow). Check the subdomain.

## Going live on cue-point.se

When the team approves the test site: point `www.cue-point.se` (and
`cue-point.se`) to the Strato folder. That is a DNS change where the domain is
managed. Framer can then be switched off.

## Notes

- `public/.htaccess` forces https and sets caching. Strato uses Apache, so it
  works there.
- The upload mirrors `out/`: files that no longer exist are deleted on the
  server. Do not put other files in that folder.
