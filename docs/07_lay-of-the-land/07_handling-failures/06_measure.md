# Measure: the numbers that people use

A team that runs a website watches numbers such as response time and P99. A team that runs robots has its own numbers. This page explains the ones you will meet most often, and it works each one out from the same shift of 1,000 mugs.

## Contents

1. [The example shift](#the-example-shift)
2. [How often does the job work?](#how-often-does-the-job-work)
3. [How well does the robot handle failures?](#how-well-does-the-robot-handle-failures)
4. [How often does a person have to help?](#how-often-does-a-person-have-to-help)
5. [How much of the time is it working?](#how-much-of-the-time-is-it-working)
6. [How fast is it, and how slow is a bad mug?](#how-fast-is-it-and-how-slow-is-a-bad-mug)
7. [Which numbers to start with](#which-numbers-to-start-with)
8. [Notes and sources](#notes-and-sources)

## The example shift

Every number on this page comes from one made-up shift, so that you can check each sum yourself. The arm works for 8 hours and tries 1,000 mugs. 950 of them go right on the first try, and 50 fail.

The picture shows what happened to those 50.

![A bar of 50 failures split into 40 fixed by the robot, 8 that needed a person and 2 that were never noticed](../../images/handling-failures/measure/where-the-failures-went.svg)

The robot noticed 48 failures. It fixed 40 of them itself, and a person had to help with 8. The last 2 were silent: those mugs ended up in the wrong slot, and nothing noticed. The checks also raised 12 false alarms on good mugs.

The first thing anybody asks is how often the job works, so we start there.

## How often does the job work?

The **success rate** is the share of tries that end well. There are two versions, and the difference between them matters.

- The **first-try success rate** counts only mugs that went right without any recovery: 950 out of 1,000, or 95 %.
- The **final success rate** also counts the mugs that the robot fixed itself: 990 out of 1,000, or 99 %.

When somebody quotes a success rate, ask which one it is. Also ask what counts as one try, and how many tries there were. A rate of 95 % from 20 tries says much less than 95 % from 1,000 tries.

The gap between the two versions comes from handling failures well. The next section measures that directly.

## How well does the robot handle failures?

The final rate is better than the first-try rate because the robot noticed failures and fixed them. The table gives one number for each part of that. The first three were explained on the pages about [noticing](04_notice.md#missed-failures-and-false-alarms) and [responding](05_respond.md#how-many-tries-are-enough).

| Number | The question it answers | In our shift |
|---|---|---|
| Detection rate | How many failures were noticed? | 48 of 50 = 96 % |
| False alarm rate | How many good mugs raised an alarm? | 12 of 950 = 1.3 % |
| Recovery rate | How many noticed failures did the robot fix alone? | 40 of 48 = 83 % |
| Silent failures | How many bad results left the robot unnoticed? | 2 of 1,000 = 0.2 % |

Look at the last row first. The other numbers cost time, but a silent failure reaches whoever uses the tray next.

The recovery rate leaves a gap of 8 mugs. The next section looks at those, because they needed a person.

## How often does a person have to help?

This number decides how many robots one person can look after. If a robot needs help every ten minutes, it has not saved much work.

It is usually given as an average between two calls for help. In our shift, 8 calls in 1,000 mugs make **125 mugs between interventions**. An **intervention** is any time a person has to step in.

The number has many names, and no single standard defines it. You may see *mean time between interventions*, or *mean picks between interventions*. The warehouse robot company Exotec calls its version *mean missions before intervention*. So always ask what was counted.

It is also a number that companies often leave out. When this book's authors looked in 2026, [no maker of humanoid robots had published it for a customer site](../../03_frameworks/08_frontier/06_what-is-coming.md).

Each call for help also stops the robot for a while. The next section counts that lost time.

## How much of the time is it working?

A robot that is waiting for help is not placing mugs. Factories have measured this for all kinds of machines for a long time, and the same three numbers are used for robots.

- **MTBF**, or mean time between failures, is the working time divided by the number of failures that stopped the machine. Our robot worked for 456 minutes and stopped 8 times, so its MTBF is 57 minutes.
- **MTTR**, or mean time to repair, is the average time until it works again. In our shift each stop took 3 minutes.
- **Availability** is the share of the planned time when the machine could work. It is MTBF ÷ (MTBF + MTTR). For us that is 57 ÷ 60, or 95 %.

The last sum shows that there are two ways to improve. You can make stops rarer, or you can make them shorter. A clear message with a photo makes them shorter, and it is often the easier of the two.

Be careful with MTBF figures in a brochure. Arm makers quote very large numbers, such as 40,000 to 100,000 hours for arms made by FANUC. That is about the arm's own parts breaking. It says nothing about a gripper that misses a mug. The MTBF of your whole robot cell will be far lower, and it is the one that you will live with.

Availability tells you whether the robot was working, but not how fast. That is the next section.

## How fast is it, and how slow is a bad mug?

A robot that never stops can still be too slow. Two numbers describe its speed.

- **Cycle time** is the time for one mug. Our average is 27 seconds.
- **Throughput** is the number of good mugs in an hour. We get 990 good mugs in 8 hours, or about 124 per hour. Warehouses call this *units per hour*, or UPH.

The average hides something, just as it does for a website. The picture shows the time that each of the 1,000 mugs took.

![A chart of the time for each mug, with most mugs near 26 seconds, a small group near 53 seconds, and lines for P50, the average and P99](../../images/handling-failures/measure/slow-mugs.svg)

**P50** is the time that half of the mugs beat, and it is 26 seconds here. **P99** is the time that 99 % of the mugs beat, and it is 56 seconds. So the slowest mugs take about twice as long, because the robot had to try them again. If another machine is waiting for each mug, then P99 matters more to it than the average does.

Amazon's storage robot shows this with real numbers. A direct placement that worked took 10.87 seconds on average. One where the item had to stay in the gripper took 18.24 seconds. The robot averaged 224 units per hour in March 2025, against 243 for people doing the same work.

Factories often combine all of this in one number called **OEE**, or overall equipment effectiveness. It multiplies three shares:

| Part | What it asks | In our shift |
|---|---|---|
| Availability | Was it working? | 456 of 480 minutes = 95 % |
| Performance | Was it as fast as it can be? | 25 s at best against 27.36 s = 91.4 % |
| Quality | Were the results good? | 990 of 1,000 = 99 % |

Our OEE is 0.95 × 0.914 × 0.99, or about 86 %. Many teams quote 85 % as a very good score, but it is an old rule of thumb and not a law. Use OEE to see which of the three parts is losing the most. Do not use it to compare two different robots.

That is a lot of numbers for a new project. The last section says which ones to begin with.

## Which numbers to start with

You do not need all of these on the first day. Four of them cover most of what you need to know:

1. **First-try success rate**, to see how well prevention works.
2. **Silent failures**, to see what your checks miss. You can only find these by looking at the results yourself, for example by checking every tray for one day.
3. **Mugs between interventions**, to see how much the robot still depends on people.
4. **P99 cycle time**, to see what failures cost in time.

Add availability and OEE when the robot works beside other machines in a factory, because the people there already use them.

A number shows that there is a problem, but it does not say what causes it. The next page is about finding the cause and removing it.

## Notes and sources

- [Stow: Robotic Packing of Items into Fabric Pods](https://arxiv.org/html/2505.04572v1) is Amazon's paper. The times are in Table II, and the rates are in the section on stow rate.
- [KPIs for warehouse robots](https://www.exotec.com/?p=58262) (Exotec) explains mean missions before intervention.
- [Mean time to repair](https://www.ibm.com/think/topics/mttr) and [overall equipment effectiveness](https://www.ibm.com/think/topics/oee) are explained by IBM.
- [Overall equipment effectiveness](https://roboflow.com/blog/overall-equipment-effectiveness) (Roboflow, 2026) says where the 85 % figure comes from.
- [When Automation Fails, is the Robot to Blame?](https://formic.co/resources/articles/when-automation-fails-is-the-robot-to-blame) (Formic, 2022) quotes the FANUC range.

← [Respond](05_respond.md) · [Learn](07_learn.md) →
