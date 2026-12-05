<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&height=200&color=0:05070D,55:0B1220,100:22D3EE&text=MADHAVAN%20C.&fontSize=52&fontColor=FFFFFF&fontAlignY=38&desc=Data%20Science%20%C2%B7%20Generative%20AI%20%C2%B7%20Machine%20Learning&descSize=15&descAlignY=60&descColor=BAE6FD" width="100%" alt="Madhavan portfolio banner"/>

**A fast, dependency-free portfolio site for my AI and data projects.**

[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](#)
[![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](#)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?style=flat-square&logo=githubpages&logoColor=white)](#deploy-with-github-pages)

[Overview](#overview) · [Screenshots](#screenshots) · [Projects](#featured-projects) · [Run locally](#run-locally) · [Deploy](#deploy-with-github-pages)

</div>

---

## Overview

This repository contains my personal portfolio: a static, responsive site that brings together the projects I have built while studying Data Science, Machine Learning and Generative AI.

It is deliberately lightweight — **no framework, no build step, no dependencies** — so it loads fast, is easy to maintain, and can be hosted anywhere. Project screenshots are stored locally, so the site works offline.

### Screenshots

![Portfolio hero](docs/screenshots/hero.png)

![Project showcase](docs/screenshots/projects.png)

<p align="center"><em>Hero and project grid, captured from the running site at 1440×900.</em></p>

---

## Highlights

- Dark, grid-backed visual design with a cyan → violet accent system.
- Responsive layout for desktop, tablet and mobile.
- Scroll-reveal animations with `IntersectionObserver` (and a no-JS fallback).
- Project cards using real screenshots captured from each running application.
- Accessible navigation, semantic sections and descriptive image alt text.
- Sticky, blurred navigation bar.
- Zero runtime dependencies; deploys as plain files.

---

## Featured projects

| Project | What it is | Stack |
|---|---|---|
| [Knowledge AI](https://github.com/Madhavan0409/ai-data-portfolio) | Multi-user RAG platform for chatting with PDFs, with hybrid retrieval and grounded citations | React, TypeScript, FastAPI, Supabase, Groq, Gemini |
| [Diabetes Progression](https://github.com/Madhavan0409/diabetes-ds) | End-to-end regression case study with leakage-safe pipelines and tuned models | Python, scikit-learn, pandas, matplotlib |
| [VoiceAI](https://github.com/Madhavan0409/voiceAI) | Local text-to-speech and speech-to-text studio | FastAPI, Kokoro, Faster-Whisper |
| [Mobile Shop Analytics](https://github.com/Madhavan0409/powerbi-dashboard) | Power BI reports over a star-schema retail dataset, plus an HTML preview | Power BI, DAX, Excel, Python |
| [Learning Lab](https://github.com/Madhavan0409/learning) | Notebook collection covering Python, ML and GenAI fundamentals | Jupyter, pandas, scikit-learn |
| [Git & ML Practice](https://github.com/Madhavan0409/git-learning) | First regression notebook and Git fundamentals | Python, scikit-learn, Git |

---

## Repository structure

```text
AI_portfolio/
├── index.html              # single-page site
├── styles.css              # design system, layout and responsive rules
├── script.js               # year, scroll reveal
├── assets/
│   ├── favicon.svg
│   ├── knowledge-ai.png
│   ├── diabetes.png
│   ├── voiceai.png
│   ├── powerbi.png
│   ├── learning.png
│   └── git-learning.png
├── docs/screenshots/       # README screenshots
├── .nojekyll               # allow GitHub Pages to serve files as-is
└── README.md
```

---

## Run locally

No installation required. Clone the repository and open `index.html`, or serve the folder:

```powershell
git clone https://github.com/Madhavan0409/AI_portfolio.git
cd AI_portfolio
python -m http.server 5500
```

Open <http://localhost:5500>.

You can use any static server (`npx serve`, VS Code Live Server, etc.). Opening the file directly with `file://` also works because there are no fetches or modules.

---

## Deploy with GitHub Pages

1. Push the site to the `main` branch.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.

The site will be published at:

```text
https://madhavan0409.github.io/AI_portfolio/
```

Update the canonical URL in `index.html` if you attach a custom domain.

---

## Customising

| Change | Where |
|---|---|
| Name, role, hero copy | `index.html` → `.hero` |
| Accent colours | `styles.css` → `:root` (`--cyan`, `--violet`) |
| Project cards and links | `index.html` → `.project-grid` |
| Stats | `index.html` → `.stats` |
| Screenshots | replace files in `assets/` (keep the same filenames) |
| Contact links | `index.html` → `#contact` |

---

## Notes

- The LinkedIn link is a placeholder — replace `https://www.linkedin.com/` with your profile URL.
- Project screenshots are stored at 2× resolution for crisp rendering on high-DPI displays.
- This is a personal portfolio, not a template product.

---

<div align="center">

**Built by [Madhavan C.](https://github.com/Madhavan0409)**

See all repositories at **[github.com/Madhavan0409](https://github.com/Madhavan0409?tab=repositories)**

</div>
