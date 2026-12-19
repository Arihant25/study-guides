desc: Start page of the POIS 2026 study guide for IIIT Hyderabad (CS8.401, Kannan Srinathan). How the course is examined, what the four question banks cover, and a plan for working through all 111 questions.
lead: This course has no slides. It has four question banks, and they are hard to read. This guide teaches what each question assumes, says in plain words what it wants, and writes out the answer.

It is built from the four problem sets of the Spring 2026 offering, taught by Kannan Srinathan. You do not need to have attended a class or to have done any cryptography. Start with the [[basics]] page.

## How to use it {#use}

Every question has the same parts.

1. The question, with its number in the bank.
2. **In plain words**, which says what is being asked.
3. **Hint**, which names the idea to use. Open it if you are stuck for five minutes.
4. **Answer**, as numbered lines that you could write in the exam. Under many lines there is a **Why** that explains it in more detail.

Try each question on paper before you open the answer. Tick it off when you can write the answer without looking. Your ticks show up on the [[questions|list of all 111 questions]], which also lets you jump to a question by its number.

::: remember
The short lines are what to write. The Why steps are for understanding and do not need to go on the paper.
:::

## What the exams look like {#exams}

The banks came out shortly before each exam in 2026. Students who took the course say the exam questions come from them. Nothing official says so, so treat it as strong advice from seniors.

| Bank | Dated | Before | Questions | Page |
|---|---|---|---|---|
| Problem Set 1 | Jan 2026 | Quiz 1 | 28 | [[encryption]] |
| Problem Set 2 | 24 Feb 2026 | Mid-sem | 29 | [[integrity]] |
| Quiz 2 problem set | late Mar 2026 | Quiz 2 | 22 | [[public-key]] |
| Problem Set 4 | late Apr 2026 | End-sem | 32 | [[protocols]] and [[quantum]] |

Only the Quiz 2 set names its exam. The other three are matched by date.

The Spring 2027 course document gives 30 marks to assignments, 30 to the mid-sem and 40 to the end-sem. It does not mention quizzes, so check the split in the first class.

That document also lists a syllabus based on Stallings, with DES, AES, Kerberos, S/MIME, IPSec and firewalls. **None of those appear in the 2026 banks.** The banks follow a proof-based course instead, close to Katz and Lindell for the first three sets, with Boneh and Shoup and Nielsen and Chuang added for the fourth. This guide covers what the banks ask.

## The "I don't know" rule {#idk}

The first three banks print a marking rule for the exams.

- Each problem is worth 10 points.
- If you cannot solve one, write "I DON'T KNOW HOW TO ANSWER THIS QUESTION" with one line saying exactly which part you are stuck on. You get 10% of that problem.
- A blank answer gets 0. So does the sentence without the one line of explanation.
- Writing it anywhere in a problem caps the **whole problem** at 10%, even if other parts are right.

So use it only when you have nothing for any part. If you can do part (a), write part (a) and leave the sentence out.

## The plan {#plan}

{{plan}}

The time is for a first reading with every question tried on paper. Revision is much faster.

If you have little time, work in this order.

1. **[[B.5]] and [[B.6]].** The games and the six proof patterns. Nothing else pays back as much.
2. **The page for your next exam.** Read the explanations, then do the "Break it" questions first. They are short, and they are the easiest full marks.
3. **The reductions on that page.** Learn one completely, then notice how the others copy it.
4. **The [[sheet]].** Definitions are marks for memory.

::: warn The end-sem covers new ground
Problem Set 4 is almost all new material. About two thirds of it is quantum, which needs only small matrices. Those questions are more mechanical than the rest of the course, so do them even if the earlier pages went badly.
:::

## Two questions with errors in print {#errata}

While solving the banks, two statements in Problem Set 4 turned out to be misprinted. Say so in your answer if they appear in the same form.

- [[PS4.13]] prints a bound that is false. One number in it should be $(1-\delta)n$.
- [[PS4.15]] writes the two gates in an order that, read as maths, gives the reverse circuit.

[[PS4.24]] also refers to "Problem 30" where it means Problem 23.

## In the exam hall {#hall}

1. Decide which of the six kinds the question is. [[B.6]] has the table.
2. Write the definition first, as a game. It earns marks even when the proof does not work out.
3. For an attack, state the queries, the computation and the winning probability.
4. For a reduction, write the four parts, which are setup, simulation, view and probability.
5. For "is it necessarily secure", decide yes or no before writing. If you can undo the wrapper, try a reduction. If the wrapper throws something away or repeats something, look for a counterexample.

Quick checks before you move on.

- Does your attack work with the number of queries the game allows?
- Is your forged message really new?
- Did you prove that the modified object in your counterexample is still secure?
- Do the two challenge messages have the same length?
- Does a quantum state have length 1? Do the probabilities add up to 1?
