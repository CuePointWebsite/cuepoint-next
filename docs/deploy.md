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

## Going live on cue-point.se (later, when the team approves)

1. Netlify: **Domain management → Add a domain** → `cue-point.se`
   (and `www.cue-point.se`). Netlify shows which DNS records to set.
2. Strato: **Domänadministration → cue-point.se → DNS** – change only the
   **A record** (for `cue-point.se`) and the **CNAME** for `www`, as Netlify
   says. **Do not touch MX records** – they are the e-mail.
3. Netlify sets up https by itself.

**Going back to Framer:** set the A/CNAME records back to Framer's values
(write them down before step 2). Takes minutes up to a few hours.
Keep the Framer subscription until the new site has run fine for a while.
