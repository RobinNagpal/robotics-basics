# The six solutions side by side

## 1. Introduction

This page is the scoreboard for the six solutions in this book. It answers one
question. On the same queue of tables, under the same clock, how much did each
solution clear, and how many glasses did it break? It also says how far each one
fell short of the best possible result. Come back to it whenever another page
says one solution did better than another.

Every number here comes from a solution's own `results.json`, or from the file of
per-table rows beside it, `results-tables.json`. The project's own comparison is
[`results/README.md`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/results/README.md).
[The examiner](01_the-problem/02_the-examiner.md) explains the queue, the clock
and every column. This page does not explain them again. The next section gives
the scores.

## Contents

1. [Introduction](#1-introduction)
2. [The card of six](#2-the-card-of-six)
3. [The same tables for every row](#3-the-same-tables-for-every-row)
4. [How far short of perfect play](#4-how-far-short-of-perfect-play)
5. [Three columns that mislead](#5-three-columns-that-mislead)
6. [The six films, all of the same five tables](#6-the-six-films-all-of-the-same-five-tables)
7. [Problem 3 against problem 4](#7-problem-3-against-problem-4)
8. [What to try next](#8-what-to-try-next)
9. [Questions and answers](#9-questions-and-answers)

## 2. The card of six

This section holds the main table, and everything after it refers back here.

Each solution walked the same held-out queue three times. Each row is one
solution. Each number is the middle of its three walks, and the brackets give the
lowest and the highest walk. Read **tables separated** and **glasses freed**
first, because they are the work done. Read **glasses broken** next, because a
broken glass is the one failure the cell cannot undo.

| | tables attempted | tables separated | failed by a topple | glasses freed | pickable share | glasses broken | said done while crowded | arm seconds per separated table | thinking per answer |
|---|---|---|---|---|---|---|---|---|---|
| [1 one fixed nudge](03_one-fixed-nudge/01_what-is-different.md) ([file](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/01-one-fixed-nudge/results.json)) | 26 | 10 | 0 | +25 | **0.627** | 0 | 14 | 43.6 | 15 ms |
| [2 geometry ranked](04_geometry-generates-a-model-ranks/01_what-is-different.md) ([file](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/02-geometry-ranked/results.json)) | 25 | 7 | 0 | +19 | 0.582 | 0 | 17 | 41.7 | 15 ms |
| [3 imitation, ACT](05_imitation-from-demonstrations/01_what-is-different.md) ([file](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/03-imitation-from-demonstrations/results.json)) | 14 (9–36) | **0** (0–2) | 1 | **−1** (−2 to +3) | **0.359** (0.303–0.423) | 1 | 9 (6–33) | — | 21 ms |
| [4 a world model](06_a-world-model-then-plan-with-it/01_what-is-different.md) ([file](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/04-a-world-model/results.json)) | 39 (38–45) | **14** (12–15) | **5** (2–6) | **+33** (+32 to +42) | 0.550 (0.514–0.639) | **5** (2–6) | 22 (20–24) | **25.3** (23.9–28.3) | **11 ms** |
| [5 SmolVLA as it downloads](07_a-foundation-model-as-it-downloads/01_what-is-different.md) ([file](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/05-smolvla-as-it-downloads/results.json)) | 11 | 1 (0–1) | 0 | +2 (0 to +2) | 0.439 (0.400–0.450) | 0 | 9 (8–10) | — | 280 ms |
| [6 SmolVLA fine-tuned](08_the-same-model-fine-tuned-here/01_what-is-different.md) ([file](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/06-smolvla-fine-tuned/results.json)) | 11 (10–13) | **0** | 0 (0–1) | 0 | 0.405 (0.347–0.415) | 0 (0–1) | 9 (9–11) | — | **282 ms** |

ACT stands for Action Chunking with Transformers. SmolVLA is a small
vision-language-action model, a model that sees a picture and answers with a
movement. Bold marks the best or the worst value in a column. A dash means the solution's file
gives no such average. Solutions 1 and 2 have no
brackets. They choose nothing at random, so their three walks are the same table
for table.

Three things stand out. The world model separates the most tables and frees the
most glasses. It also breaks the most glasses. The three solutions that answer
from a picture break almost nothing, but between them they free one glass.
[Why the learned ones failed](02_what-every-solution-had-to-add/02_why-the-learned-ones-failed.md)
explains that second result.

The card has a flaw. Each row was scored on a different number of tables. The
next section asks what the rows look like on the same tables.

## 3. The same tables for every row

The card above credits the world model with 39 tables and solution 6 with 11.
Those are not the same tables, so this section cuts every walk to the same first
tables of the queue.

The queue is always walked in order. So the first ten tables of one walk are the
first ten tables of every walk. The first table below counts the ten tables that
all six solutions reached. The last row is perfect play, which the next section
explains. Brackets are the lowest and highest of three walks, as before.

| the first ten tables | tables separated | glasses freed | pickable share | glasses broken |
|---|---|---|---|---|
| 1 one fixed nudge | 5 | +11 | 0.703 | 0 |
| 2 geometry ranked | 5 | +10 | 0.676 | 0 |
| 3 imitation, ACT | 0 (0–2) | 0 (−2 to +4) | 0.351 | 1 |
| 4 a world model | 6 (5–6) | +12 (+11 to +13) | 0.730 | 0 (0–1) |
| 5 SmolVLA as it downloads | 1 (0–1) | +2 (0 to +2) | 0.459 | 0 |
| 6 SmolVLA fine-tuned | 0 | 0 | 0.405 | 0 (0–1) |
| perfect play | 8 | +16 | 0.838 | 0 |

One walk of solution 3 stopped after nine tables, so that walk counts nine.

The second table counts the first 26 tables. Only solutions 1 and 4 reached all
26 in every walk. Solution 2 reached 25, so its row is its whole card.

| the first 26 tables | tables separated | glasses freed | pickable share | glasses broken |
|---|---|---|---|---|
| 1 one fixed nudge | 10 | +25 | 0.627 | 0 |
| 2 geometry ranked | 7 of the 25 it reached | +19 | 0.582 | 0 |
| 4 a world model | 10 | +24 (+22 to +29) | 0.578 | 2 (1–3) |
| perfect play | 16 | +40 | 0.775 | 0 |

On the first ten tables the three leading solutions are close. On the first 26,
the world model and the fixed nudge are level. Each separates 10 tables. The world
model frees 24 glasses to the nudge's 25, and breaks 2 where the nudge breaks 0.

So the world model does not lead by choosing better pushes. It leads on the
clock. A separated table costs it about 25 arm seconds. It costs the fixed nudge
about 44. So the world model reaches 39 tables in the same fifteen minutes.
[What the repairs bought](06_a-world-model-then-plan-with-it/02_what-the-repairs-bought.md)
explains why it also breaks more glasses.

These rows say how the solutions compare with each other. The next section asks
how they compare with the best that was possible.

## 4. How far short of perfect play

The tables above compare the solutions with each other. This section compares
each one with the best result its tables allowed.

**Perfect play** is the queue with the arm taken away. The chooser is given the
true positions of the glasses. Every push lands exactly where it aims. There is
no clock. What comes back belongs to the tables, not to any solution. So it is
the one measurement allowed on the held-out tables. On all fifty tables, the
printed rule separates 34 of them, in 86 pushes. The file is
[`results/ceiling.json`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/results/ceiling.json).

The queue is walked in order, so each row can be set against perfect play on the
same first tables it reached. In the table below, each "ceiling" column is perfect
play on that row's own tables.

| | tables separated | the ceiling | pickable share | the ceiling |
|---|---|---|---|---|
| 1 one fixed nudge | 10 of 26 | 16 | 0.627 | 0.775 |
| 2 geometry ranked | 7 of 25 | 15 | 0.582 | 0.765 |
| 3 imitation, ACT | 0 of 14 | 10 | 0.359 | 0.788 |
| 4 a world model | 14 of 39 | 26 | 0.550 | 0.813 |
| 5 SmolVLA as it downloads | 1 of 11 | 9 | 0.439 | 0.850 |
| 6 SmolVLA fine-tuned | 0 of 11 | 9 | 0.405 | 0.850 |

The two leading rows reach between a half and five eighths of the ceiling on
tables. On the share they reach about three quarters to four fifths of it. So the
task is neither solved nor impossible.

The ceiling has no clock. So no solution could reach it inside fifteen arm
minutes, even with perfect pushes.

Perfect play was also run with the fitted trees of solution 2 choosing instead of
the printed rule. They separate 29 tables, in 110 pushes. The file is
[`results/ceiling-ranked.json`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/results/ceiling-ranked.json).
So the ranking is worse even when nothing can go wrong. [Solution 2's
chapter](04_geometry-generates-a-model-ranks/01_what-is-different.md) explains
why.

Several columns above can be read the wrong way. The next section names three of
them.

## 5. Three columns that mislead

The sections above read the columns together. This section shows three columns
that say the wrong thing when read alone.

**Tables attempted is not a score.** A solution that says "done" at once on every
table reaches the most tables. Solution 6 reaches 11 and the world model 39, and
neither number says which is better. Read it beside tables separated.

**The pickable share has a different denominator in every row.** The share is
taken out of the glasses on the tables a row reached. A row that reached more
tables is scored over more glasses. On the card the world model's share is 0.550
and the fixed nudge's is 0.627. On the 26 tables they share, it is 0.578 against
0.627. So part of the gap on the card comes from the 13 extra tables, and not from
how well the world model pushes. [The same tables for every
row](#3-the-same-tables-for-every-row) removes this problem.

**Zero broken, and a share, from a solution that did no work.** Four rows break
no glass. Solutions 1 and 2 do this while separating 10 and 7 tables. Solutions 5
and 6 do it while freeing 2 glasses and 0. That makes them harmless, not safe.
The share has the same trap, as
[the share needs a baseline](01_the-problem/02_the-examiner.md#6-the-share-needs-a-baseline)
explains. Solution 6 scores 0.405 and freed no glass, so all of its share was
there at the start. So always read the share beside glasses freed.

A total over many tables hides what one table looks like. The next section shows
single tables on film.

## 6. The six films, all of the same five tables

This section shows each solution on the same five tables, so you can see what
the columns above hide.

Every film starts at table 10001 and goes on to tables 10002 to 10005. At the
end of each table, the film prints what that table cost and how it ended. The
first table was chosen by a rule. All six solutions had to reach
it, so it is inside the first ten. Something had to happen on it. On most of the
first ten, the fixed nudge looks round the table, finds no push it trusts, and
says it is done. Table 10001 is the first that passes both tests. It holds four
glasses, and two of them have room at the start.

In each film, the corner shows the last picture from the wrist camera. That is
everything the solution knew when it chose its next answer. The films have no
sound. Each solution's own chapter shows its film as a player.

In the table below, each row is one film, and the counts are for table 10001
only. "Answers" counts every move the
solution asked for. "Pushes" counts the answers that came down low enough to touch
a glass. "Arm seconds" is the arm time the film covers. These numbers are from
[`results/README.md`](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/04-clear-the-table/results/README.md),
except solution 6's row. Solution 6 was filmed again in a new run, so its row is
read from that film. The earlier run gave 17 answers in 56 arm seconds, with the
same ending.

| | film | answers | of them pushes | arm seconds | how it ends |
|---|---|---|---|---|---|
| 1 one fixed nudge | [107 s](https://docs.dodao.io/videos/clearing-the-table/01-one-fixed-nudge-5-tables.mp4) | 26 | 3 | 28 | separated |
| 2 geometry ranked | [129 s](https://docs.dodao.io/videos/clearing-the-table/02-geometry-ranked-5-tables.mp4) | 32 | 5 | 35 | separated |
| 3 imitation, ACT | [44 s](https://docs.dodao.io/videos/clearing-the-table/03-imitation-from-demonstrations-5-tables.mp4) | 9 | 0 | 9 | said done, nothing freed |
| 4 a world model | [67 s](https://docs.dodao.io/videos/clearing-the-table/04-a-world-model-5-tables.mp4) | 20 | 1 | 22 | separated |
| 5 SmolVLA as it downloads | [406 s](https://docs.dodao.io/videos/clearing-the-table/05-smolvla-as-it-downloads-5-tables.mp4) | 16 | 0 | 71 | said done, nothing freed |
| 6 SmolVLA fine-tuned | [217 s](https://docs.dodao.io/videos/clearing-the-table/06-smolvla-fine-tuned-5-tables.mp4) | 19 | 1 | 61 | said done, nothing freed |

Read down the pushes column. The three solutions that separate this table are the
three that push. None of them pushes much. The world model needs one push, the
fixed nudge three, and the ranked chooser five. Every other answer in those films
moves the arm only to look.

The three that free nothing give 9, 16 and 19 answers. Between them they push
once. They cross the table high above the glasses and then say, wrongly, that the
table needs nothing more. They do no harm, but they do not shove a crowded glass
either.

A film is a fresh run, not a recording of a scored walk. Solutions 1 and 2 always
answer the same way, so their films show exactly what was scored. The other four
are one run each. On this table they are steady. The world model separated it in
all three scored walks. Both SmolVLA solutions left it as they found it in all
three. Solution 3 is the exception. In one of its three walks it took the table
from two glasses with room to none.

The films and the card both describe problem 4 alone. The next section asks how
the same six did on problem 3.

## 7. Problem 3 against problem 4

The sections above stay inside this book. This section sets each solution beside
its own result in [the previous book's
scoreboard](../09_pushing-the-glasses-apart/11_the-results.md#2-the-results).

The two tests are not marked the same way. Problem 3 gives 50 tables and a budget
of pushes. Problem 4 gives a clocked queue, so each row reached a different number of
tables. So compare the order of the rows and the kind of failure, not the size of
the numbers. In the table below, the first two columns are problem 3 and the last
two are problem 4.

| | problem 3: tables done, of 50 | problem 3: glasses toppled | problem 4: tables separated | problem 4: glasses broken |
|---|---|---|---|---|
| 1 one fixed nudge | 14 | 1 | 10 of 26 | 0 |
| 2 geometry ranked | 14 | 1 | 7 of 25 | 0 |
| 3 imitation, ACT | 2 | 12 | 0 of 14 | 1 |
| 4 a world model | 20 | 20 | 14 of 39 | 5 |
| 5 SmolVLA as it downloads | 1 | 12 | 1 of 11 | 0 |
| 6 SmolVLA fine-tuned | 1 | 40 | 0 of 11 | 0 |

Four things carry over or change.

- **The world model leads in both.** It separates the most tables, and it breaks
  the most glasses.
- **The ranked chooser fell behind the printed rule.** In problem 3 the two did
  exactly the same. Here the ranking separates 7 tables to the rule's 10. [Solution
  2's chapter](04_geometry-generates-a-model-ranks/01_what-is-different.md) says
  why.
- **The picture solutions stopped breaking glasses.** In problem 3 they toppled
  12, 12 and 40. Here they break 1, 0 and 0. The cause is the shared clearance
  check in [what fixed them and what did
  not](02_what-every-solution-had-to-add/03_what-fixed-them-and-what-did-not.md).
- **They still do not do the task.** In problem 3 they acted and broke glasses.
  Here they are nearly harmless, but they free almost nothing.

The scoreboard says where the work stands. The last section says what the project
would try next.

## 8. What to try next

The comparison above leaves clear gaps. This section lists the next steps the
project names in [everything it tried to make problem 4 work
better](https://github.com/RobinNagpal/robot-arm-projects/blob/main/v5-pick-glasses/docs/04-clear-the-table/improving-the-results.md).
Nobody has written the code for any of them yet. They are in order of how much
evidence supports them.

1. **A geometric account of toppling, for the world model.** Its broken glasses
   are always the glass it pushed, not a neighbour. Its fitted chance of a topple
   is good on random pushes and poor on the pushes its search picks. The step is
   to refuse a push whose contact point is too high for that glass's measured
   foot and height. That replaces a learned chance with arithmetic the project
   already has.
2. **Fit the ranking trees on this problem's own tables.** The trees were fitted
   on tables where every glass with room had been taken away. Here those glasses
   stay. The test is cheap and has no noise. In perfect play a refitted ranking
   must reach the printed rule's 34 tables.
3. **Collect demonstrations only on crowded tables.** More tables bring more looks
   as well as more pushes. Collecting only where a push is needed raises the share
   of pushes in the data. The expected gain is small.
4. **Average repeated readings in the learned solutions.** The geometry solutions
   already do this, and it lowers the camera's error. The expected gain is small.
5. **Choose the push direction by arithmetic, as a new solution.** Inside the
   imitation solution this would stop it from being a test of copying. So it must
   be built as a separate solution.
6. **Give the path-drawing network a short history.** Adding history to the
   imitation solution's other network improved it. The path network still sees
   only one picture.

The first step has the most evidence. The second is the cheapest to settle,
because it needs no arm time. The questions below answer the common questions
about this page in short.

## 9. Questions and answers

This section answers common questions about the results. Each answer is short
and links to the place that explains it in full.

### If the world model ties the fixed nudge on the tables they share, why is it said to lead?

Because the score is set by a clock, and the world model is faster. So it
reaches more tables and separates more. [The same tables for every
row](#3-the-same-tables-for-every-row) shows the tie and the gap.

### Why is perfect play allowed to use the held-out tables?

It scores no solution. It takes the arm and the clock away and gives the true
positions. So what it measures belongs to the tables. [How far short of perfect
play](#4-how-far-short-of-perfect-play) gives its numbers.

### Could a solution ever reach the ceiling?

Not inside the budget. Perfect play has no clock, and the fifteen arm minutes are
exactly what it removes. The ceiling says what the tables allow, not what the
queue allows. [How far short of perfect play](#4-how-far-short-of-perfect-play)
says this too.

### Which column should I read first?

Read tables separated and glasses freed together. Then read glasses broken.
Tables attempted and the share alone can mislead. [Three columns that
mislead](#5-three-columns-that-mislead) shows how.

← [The same model, fine-tuned here — questions and answers](08_the-same-model-fine-tuned-here/02_questions-and-answers.md)
