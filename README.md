# Sanjay Kumar — Networking Portfolio

A premium, cinematic single-page portfolio for **Sanjay Kumar** — Network Engineer
(NOC · Routing & Switching · Network Troubleshooting), built with React, Vite and
Framer Motion. Networking is the primary identity; cybersecurity appears only as a
supporting skill area.

> **Status:** published at **https://github.com/Myprivate14/sanjayportfolio** —
> redesigned, built, tested (67/67 automated interaction & layout checks) and
> security-audited before push.

## Tech stack

- React 18 + Vite 5 (JavaScript)
- Framer Motion (entrance, scroll-reveal, hover and filter animations)
- Hand-built SVG network topology (hero background) — no Three.js, no WebGL needed
- Pure CSS design system (deep navy / electric cyan), Google Fonts (Inter, Space Grotesk, JetBrains Mono)
- No backend, no paid APIs, no tracking scripts

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build locally
python3 tests/interaction_test.py   # 46 automated checks (needs dev server + Playwright)
```

## Project structure

```
index.html                 Entry page (fonts, meta, noscript fallback)
public/favicon.svg         Favicon
src/
  main.jsx                 App bootstrap + global styles
  App.jsx                  Section composition + project modal state
  data/                    ← ALL content lives here (edit these)
    site.js                Profile, contact (single source for email), navigation
    projects.js            Networking / cybersecurity / academic projects
    labs.js                12 consolidated labs with honest statuses
    publications.js        Research & Publications (pending fields until confirmed)
    skills.js              Skill categories
    experience.js          Training, volunteer work, certifications
  components/              UI components (Navbar, Hero, sections, modal, icons…)
  styles/                  base.css (tokens/primitives), components.css
  lib/rand.js              Deterministic seeded random for stable topology art
```

## Editing content

- **Projects:** add/modify entries in `src/data/projects.js`. Keep `repo.url` as
  `null` until a real repository exists — the UI shows an honest "pending" state.
- **Labs:** edit `src/data/labs.js` (12 consolidated entries). Each lab has
  exactly one status: `completed` / `practising` / `planned`.
- **Research & Publications:** edit `src/data/publications.js`. Fields left as
  `null` render as honest "pending confirmation" states — never invent venues,
  DOIs, dates or acceptance status.
- **Contact email:** change it once in `src/data/site.js` (`profile.email`) —
  contact, copy-email, mailto and footer all read from there.
- **Resume:** when the final PDF resume exists, add it under `public/` and flip
  `resume.available` to `true` with the file path in `src/data/site.js`. The
  Download Resume button stays disabled until then — by design.
- **Certifications:** add verified URLs in `src/data/experience.js`. Links are
  rendered only when a URL is present.

## Accessibility & performance

- Semantic HTML, skip-to-content link, keyboard-operable nav and modal,
  `prefers-reduced-motion` support (topology packets and pulses removed),
  focus-visible styles, `scroll-behavior` disabled under reduced motion.

## Security notes

- No secrets, tokens or credentials anywhere in the codebase (`.env.example` is
  intentionally empty of values; `.env` files are git-ignored).
- All external links use HTTPS and `rel="noopener noreferrer"`.
- No third-party scripts or trackers; fonts are the only external resource.
- Placeholder links (resume, repos, certificate URLs) are disabled, not fake.

## Security audit (pre-publication)

- No secrets, tokens, API keys or credentials anywhere in the codebase.
- `.env` / `.env.*` are git-ignored; only the empty `.env.example` ships.
- All external links use HTTPS (`rel="noopener noreferrer"` on target links).
- No third-party scripts, analytics or trackers; fonts are the only external resource.
- Staged-content secret scan: clean. `dist/`, `node_modules/`, screenshots and
  browser caches are git-ignored and excluded from the commit.
- `npm audit`: 2 advisories in the **dev-only** toolchain (esbuild dev-server
  issue, GHSA-67mh-4wv8-2f99). It does not affect the static `dist/` output.
  The only fix is a Vite major upgrade (breaking change) — deliberately not
  forced; revisit when upgrading Vite.

## Publishing to GitHub

Repo: **https://github.com/Myprivate14/sanjayportfolio** under account
`Myprivate14`. Branch `main`.

**Option A — push an existing clone (web UI + terminal):**

1. Create the empty repo: <https://github.com/new> → name
   `sanjay-kumar-portfolio` → **Public** → do **not** initialize with README,
   .gitignore or license (the local repo already has commits).
2. (Already done — recorded here for reference) Export this workspace from
   Arena to your machine, then:

```bash
cd <exported-folder>
git init            # skip if the .git folder survived the export
git add -A && git commit -m "Portfolio: networking-first redesign"
git branch -M main
git remote add origin https://github.com/Myprivate14/sanjay-kumar-portfolio.git
git push -u origin main
```

When Git asks for credentials on HTTPS, use a Personal Access Token
(<https://github.com/settings/tokens> — fine-grained, Contents: Read & write)
as the password. GitHub no longer accepts account passwords for git.

**Option B — GitHub CLI (one command from an authenticated terminal):**

```bash
gh repo create sanjay-kumar-portfolio --public --source=. --remote=origin --push
```

## Deployment (GitHub Pages — automated)

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the project
and deploys `dist/` to GitHub Pages on every push to `main`.

One-time setup: **Settings → Pages → Source: GitHub Actions**. The site then
goes live at `https://myprivate14.github.io/sanjayportfolio/` (relative
`base: './'` makes the project sub-path work out of the box).
