# Publishing (Netlify)

The site is hosted on **Netlify** (free plan). The domain **cue-point.se** and
the e-mail stay at **Strato**.

## How it works

- Push / merge to `main` → Netlify builds and the live site updates.
- Every pull request gets its own **preview link** (Netlify posts it in the PR).
- Settings are in `netlify.toml` (build command `npm run build`, folder `out`).

## One-time setup

> The repository must be **public**: Netlify's free plan does not build
> private repositories owned by an organisation. There are no secrets in it.

1. Go to netlify.com → **Sign up** → **with GitHub**.
2. **Add new site → Import an existing project → GitHub**.
3. Allow Netlify to see the `CuePointWebsite` organisation and pick
   `cuepoint-next`.
4. Netlify reads `netlify.toml`. Just click **Deploy**.
5. You get an address like `something.netlify.app`. That is the test site.
   (Site configuration → Change site name, e.g. `cuepoint`.)

## Live setup (done 7 Dec 2026)

- **cue-point.se** is the main address. **www.cue-point.se** redirects to it.
- Strato DNS: **A** record `cue-point.se` → `75.2.60.5`,
  **CNAME** `www` → `cuepoint-next.netlify.app`. MX (e-mail) unchanged.
- HTTPS: Let's Encrypt via Netlify, renews by itself. "Always use a secure
  connection" is on.
- Netlify project visibility: **Public** (production and previews).

**Going back to Framer:** at Strato set the A record to `31.43.160.6` and the
`www` CNAME to `sites.framer.app`. Keep the Framer subscription until the new
site has run fine for a while.

**Credits:** Netlify's free plan has monthly credits; each deploy (also
previews) uses some. Bundle small changes into one pull request.
