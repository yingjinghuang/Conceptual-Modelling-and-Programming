# Conceptual Modelling and Programming

University of Vienna · Course website

- **Current edition:** [2027S](https://yingjinghuang.github.io/Conceptual-Modelling-and-Programming/2027S/)
- **Archived edition:** [2026S](https://yingjinghuang.github.io/Conceptual-Modelling-and-Programming/2026S/)
- **Course homepage:** [Conceptual Modelling and Programming](https://yingjinghuang.github.io/Conceptual-Modelling-and-Programming/)

## Repository structure

- `2026S/` — byte-for-byte snapshot of the original 2026S site at commit `6e31c4e08c6d682d9ecc354fb839d8ad661354be`, including slides, code, images, CSS and JavaScript. Do not edit historical content.
- `2027S/` — generated public course pages; published slides and Java example files go under its `slides/` and `code/` directories.
- `config/site.json` — active semester and archive index.
- `config/2027S.json` — semester-specific course information, schedule, topics and resource links.
- `templates/site.mjs` — reusable static HTML templates based on the GeoData course site.
- `content/2027S/` — optional author-written HTML fragments for individual weeks and course pages.
- `assets/` — shared style, behavior and visual assets for new editions.
- `scripts/build.mjs` — static site generator (Node.js; no third-party packages).
- `archive/` — all course editions.
- Root `index.html` routes to the current edition. Root `weekN.html`, `slides/` and `code/` preserve existing 2026S links. Root legacy CSS, JS and images are retained for compatibility.

## Update the current edition

1. Edit the semester configuration and any relevant content fragments. Unconfirmed details must remain TBD or To be announced.
2. Add student-facing PDF slides and Java code under `2027S/slides/` and `2027S/code/` only when ready; list each released resource in the corresponding week's `resources` array with `label` and relative `href`.
3. Run `node scripts/build.mjs` from the repository root and commit both source and generated pages. Generated HTML should not be edited directly.
4. Check the homepage, archive, navigation and material links before publishing. Do not publish private assessments or editable teacher originals to this public repository.

The 2027S schedule and assessment are provisional. The site does not copy old dates, grading weights, room, deadlines or unreleased material into the new semester.
