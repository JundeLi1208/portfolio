# Junde Li | Business Analytics Portfolio

An English-language professional portfolio covering business analytics, retail pricing, data integration, and data quality. It includes eight projects and essays, with team course work clearly credited. Built with ChatGPT Codex Cloud using GPT-6.2 Sol.

## Structure

- `index.html` contains the introduction, featured home-sales project, category filters, evidence of skills, About section, and photography gallery.
- `work.html` contains the eight articles, their diagrams and tables, and navigation between work items.
- `assets/site.css` and `assets/site.js` provide the layout, themes, mobile navigation, and filtering.
- `assets/photos/` contains the gallery’s optimized photographs.
- `assets/fonts/` contains the locally hosted font and its license.
- `.github/workflows/pages.yml` deploys the static files from `main`.
- `AGENT_LOG.md` records development and verification.

## Portfolio improvements

The photography gallery adds ten original images and a keyboard-accessible lightbox. Round 2 gives the home-sales project a prominent spot, connects seven skill areas to published work, and adds a work index that highlights the current article, with Previous and Next links. Round 3 refines the first screen and contact links, reviews photo crops and captions, and verifies accessibility, content, and deployment paths.

## Local preview

From the repository root, run:

```sh
python3 -m http.server 3000
```

Open http://localhost:3000/ in a browser. No package install or build step is required.

## GitHub Pages deployment

1. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
2. Merge an approved change into `main`. The deploy workflow runs on pushes to `main`. It can also be started manually from **Actions** with `main` selected.
3. After a successful deployment, use the URL reported by the deploy job. For this repository, the expected URL is https://jundeli1208.github.io/portfolio/.

## Attribution

- The college-town analysis uses the College-town home sales dataset, version 1.0 (2026), from the University of Illinois–Deloitte Foundation Center for Business Emerging Technologies. See the [analysis repository](https://github.com/JundeLi1208/college-town-home-sales) for methods and provenance.
- The AWG warehouse and presentation were team course work. Public inputs included College Scorecard, IPEDS, ACS, BLS CPI-U, and BLS OEWS.
- The diagrams and illustrative examples were created for this portfolio. Instrument Sans is available under the [SIL Open Font License](assets/fonts/InstrumentSans-OFL.txt).

All photographs were taken by Junde Li. Open a photo to enlarge it and use the Previous and Next buttons or the arrow keys to browse.
