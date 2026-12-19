# DS study guide

Notes for **Data Systems (CS4.401)** at IIIT Hyderabad.

- `index.html` is the landing page. The Spring 2027 guide is coming soon and will be built from the 2027 slides.
- `2026/` is a prep guide built from the Spring 2026 offering (Kamal Karlapalem): all 25 lecture decks, the instructor's board notes up to 3 February, the Quiz 2 task and the query processing assignment. It is generated, so do not edit it by hand.

## Building the 2026 prep guide

The pages are written in `src/2026/*.html`. The shared CSS and script are in `src/style.css` and `src/site.js`.

```sh
cd ds
npm install
node build.mjs
node check.mjs         # layout check at 360, 390 and 1100 px
node tools/links.mjs   # broken links, missing anchors, unused slide images
```

`build.mjs` adds the sidebar and page navigation, builds the "On this page" list from each `<h2 id>`, renders `\( \)` and `\[ \]` TeX to MathML with temml, and writes `2026/<page>/index.html`. It must report `0 TeX errors` and `0 sections without a time estimate`.

Every numbered `<h2>` ends with its time estimate, `<span class="est">35 min</span>`. The tag shows beside the heading and is left out of the sidebar. These tags are the only place times are written. `{{SECTIONS}}` in a source page becomes the "Read this first" table with one row per section, `{{TIME}}` the page total, `{{TIME:storage}}` another page's total and `{{TIME:all}}` the whole guide. The Lecture column is read from the `class="slides"` line under the heading, or from its `data-from` attribute when there is one.

Slides shown in the guide are WebP files in `assets/slides/Lxx/` (and `CN/` for the board notes). `tools/slide.sh L07 6 11` renders pages 6 and 11 of the L07 deck. It reads the PDFs from a local folder, so edit `DIR` in the script to point at yours.

The pages follow `skills/exam-blitz-page/SKILL.md` at the repo root.
