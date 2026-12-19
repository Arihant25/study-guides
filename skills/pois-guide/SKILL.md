---
name: pois-guide
description: Write or edit the POIS (Principles of Information Security, CS8.401, IIIT Hyderabad) study guide in pois/, including the 2026 guide and any later year. Use when adding or changing a POIS page, question, explanation, difficulty label or style, or when building a new year's guide from Kannan Srinathan's question banks. Covers the reader, page openings, the parts of a question, wording, design and the checks to run before pushing.
---

# POIS study guide

Read `skills/exam-blitz-page/SKILL.md` first for the general rules on explanation depth, derivations and maths on a phone. Read `pois/README.md` for the block syntax and build commands. Where this file differs from the blitz skill, follow this file.

## The course and the reader

- There are no slides. The course runs on question banks that come out before each exam, so the guide is built from the banks and solves every question in them.
- The reader has no background in security or cryptography and is weak in maths. They found the first version of the guide impossible to follow, because it gave formal answers without teaching the ideas.
- The aim is that nothing has to be mugged up. A reader who understands the simple solution should be able to write the formal lines alone.

## Page openings

Open with a situation the reader already understands, such as sending a friend a message that a stranger can read. Then say what they will do on the page.

- Do not use a course term that has not been explained yet.
- Do not open with a list of prerequisites or a summary of the theory. This opening failed: "A one-way function gives a pseudorandom generator, that gives a pseudorandom function, and that gives an encryption scheme."
- Put links to earlier sections after the situation, and say what each one is needed for.
- Tell the reader that strange section names will be explained later.

## Sections

Every section starts with `### In simple words`, before any definition or question. Explain the theory with everyday examples and very small numbers. Good ones so far are clocks for remainders, an exit poll for sampling, a passbook for the blockchain and gloves in two boxes for entangled qubits.

School maths beyond class 10 is taught in section B.0 of Basics. Add to it when a page needs something new.

## Questions

Each question has these parts, in this order.

| Part | Source block | What goes in it |
|---|---|---|
| Question | text under `::: q` | The bank's question. Do not simplify it here |
| In plain words | `== ask` | What is being asked, without symbols where possible |
| Hint | `== use` | The idea to use |
| Solution in simple words | `== idea` | Why the answer is what it is, with a small worked example, in about 100 to 180 words |
| Exam answer | `== write` | Numbered formal lines, with "Why" steps under them |

If a question in the bank has a misprint, solve the corrected version. Say what is wrong, and list it on the start page.

### Difficulty

The last field of the `::: q` line is `easy`, `medium` or `hard`. Rate it for somebody who has just read the theory in that section.

- **Easy** needs one idea and a few lines of working.
- **Medium** needs two or three steps, or one of the standard proofs.
- **Hard** has a long proof or a trick that the reader is unlikely to find alone.

Some banks print their own labels. Use your own rating, and add `bank:easy` (or the label it prints) when the two differ. Never write the difficulty as text inside the question, because the page shows it as a separate marker.

## Wording

Use Indian English, with lakh and crore for large numbers. Follow the humanize-text skill if it is available.

- **No personified objects.** Write "the result does not depend on the order", not "XOR does not notice the order". Alice, Bob and Eve are people. Standard terms such as "the adversary knows" and "the ciphertext hides the message" are fine.
- **No lists of three for style.** Real sets of three are fine, such as the three Pauli matrices.
- **Few long sentences joined with commas.** Split "X, and Y", "X, while Y" and "X, so Y" when the sentence passes about 20 words. Keep some variety, since splitting everything makes the text choppy.
- No semicolons, em dashes or "iff".
- Do not claim what students find easy or hard unless there is a source.

Search all the source pages for these patterns before saying they are fixed. Keeping them in mind while writing was not enough.

Use an AI-text detector only when asked, and report its scores as they are. In the 2026 guide, two rounds of rewriting moved the flagged share only from 59.5% to 56.7%, so do not keep rewriting to lower the number.

## Design

- The course colour is Google Calendar's Tomato (`#d50000`). The masthead is red. The sticky bar turns neutral once the masthead has scrolled away, because a red bar distracts while reading.
- In the security-game figures, red marks only the adversary. Do not use red for difficulty or ticks.
- Difficulty is a pill with one, two or three filled bars.
- Ticks are outlined boxes that fill with the ink colour. Do not use a "✓" character.
- The progress bar under the navbar counts the page with every answer open. It must not move when an answer is opened, and it must reach the end even if all of them stay closed.

## Checks

Run these from `pois/`. All of them must pass.

```sh
node build.mjs
node check.mjs
node tools/progress-test.mjs
python tools/verify.py
```

The build stops if a question is missing or repeated, if a question has no simple solution or difficulty, or if raw LaTeX is left in the visible text.

The scripts do not cover everything, so also do the following.

- Recheck by hand every rough size in the simple explanations. $2^{56}$ was once given as 7 crore crore, when it is about 720 crore crore. When an answer has new numbers, add them to `tools/verify.py`.
- After a bulk edit, compare the bank's question text with the last commit. It should be unchanged.
- After adding text, update the minutes in the section headings.
- Look at screenshots of whatever changed, in light and dark, on a phone and a desktop. Take them one tab at a time, because a hidden tab gets no animation frames and the script hangs.

Edit only `src/`, since `2026/` is generated. Put long edits in a script file instead of a shell heredoc, because very long commands get rejected.

Commit and push straight to `main`.
