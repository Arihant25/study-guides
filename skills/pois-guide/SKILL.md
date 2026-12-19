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

### The 2026 question banks

| Bank | Id | Questions | Dated | Exam | Page |
|---|---|---|---|---|---|
| Problem Set 1 | `PS1` | 28 | January 2026 | Quiz 1 | 1 `encryption` |
| Problem Set 2 | `PS2` | 29 | 24 February 2026 | Mid-sem | 2 `integrity` |
| Quiz 2 problem set | `Q2` | 22 | late March 2026 | Quiz 2 | 3 `public-key` |
| Problem Set 4 | `PS4` | 32 | late April 2026 | End-sem | 1 to 7 and 29 to 32 on 4 `protocols`, 8 to 28 on 5 `quantum` |

That makes 111. Only the Quiz 2 set names its exam, and the others are matched by date. The other pages are `start`, B `basics`, Q `questions` and F `sheet`.

- That exam questions come from the banks is what seniors say. Nothing official says so, and the guide must not present it as a fact.
- The first three banks print the "I DON'T KNOW HOW TO ANSWER THIS QUESTION" rule. It gives 10% of the problem, needs one line saying where you are stuck, and caps the whole problem at 10%. Keep it on the start page.
- The Spring 2027 course document lists a syllabus based on Stallings (DES, AES, Kerberos, IPSec and so on). None of it is in the 2026 banks, which are proof-based and close to Katz and Lindell. Check the new banks before assuming either.

For a new year, put the sources in `src/<year>/`. Start by matching each new question to the 2026 one, since an old solution may fit. `build.mjs` and the two test scripts have 2026 paths and the bank list written into them, so change those first.

## Page openings

Open with a situation the reader already understands, such as sending a friend a message that a stranger can read. Then say what they will do on the page.

- Do not use a course term that has not been explained yet.
- Do not open with a list of prerequisites or a summary of the theory. This opening failed: "A one-way function gives a pseudorandom generator, that gives a pseudorandom function, and that gives an encryption scheme."
- Put links to earlier sections after the situation, and say what each one is needed for.
- Tell the reader that strange section names will be explained later.

## Sections

Every section starts with `### In simple words`, before any definition or question. Explain the theory with everyday examples and very small numbers. Good ones so far are clocks for remainders, an exit poll for sampling, a passbook for the blockchain and gloves in two boxes for entangled qubits.

Reuse these where the idea comes up again, so that the reader meets one picture for one idea.

| Idea | Picture in the guide |
|---|---|
| Kerckhoffs' principle | Every thief knows how the hostel door lock works |
| Security definition | What is the thief allowed to do to the lock? |
| Reduction | A friend who claims he can open any Godrej lock |
| PRF | A huge telephone directory filled in by tossing coins |
| Lost block in counter mode | Skipping one question on an OMR sheet |
| Inverting when P = NP | Twenty questions |
| Product of two groups | Two clocks on one wall |
| Birthday bound | Songs repeating on a phone |
| Merkle–Damgård | The running total on a calculator |
| Merkle tree | A knockout tournament |
| Forging a MAC | Cutting words out of newspapers |
| Timing attack | A number lock that clicks at each right wheel |
| Public key | An open padlock |
| Secret sharing | A line or parabola through the shares |
| Oblivious transfer | A librarian who must not know which book you want |
| MPC | Friends who want their average salary |
| Byzantine agreement | Generals around a city, some of them traitors |
| Proof of work | A lottery for writing the next page of the passbook |
| Qubit | A spinning coin |
| BB84 | Straight and slanted arrows with two kinds of readers |
| Projector | The shadow of a shadow |

Some pictures mislead if pushed too far. Entangled qubits are like gloves only until section 5.5, where Bell's inequality shows the difference. Say so when you use one.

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

The misprints found so far are in Problem Set 4. PS4.13 needs $(1-\delta)n$ where the paper has $(\delta+\epsilon)n$. PS4.15 gives the two gates in an order that is reversed if read as a matrix product. PS4.24 says "Problem 30" for Problem 23.

Most answers follow one of six patterns, which are also the `type` field. Section B.6 explains them.

