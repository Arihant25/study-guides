desc: Start page of the POIS 2026 study guide for IIIT Hyderabad (CS8.401, Kannan Srinathan). How the course is examined, with a plan for working through all 111 questions.
lead: This course has no slides. It has four question banks, and they are hard to read. In this guide you get the theory behind each question along with the full answer, all in plain words.

It is built from the four problem sets of the Spring 2026 offering, taught by Kannan Srinathan. You need not have attended a single class, and you need no background in security. The maths goes a little beyond class 11, and the [[basics]] page starts by revising that much. So read that page first.

## How to use it {#use}

Every section begins with a part called **In simple words**. It explains the theory with small numbers and everyday examples, so read it before you try the questions below it.

Every question is marked easy, medium or hard. If the subject is new to you, do the easy ones in a section first. Leave the hard ones for a second round.

Every question has the same parts.

1. The question, with its number in the bank.
2. **In plain words**, where you can read what is being asked.
3. **Hint**, which names the idea to use. Open it if you are stuck for five minutes.
4. **Solution in simple words**, which explains why the answer is what it is, usually with a small example.
5. **Exam answer**, as numbered lines in the formal language that the examiner expects. Under many lines there is a **Why** that explains it in more detail.

Do not mug up the exam answers. If you have understood the solution in simple words, you can write the formal lines yourself. Open the exam answer only to check. Try each question on paper before you open the exam answer. Tick it off when you can write the answer without looking. Your ticks show up on the [[questions|list of all 111 questions]]. You can also jump to a question by its number there.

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

That document also lists a syllabus based on Stallings, with DES, AES, Kerberos, S/MIME, IPSec and firewalls. **None of those appear in the 2026 banks.** The banks follow a proof-based course instead, close to Katz and Lindell for the first three sets, with Boneh and Shoup and Nielsen and Chuang added for the fourth. This guide follows the banks.

## The "I don't know" rule {#idk}

The first three banks print a marking rule for the exams.

- Each problem is worth 10 points.
- If you cannot solve one, write "I DON'T KNOW HOW TO ANSWER THIS QUESTION" with one line saying exactly which part you are stuck on. You get 10% of that problem.
- A blank answer gets 0. So does the sentence without the one line of explanation.
- Writing it anywhere in a problem caps the **whole problem** at 10%, even if other parts are right.

So use it only when you have nothing for any part. If you can do part (a), write part (a) and leave the sentence out.

## The plan {#plan}

{{plan}}

The time is for a first reading in which you try every question on paper. When you come back to revise, you will need far less.

If the exam is close and you cannot do everything, go in this order.

1. **[[B.5]] and [[B.6]].** They teach the games and the six proof patterns, which come back in almost every question.
2. **The page for your next exam.** Read the parts called "In simple words" and then do the easy questions. They are short and you can get full marks in them.
3. **The reductions on that page.** Once you have understood one of them completely, you will see that the others follow the same steps.
4. **The [[sheet]].** Questions often begin by asking for a definition, so keep these ready.

::: warn The end-sem covers new ground
Problem Set 4 is almost all new material, and about two thirds of it is quantum. That part needs only small matrices and is more mechanical than the rest of the course. Do it even if the earlier pages went badly for you.
:::

## Two questions with errors in print {#errata}

While solving the banks, two statements in Problem Set 4 turned out to be misprinted. Say so in your answer if they appear in the same form.

- [[PS4.13]] prints a bound that is false. One number in it should be $(1-\delta)n$.
- [[PS4.15]] writes the two gates in an order that, read as maths, gives the reverse circuit.

[[PS4.24]] also refers to "Problem 30" where it means Problem 23.

## In the exam hall {#hall}

1. Find out which of the six kinds the question is. The table in [[B.6]] lists them.
2. Write the definition first, as a game. It can earn marks even if your proof does not work out afterwards.
3. If you are asked for an attack, write down the adversary's queries and what it computes from the answers. Then give the probability that it wins.
4. If you need a reduction, write its four parts, which are setup, simulation, view and probability.
5. If the question is "is it necessarily secure", settle on yes or no before you start writing. When you can undo the change that was made to the scheme, try a reduction. When the change throws something away or repeats something, look for a counterexample.

Before you go to the next question, check these.

- Does your attack work with the number of queries the game allows?
- Is your forged message really new?
- Did you prove that the modified object in your counterexample is still secure?
- Do the two challenge messages have the same length?
- Does a quantum state have length 1? Do the probabilities add up to 1?
