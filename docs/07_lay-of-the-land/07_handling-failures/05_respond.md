# Respond: decide what to do next

The robot has noticed that something is wrong. This page is about the next few seconds: how the robot stops safely, how it chooses what to do, and when it should call a person.

## Contents

1. [First make it safe](#first-make-it-safe)
2. [Choose the mildest response that works](#choose-the-mildest-response-that-works)
3. [How many tries are enough](#how-many-tries-are-enough)
4. [Who decides: rules or a model?](#who-decides-rules-or-a-model)
5. [Calling a person](#calling-a-person)
6. [Notes and sources](#notes-and-sources)

## First make it safe

Before the robot decides anything, it must stop making things worse. For most failures this means holding still and keeping hold of the object.

Holding still is not the same as switching off. If the power is cut, some grippers open and drop what they hold. The safety standard for machines, IEC 60204-1, names three ways to stop. The table shows them from the hardest stop to the softest.

| Name | What happens | When it is used |
|---|---|---|
| **Stop category 0** | The power is cut at once | Emergencies |
| **Stop category 1** | The arm brakes first, and then the power is cut | Emergencies, when braking first is safer |
| **Stop category 2** | The arm brakes and holds still with the power on | A pause, while the robot decides what to do |

For a failed grasp or a slipping mug, a pause like category 2 is what you want. The robot still has control, so it can go on when it has decided.

What "safe" means depends on the job. An arm that holds a mug can hold still. An arm that is pouring water must first turn the jug upright, because holding still would keep the water flowing. So write down the safe position for every step before you need it.

Once nothing is getting worse, there is time to choose.

## Choose the mildest response that works

The robot is safe, so it can now pick a response. There are only a few, and they are the same for almost every robot. Here they are from mild to strong:

1. **Try again.** Go back a little and repeat the step.
2. **Fix it, then try again.** Look again with the camera, change the grip, or move something out of the way.
3. **Skip it and carry on.** Put this mug aside, mark it, and take the next one.
4. **Stop and call a person.**

The robot should use the mildest one that is safe. The picture shows the questions that lead to the choice.

![A flow chart that goes from holding still, through three questions, to calling a person, putting the mug aside, skipping it or trying again](../../images/handling-failures/respond/choosing-a-response.svg)

The middle question is the most important one. A step that can be undone, or safely repeated, can be tried again without a person. A step that cannot be undone must never be repeated automatically. If the gripper dropped a mug, trying again could mean moving the arm through broken pieces.

Skipping is used less often than it should be. One bad mug should not stop the other 999. But skipping must leave a mark, such as a line in a report or a separate place on the table. Otherwise the skipped mug becomes a silent failure.

The last question in the picture is how many tries are left. The next section gives that a number.

## How many tries are enough

Trying again is the most common response, so it needs a limit. Without one, a robot can repeat the same mistake all night.

The first extra try helps a lot, and each one after it helps less. Suppose one grasp works 70 % of the time. Two tries bring that to 91.0 %, and three bring it to 97.3 %. The page on state machines has [the sum and a chart](../../06_programming-techniques/08_decisions-and-task-logic/02_most-used/01_finite-state-machines.md#adding-a-counter-for-retries).

That sum is true only if each try is a fresh chance. Often it is not. If the mug is lying on its side, the same grasp fails every time. So change something before each new try: take a new picture, or come from another side. Two or three tries are a common limit.

There is one number to follow here. The **recovery rate** is the share of noticed failures that the robot fixed without a person. In our shift, the robot noticed 48 failures and fixed 40 of them, so its recovery rate is 83 %.

It also helps to count failures across mugs, and not only for each mug. If five mugs in a row need a second try, something bigger is wrong, such as a camera that has moved. The robot should then stop and say so, even if every mug worked in the end.

All these choices have to be made by some part of the program. The next section asks what kind of part that should be.

## Who decides: rules or a model?

The choice between trying again, skipping and stopping can be written as fixed rules, or it can be left to a trained model.

For most robots, use fixed rules for this decision. There are only a few choices, so the rules are short. Anybody can read them and see why the robot stopped. They also do the same thing every time, so they can be tested. A trained model can choose badly in a situation it has never seen, and that is exactly the kind of situation a failure creates.

The cost of rules is that somebody has to think of each case. So always add one last rule: if nothing else fits, stop and call a person.

Models still have a place around the rules. A model can notice the failure, as the last page showed. A model can also do the recovery move itself, such as a difficult second grasp. The rules decide whether that move is allowed to run.

Two ways of writing these rules are common. A **state machine** lists the situations the robot can be in and what leads from one to the next. A **behaviour tree** lists steps, together with what to try when a step fails. The second is easier to extend, and the page on behaviour trees shows [how to add a recovery](../../06_programming-techniques/08_decisions-and-task-logic/02_most-used/02_behaviour-trees.md#adding-a-recovery).

Whichever you use, the last rule needs a person. The next section is about doing that well.

## Calling a person

Calling a person is a normal response, and it needs a design like every other part. The person may be in another room, or busy with something else.

The robot should first reach a safe position and only then ask for help. It must never wait in the middle of a step, because the wait could be long.

A good message answers four questions:

- What happened, and to which object?
- What is the robot doing now?
- What does it need from you?
- What does the scene look like? A photo answers this fastest.

"Error 47" answers none of them. "Slot 4 is blocked. I am holding a mug and waiting above the tray. Please clear slot 4 and press Continue" answers the first three.

Decide also what happens when nobody comes. After a set time, the message should go to a second person. Until then, the robot stays where it is safe.

The robot can now deal with a failure from start to end. The next page puts numbers on how well it does that.

## Notes and sources

- [Stop categories](https://www.lenze.com/en-de/go/akb/200502242/1) are explained by Lenze, a maker of motor drives. The standard itself has to be bought.
- [When a step fails](../../03_frameworks/04_one-arm-training/07_case-study/v1_place-glass.md#11-when-a-step-fails) is a full table of failures and responses for one real design, a robot that puts glasses on a rack.

← [Notice](04_notice.md) · [Measure](06_measure.md) →
