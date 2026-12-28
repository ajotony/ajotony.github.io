# Portfolio

My Cloud & DevOps portfolio. Next.js, TypeScript and Tailwind, exported as static files.

The failure simulator is one small script, `public/sim.js`, with scroll and entrance motion in `public/motion.js`, with no libraries. Everything else is static HTML.

## Resume

The download is `public/Ajibola-Ajo-Anthony-Resume.pdf` and the page at `/resume/` shows `content/resume.html`. Change both together.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run typecheck  # run after a build
```

## Where the content lives

| File | What it holds |
|---|---|
| `content/site.ts` | Name, headline, contact links, headline figures |
| `content/systems.ts` | Projects, their diagrams, scenarios and case studies |
| `content/work.ts` | Work stories, without client, company or server names |
| `content/experience.ts` | Roles, skills, certifications (add `verify` links) |
| `content/notes/` | Articles |

**Add a project:** copy an entry in `systems.ts`. A diagram is a list of boxes and connector paths on a 340-unit-wide canvas; a scenario is a list of steps naming the boxes to light up.

**Add an article:** copy `content/notes/_template.md`, write it, and set `draft: false`.

## Deploy to GitHub Pages

1. Create a public repository named `ajotony.github.io` and push this folder to `main`.
2. In **Settings > Pages**, set **Source** to **GitHub Actions**.
3. Each push to `main` builds and deploys the site.

For a custom domain:

1. Verify the domain in your GitHub account settings first, which stops someone else claiming it.
2. Add it under the repository's **Settings > Pages**.
3. At your DNS provider, add `A` records for `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and a `www` `CNAME` to `ajotony.github.io`.
4. Add a repository variable `SITE_URL` (for example `https://example.com`) and re-run the workflow, so the sitemap and metadata use it.
5. Turn on **Enforce HTTPS**.

Check it with `dig +short your-domain` and `curl -I https://your-domain`.

**Roll back:** `git revert <commit>` and push. The workflow redeploys the previous version.

## Or serve it from your own NGINX

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/portfolio;
    error_page 404 /404.html;

    location / { try_files $uri $uri/ =404; }
    location /_next/static/ { expires 1y; add_header Cache-Control "public, immutable"; }
}
```

Build with `NEXT_PUBLIC_SITE_URL=https://example.com npm run build`, copy `out/` to the server, run `nginx -t`, reload, then add TLS with Certbot. Keep the previous folder so you can switch back.