| Type | What the exam answer must contain |
|---|---|
| `attack` | The queries, what is computed from them, and the probability of winning compared with luck |
| `reduce` | The setup, simulation, view and probability |
| `counter` | A modified object, a proof that it is still secure, and the attack on the construction |
| `count` | A count of keys or outcomes, or a few lines of algebra |
| `compute` | Every step of the arithmetic and a check |
| `explain` | The construction, with a proof that it works and is safe |

### Difficulty

The last field of the `::: q` line is `easy`, `medium` or `hard`. Rate it for somebody who has just read the theory in that section.

- **Easy** needs one idea and a few lines of working.
- **Medium** needs two or three steps, or one of the standard proofs.
- **Hard** has a long proof or a trick that the reader is unlikely to find alone.

Some banks print their own labels. Use your own rating, and add `bank:easy` (or the label it prints) when the two differ. Never write the difficulty as text inside the question, because the page shows it as a separate marker.

Use these as a reference when rating new questions. The 2026 guide has 26 easy, 56 medium and 29 hard.

- **Easy:** PS1.15 (one query breaks a deterministic scheme), PS2.2 (product of two groups), Q2.7 (hashed RSA has no randomness), PS4.25 (powers of 5 modulo 21)
- **Medium:** PS1.10 (the line $ax+b$), PS2.9 (birthday bound), Q2.15 (Shamir over $\F_{19}$), PS4.16 (partial trace of a Bell state)
- **Hard:** PS1.14 (no bit is always hard-core), PS2.12 (key recovery in square-root time), Q2.17 (no two-message protocol for AND), PS4.29 (the ring of six programs)

Problem Set 4 prints labels, and this guide differs from them on 5, 7, 13, 18, 22, 28, 29, 30 and 32.

## Wording

Use Indian English, with lakh and crore for large numbers. Follow the humanize-text skill if it is available.

- **No personified objects.** Write "the result does not depend on the order", not "XOR does not notice the order". Alice, Bob and Eve are people. Standard terms such as "the adversary knows" and "the ciphertext hides the message" are fine.
- **No lists of three for style.** Real sets of three are fine, such as the three Pauli matrices.
- **Few long sentences joined with commas.** Split "X, and Y", "X, while Y" and "X, so Y" when the sentence passes about 20 words. Keep some variety, since splitting everything makes the text choppy.
- No semicolons, em dashes or "iff".
- Do not claim what students find easy or hard unless there is a source.

Search all the source pages for these patterns before saying they are fixed. Keeping them in mind while writing was not enough.

Use an AI-text detector only when asked, and report its scores as they are. In the 2026 guide, two rounds of rewriting moved the flagged share only from 59.5% to 56.7%, so do not keep rewriting to lower the number.

The detector is Anagram, run through the local server from [anagram-extension](https://github.com/Arihant25/anagram-extension). Text never leaves the computer.

1. Check `http://127.0.0.1:8765/health`. If it does not answer, start it with `start-server.cmd` in that repository.
2. POST `{"text": "..."}` to `http://127.0.0.1:8765/score`. The reply has `verdict`, `ai_share` and `parts`. Each part is a start, an end and a label, counted in UTF-16 units. `AG` means AI-generated and `AA` means AI-assisted.
3. Send one section's theory, or one question's `ask` and `idea` together, at a time. Passages need about 50 words.
4. Turn the TeX into plain text first, and leave out tables and game figures.
5. Average the shares weighted by word count. A single question can swing by 30 points after a small edit, so trust only the total.

All 2026 pages take about five minutes. Run it in the background, and show the flagged text beside the new text when reporting.

## Design

- The course colour is Google Calendar's Tomato (`#d50000`). The masthead is red. The sticky bar turns neutral once the masthead has scrolled away, because a red bar distracts while reading.
- In the security-game figures, red marks only the adversary. Do not use red for difficulty or ticks.
- Difficulty is a pill with one, two or three filled bars.
- Ticks are outlined boxes that fill with the ink colour. Do not use a "✓" character.
- The progress bar under the navbar counts the page with every answer open. It must not move when an answer is opened, and it must reach the end even if all of them stay closed.

- The fonts are Archivo for headings, Atkinson Hyperlegible Next for text and Atkinson Hyperlegible Mono for numbers in lists.
- In the source, `\adv` is the adversary and `\red` is the reduction. The other shortcuts are in `macros` in `build.mjs`. They work only inside `$…$`.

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

Commit and push straight to `main`, with a message that starts with `pois:`.
