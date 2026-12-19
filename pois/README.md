# POIS study guide

Notes for **Principles of Information Security (CS8.401)** at IIIT Hyderabad.

- `index.html` is the landing page. The Spring 2027 guide is coming soon and will be built during the semester.
- `2026/` is a guide built from the Spring 2026 offering (Kannan Srinathan). The course has no slides, so it is built from the four question banks: Problem Set 1, Problem Set 2, the Quiz 2 problem set and Problem Set 4. All 111 questions are solved. It is generated, so do not edit it by hand.

## Building the 2026 guide

The pages are written in `src/2026/*.md`. The shared CSS and script are in `src/style.css` and `src/site.js`.

```sh
cd pois
npm install
node build.mjs
node check.mjs           # layout check at 360, 390 and 1100 px (needs Chrome)
node tools/progress-test.mjs   # checks the reading progress bar (needs Chrome)
python tools/verify.py   # recomputes the numbers used in the answers
```

`build.mjs` renders the TeX with temml and writes `2026/<page>/index.html`. It stops with an error if a question from any bank is missing or appears twice, if a link points nowhere, if TeX does not parse or is left unrendered in the text, if a question has no simple solution, or if a numbered section has no time estimate.

## Writing a page

A page is Markdown with `desc:` and `lead:` lines at the top. `$…$` and `$$…$$` are TeX. `[[PS1.23]]`, `[[B.6]]` and `[[basics]]` link to a question, a section and a page. Headings carry an id and a time in minutes, as in `## 2.1 Groups {#groups 40}`.

Blocks start with `::: kind` and end with `:::`.

| Block | Use |
|---|---|
| `::: q PS1.2 \| Title \| type \| easy` | one bank question, with the parts `== ask` (in plain words), `== use` (hint), `== idea` (solution in simple words), `== write` (exam answer) and an optional `== note`. Types are `attack`, `reduce`, `counter`, `count`, `compute` and `explain`. The difficulty is `easy`, `medium` or `hard`. Add `bank:easy` after it if the bank prints a different label |
| `::: game Title \| Left \| Right` | a protocol or security game, with rows `C:`, `A:`, `C>`, `A>`, `W:` and `...` |
| `::: exam Title` | lines to write in the exam |
| `::: def`, `reading`, `remember`, `warn`, `try` | boxes |

In `== write` and `::: exam`, a line starting with `- ` is one numbered line to write, and the `? ` lines under it are its "Why" steps.

Red is the course colour (Google Calendar's Tomato). In the security-game figures it marks only the adversary.

The pages follow `skills/exam-blitz-page/SKILL.md` at the repo root.
