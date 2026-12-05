# Agent log

## December 4, 2026 · First portfolio version

Junde Li requested an English-language professional portfolio on a new branch, built with plain HTML, CSS, and JavaScript. The brief called for a homepage, About section, eight standalone work items, original visuals, category filters, responsive navigation, light and dark modes, and GitHub Pages deployment from `main`. It called for one commit and an unmerged pull request. The original-photo gallery is reserved for a later round.

- Built the homepage and a collection of eight linkable case studies, projects, and essays. Credited the team course work and public source data. Kept the professional email as the contact method.
- Reproduced the cited home-sales findings using the public project's Python checker and source CSV.
- Checked both pages in Chromium at 320, 375, 768, and 1280 px in light and dark modes. Exercised keyboard navigation, menu behavior, filters, theme persistence, internal destinations, and navigation with JavaScript disabled.
- Confirmed the public source repository returned HTTP 200 and GitHub reported a successful deployment at the linked analysis URL. The cloud network blocked direct requests to that Pages hostname.
- Added a GitHub Pages workflow gated to `main`. The GitHub integration returned HTTP 403 when enabling Pages, so the repository's Pages source must be selected in Settings before deployment.

## December 4, 2026 · Photography gallery

Junde Li supplied ten original photographs across two batches and requested a responsive gallery with an accessible lightbox. Prepared homepage and navigation changes, original titles and captions, descriptive alternative text, and keyboard and touch controls. Matched all ten originals from the uploaded archive to their captions. Exported sRGB WebP images with a 1,600-pixel maximum dimension, stripped embedded metadata, and removed the temporary test images.

Verified all ten repository-relative images in the gallery and lightbox in Chromium at 320, 375, 768, and 1280 px in both themes. Checked touch, arrow-key navigation, Escape, focus return, and horizontal overflow.
