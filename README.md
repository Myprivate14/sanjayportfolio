<div align="center">

# 🌐 Sanjay Kumar — Networking Portfolio

**A premium, cinematic, networking-first portfolio — built to feel technical without the clutter.**

[![Live Website](https://img.shields.io/badge/🌐_Live-Website-0a8fb0?style=for-the-badge&logo=googlechrome&logoColor=white)](https://myprivate14.github.io/sanjayportfolio/)
[![CI Deploy](https://github.com/Myprivate14/sanjayportfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/Myprivate14/sanjayportfolio/actions/workflows/deploy.yml)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Active-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://myprivate14.github.io/sanjayportfolio/)
[![Tests](https://img.shields.io/badge/Tests-186%2F186-brightgreen?style=for-the-badge&logo=pytest&logoColor=white)](#-testing)

<br/>

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2019-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![CSS3](https://img.shields.io/badge/CSS3-Design_System-1572B6?style=flat-square&logo=css3&logoColor=white)](#-tech-stack)

<br/>

<em>“Cinematic but professional · minimal but visually rich · animated but not distracting.”</em>

</div>

---

## 📑 Table of Contents

- [✨ Highlights](#-highlights)
- [🧩 Website Sections](#-website-sections)
- [🛠 Tech Stack](#-tech-stack)
- [▶️ Quick Start](#️-quick-start)
- [📁 Project Structure](#-project-structure)
- [✏️ Editing Content](#️-editing-content)
- [✅ Testing](#-testing)
- [🔒 Security](#-security)
- [🚀 Deployment](#-deployment)
- [📌 Pending Items](#-pending-items)
- [📬 Contact](#-contact)

---

## ✨ Highlights

| Feature | What it does |
| --- | --- |
| 🫧 **Floating capsule nav** | Glass pill with a single `layoutId` sliding indicator, scroll-spy tracking and smooth scrolling — never two active items |
| ⌨️ **Typewriter identity** | `Network Engineer → Cyber Security Analyst → Researcher → Programmer` types forward, holds, deletes backwards, loops |
| 📜 **Torn shield corner** | Hero top-left shows a ripped-paper reveal of a shield graphic with the **SK** monogram — jagged on every edge |
| 🌗 **Light / dark theme** | Sun toggle in the navbar, full light palette, choice persisted in `localStorage`, no flash on reload |
| ✨ **Cursor spotlight cards** | `requestAnimationFrame`-throttled cyan glow follows the pointer across project cards (off for touch) |
| 🔬 **Honest research section** | Editorial layout for publications with configurable status — nothing faked, pending fields stay pending |
| 🧩 **Real symbol system** | Official brand logos (Wireshark, Cisco, Python, TensorFlow…) + colored `lucide-react` concept icons — one shared pipeline for projects · labs · skills |
| ↔️ **Single-line laser dividers** | One 1px beam between sections — brightest at centre, shine gradually reduces toward both edges |
| 🧪 **186 automated checks** | Playwright suite covering navigation, modals, galleries, symbols, themes, accessibility and 3 viewports |
| ♿ **Accessible by default** | Keyboard focus rings, reduced-motion fallbacks, ARIA labels, skip link, no hover-only content |

---

## 🧩 Website Sections

| # | Section | Notes |
| :-: | --- | --- |
| — | 🏠 Home | Name capsule, greeting, typewriter roles, 3 actions |
| 01 | 👤 About | Two-column: introduction + education / focus facts (colored lucide symbols) |
| 02 | 🛠 Skills | Easy-to-scan categories, per-skill symbols, no fake percentages |
| 03 | 🔌 Networking Projects | **Primary** — 19 projects, 2-column spotlight cards, gallery modals |
| 04 | 🛡 Cybersecurity Projects | Secondary — 2 lab projects |
| 05 | 🎓 Academic Projects | B.Tech coursework projects with honestly reported metrics |
| 06 | 🧪 Hands-on Labs | 12 consolidated labs, honest statuses, category filters |
| 07 | 🔬 Research & Publications | 2 completed papers + 1 ongoing OSINT research |
| 08 | 🧑‍💼 Training | Tungabhadra Networks — 45 days |
| 09 | 🤝 Volunteer | Cybercrime Research & Awareness Volunteer (Jan–Aug 2026) |
| 10 | 🏅 Certifications | 6 entries, links render only when verified |
| 11 | ✉️ Contact | Email, copy-to-clipboard, GitHub, LinkedIn |

---

## 🛠 Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| UI framework | **React 18** | Component model fits the section-based architecture |
| Build | **Vite 5** | Instant dev server, fast production builds (~2.2 s) |
| Language | **JavaScript (ES2019)** | No unnecessary toolchain |
| Animation | **Framer Motion 11** | `layoutId` nav indicator, reveals, modal transitions |
| Symbols | **lucide-react + official brand SVGs** | Colored concept icons (category palette) + 13 real tool logos via CSS masks |
| Styling | **Hand-written CSS** | Design tokens + light theme, zero CSS-framework weight |
| Topology art | **Inline SVG + CSS** | No Three.js, no WebGL — smooth on low-end devices |
| CI/CD | **GitHub Actions** | Builds `dist/` and deploys to Pages on every push |

---

## ▶️ Quick Start

```bash
git clone https://github.com/Myprivate14/sanjayportfolio.git
cd sanjayportfolio
npm install
npm run dev       # http://localhost:5173
npm run build     # production bundle → dist/
python3 tests/interaction_test.py   # 186-check suite (dev server must run)
```

---

## 📁 Project Structure

```
sanjayportfolio/
├── .github/workflows/deploy.yml   # build + GitHub Pages deploy
├── index.html                     # meta, fonts, no-flash theme script
├── public/
│   ├── images/tech/               #    13 official tool logo SVGs
│   ├── resume/
│   │   ├── index.html             #    resume viewer — "Sanjay Kumar Resume" tab
│   │   └── favicon.svg            #    paper-document tab icon
│   └── Sanjay_Network_Engineer.pdf  # resume PDF (title metadata set)
├── src/
│   ├── components/                # Navbar, Hero, sections, modals, icons
│   │   ├── TechSymbol.jsx         #    chip symbol: logo → lucide → emoji
│   │   ├── Sym.jsx                #    section/lab marker renderer
│   │   ├── LabModal.jsx           #    lab detail dialog
│   │   └── WorkflowDiagram.jsx    #    academic workflow figures
│   ├── data/                      # ← ALL content lives here (edit these)
│   │   ├── site.js                #    profile, email, navigation
│   │   ├── projects.js            #    networking / cyber / academic
│   │   ├── projectDetails.js      #    modal content per project
│   │   ├── academicDetails.js     #    academic modal content
│   │   ├── labs.js                #    12 labs + honest statuses
│   │   ├── publications.js        #    research entries, pending fields
│   │   ├── skills.js              #    skill groups
│   │   ├── experience.js          #    training, volunteer, certifications
│   │   ├── lucideIcons.js         #    concept → lucide icon + color palette
│   │   ├── techLogos.js           #    official brand logo map (CSS masks)
│   │   └── techSymbols.js         #    emoji fallback for unmapped terms
│   ├── assets/shield.webp         # torn-corner artwork (60 KB)
│   ├── styles/                    # tokens + component CSS, light theme
│   └── lib/rand.js                # seeded randomness for topology art
└── tests/interaction_test.py      # Playwright end-to-end checks
```

---

## ✏️ Editing Content

| I want to change… | Edit this file |
| --- | --- |
| Email, name, nav labels | `src/data/site.js` |
| Project cards, points, technologies | `src/data/projects.js` |
| Labs, statuses, filters | `src/data/labs.js` |
| Publications & research status | `src/data/publications.js` |
| Training / volunteer / certifications | `src/data/experience.js` |
| Skill categories | `src/data/skills.js` |
| Tool logos / concept icons | `src/data/techLogos.js` · `lucideIcons.js` · `techSymbols.js` |
| Theme colours / design tokens | `src/styles/base.css` |

> 💡 **One rule:** personal info never gets scattered across components — the data files are the single source of truth.

---

## ✅ Testing

[![Tests](https://img.shields.io/badge/Checks-186%2F186-brightgreen?style=flat-square&logo=pytest&logoColor=white)](#-testing)
[![Build](https://img.shields.io/badge/Production_Build-Passing-brightgreen?style=flat-square&logo=vite&logoColor=white)](#-testing)

```bash
python3 tests/interaction_test.py
```

| Coverage area | Examples |
| --- | --- |
| Navigation | Sliding indicator, scroll-spy, mobile menu, active-item uniqueness |
| Interactions | Spotlight on/off, View Details → modal, Escape closes, keyboard focus |
| Sections | Lab filters (12 total), research badges, section order 01–12 |
| Theming | Dark → light → dark, token swap, `localStorage` persistence |
| Responsive | 1440 / 820 / 390 px — zero horizontal overflow, cards stack, modal fits |
| Symbols | Official logos vs lucide vs emoji, lab markers, colored icons, laser divider, academic revert |
| Resume | Buttons open the viewer page; paper favicon, exact tab title, PDF title metadata |
| Content | New email present, old email absent, volunteer & research text verbatim |

---

## 🔒 Security

- 🚫 **No secrets, tokens or credentials** anywhere in the codebase — scanned pre-push
- 📦 `.env*` git-ignored; only the empty `.env.example` ships
- 🔗 All external links **HTTPS** with `rel="noopener noreferrer"`
- 🚫 No third-party scripts, analytics or trackers — fonts are the only external resource
- 🙈 Screenshots, uploads and build output are git-ignored
- ⚠️ `npm audit`: dev-only esbuild advisory (dev server) — does **not** affect the static site

---

## 🚀 Deployment

Every push to `main` triggers **GitHub Actions** → `npm ci` → `npm run build` → deploy `dist/` to Pages.

| | |
| --- | --- |
| 🌐 Live | **https://myprivate14.github.io/sanjayportfolio/** |
| ⚙️ Workflow | [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) |
| 📄 Settings | Pages → Source: **GitHub Actions** (already configured) |

<div align="center">

![GitHub stats](https://github-readme-stats.vercel.app/api?username=Myprivate14&show_icons=true&theme=transparent&hide_border=true&title_color=0a8fb0&icon_color=0a8fb0&ring_color=0a8fb0)
![Top languages](https://github-readme-stats.vercel.app/api/top-langs/?username=Myprivate14&layout=compact&theme=transparent&hide_border=true&title_color=0a8fb0)

</div>

---

## 📌 Pending Items

Honest placeholders — rendered only when real data exists:

| Item | Status |
| --- | --- |
| 📄 Resume PDF | ✅ Live — buttons open `public/resume/` viewer (paper favicon + "Sanjay Kumar Resume" tab) with the real PDF embedded |
| 🖼 Real GNS3 topology screenshots | `image` field is `null` — drop in a path to replace placeholders |
| 📑 Paper PDFs / DOI / venue | Publications show *pending* states until confirmed |
| 🔗 Certificate credential URLs | Links appear only when verified |
| 🔗 GitHub repo links per project | Shown only when a real repository exists |

---

## 📬 Contact

<div align="center">

[![Email](https://img.shields.io/badge/Email-sanjaykumartummala%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:sanjaykumartummala@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-sanjaykumarcs-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/sanjaykumarcs/)
[![GitHub](https://img.shields.io/badge/GitHub-Myprivate14-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Myprivate14)

**Open to Network Engineer · NOC · Network Support · IT Infrastructure roles**

<sub>Built with React, Vite & Framer Motion — designed, tested and deployed from source.</sub>

</div>
