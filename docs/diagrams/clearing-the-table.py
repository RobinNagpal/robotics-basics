"""Diagrams for the clearing-the-table book: problem 4 of the glasses cell.

Five pictures, one idea each. They are drawn in the style of the
pushing-the-glasses-apart diagrams and borrow that folder's colours and
helpers, so that the two books look like one library.

Every number drawn comes from a file committed in the robot-arm-projects
repository, at ``~/projects/robot-arm-projects`` on this machine. Paths below
are relative to ``v5-pick-glasses/`` there. Problem 4's code imports MuJoCo,
which this repository's environment does not carry, so the numbers are
copied in here with their source named beside each one, and not imported.

Run from ``code/``:

    pixi run python ../docs/diagrams/clearing-the-table.py
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent / "pushing-the-glasses-apart"))

from diagram_style import (  # noqa: E402
    GLASS,
    GOOD,
    INK,
    LABEL_SIZE,
    MUTED,
    NOTE_SIZE,
    PAPER,
    TITLE_SIZE,
    WARN,
    bare,
    glass_from_the_side,
    new,
)
from matplotlib.patches import Circle, FancyArrowPatch, Polygon, Rectangle  # noqa: E402

import matplotlib.pyplot as plt  # noqa: E402

IMAGES = Path(__file__).resolve().parents[1] / "images" / "clearing-the-table"


def save(figure, folder: str, name: str) -> None:
    out = IMAGES / folder
    out.mkdir(parents=True, exist_ok=True)
    figure.savefig(out / name, dpi=150, bbox_inches="tight", facecolor=PAPER)
    plt.close(figure)
    print(f"wrote docs/images/clearing-the-table/{folder}/{name}")


# --------------------------------------------------------------------------- #
# The cell, in millimetres.
# --------------------------------------------------------------------------- #

# src/work_cell/work_cell/rack/layout.py GLASS_ZONE: x from, x to, y from, y to.
GLASS_ZONE = (320.0, 640.0, -440.0, -80.0)
# src/work_cell/work_cell/table/layout.py ROBOT_BASE (x, y).
ROBOT_BASE = (0.0, 0.0)

# The eight stands the wrist camera looks from: (x mm, y mm, heading radians).
# Printed by ``tour.survey()`` in 04-clear-the-table/01-one-fixed-nudge/tour.py,
# run at robot-arm-projects HEAD from 04-clear-the-table with its own pixi
# environment. tour.py says why there are eight: twelve bearings are tried and
# eight of them survive the arm's reach band. Its docstring also gives the
# cost: "Walking all eight is about six seconds of arm time, and about eight
# from where a table starts."
STANDS = (
    (740.528, -109.584, -2.617994),
    (630.416, 0.528, -2.094395),
    (480.000, 40.832, -1.570796),
    (329.584, 0.528, -1.047198),
    (179.168, -260.000, 0.000000),
    (150.190, -450.416, 0.523599),
    (329.584, -520.528, 1.047198),
    (480.000, -560.832, 1.570796),
)

# Where the wrist camera sits and how it points.
# 04-clear-the-table/bench/wrist.py: CAMERA_BACK and CAMERA_UP (printed
# values), CAMERA_PITCH_DEG, and WRIST_VIEW_FOVY_DEG (the same angle as
# problem 3's overhead view).
CAMERA_BACK = 216.218
CAMERA_UP = 113.987
CAMERA_PITCH_DEG = 45.0
FOVY_DEG = 51.7166
# tour.py WELL_INSIDE = 1 - SURVEY_OVERLAP, with SURVEY_OVERLAP = 0.35 from
# src/work_cell/work_cell/arm/dimensions.py.
WELL_INSIDE = 0.65
# tour.py LOOK_HEIGHT = partners.TRAVEL_HEIGHT, 0.30 m, from
# 03-push-glasses-apart/bench/bench.py.
TRAVEL_HEIGHT = 300.0
# 03-push-glasses-apart/bench/bench.py PUSH_HEIGHT, 0.075 m.
PUSH_HEIGHT = 75.0
# 03-push-glasses-apart/bench/bench.py JAW_HALF_HEIGHT: how far the hand,
# rolled on its side, reaches below its own middle. Printed value 0.0694867 m.
# bench/stopping.py and bench/open_run.py call this the correction the
# "seventy millimetres" fault needed.
JAW_HALF_HEIGHT = 69.49

# bench/keeping_clear.py module docstring: "The glasses this problem draws
# stand between about a hundred and about two hundred and twenty millimetres
# tall."
GLASS_SHORTEST, GLASS_TALLEST = 100.0, 220.0


def footprint(stand, share: float = 1.0) -> np.ndarray:
    """The four corners of the wrist picture on the table top, in mm.

    The same geometry as wrist.camera_pose and wrist._axes: the eye sits
    CAMERA_BACK behind the fingertips and CAMERA_UP above them, tipped down by
    CAMERA_PITCH_DEG, with a square frame FOVY_DEG across. Each corner ray is
    followed down to the table. Checked against wrist.to_pixel, which puts
    these corners at the corners of the 384 by 384 picture.

    ``share`` keeps only the middle of the picture. tour.py counts a point as
    surveyed only when it lands in the middle WELL_INSIDE of the frame, which
    is 1 - SURVEY_OVERLAP = 1 - 0.35 (src/work_cell/work_cell/arm/dimensions.py).
    """
    x, y, heading = stand
    ahead = np.array([math.cos(heading), math.sin(heading), 0.0])
    eye = np.array([x, y, TRAVEL_HEIGHT]) - CAMERA_BACK * ahead + np.array([0, 0, CAMERA_UP])
    tipped = math.radians(CAMERA_PITCH_DEG)
    forward = np.array([*(math.cos(tipped) * ahead[:2]), -math.sin(tipped)])
    right = np.cross(forward, [0.0, 0.0, 1.0])
    right /= np.linalg.norm(right)
    up = np.cross(right, forward)
    edge = share * math.tan(math.radians(FOVY_DEG) / 2)
    corners = []
    for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
        ray = forward + edge * (a * right + b * up)
        t = -eye[2] / ray[2]
        corners.append((eye + t * ray)[:2])
    return np.array(corners)


# --------------------------------------------------------------------------- #
# 1. The ring of eight stands.
# --------------------------------------------------------------------------- #

def ring_of_eight_stands() -> None:
    figure, axis = new(6.6, 6.4)
    x0, x1, y0, y1 = GLASS_ZONE
    shown = 2   # the stand at (480, 41) facing across the zone

    patch = footprint(STANDS[shown], WELL_INSIDE)
    axis.add_patch(Polygon(patch, closed=True, facecolor=GOOD, alpha=0.08,
                           edgecolor="none", zorder=1))
    axis.add_patch(Polygon(patch, closed=True, facecolor="none", edgecolor=GOOD,
                           lw=1.3, ls=(0, (4, 3)), zorder=1))
    axis.add_patch(Rectangle((x0, y0), x1 - x0, y1 - y0, facecolor=GLASS, alpha=0.12,
                             edgecolor=GLASS, lw=1.4, zorder=2))
    axis.text((x0 + x1) / 2, (y0 + y1) / 2, "glass zone\n320 × 360 mm", ha="center",
              va="center", fontsize=LABEL_SIZE, color=GLASS, zorder=3)

    for k, (x, y, heading) in enumerate(STANDS):
        colour = GOOD if k == shown else INK
        axis.add_patch(Circle((x, y), 11, facecolor=colour, edgecolor=PAPER, lw=1, zorder=5))
        axis.add_patch(FancyArrowPatch((x, y), (x + 55 * math.cos(heading), y + 55 * math.sin(heading)),
                                       arrowstyle="-|>", mutation_scale=11, color=colour, lw=1.4,
                                       zorder=4))
        out = np.array([x - 480.0, y + 260.0])
        out = out / np.linalg.norm(out)
        axis.text(x + 34 * out[0], y + 34 * out[1], str(k + 1), ha="center", va="center",
                  fontsize=LABEL_SIZE, color=colour, zorder=6)

    axis.add_patch(Circle(ROBOT_BASE, 40, facecolor=MUTED, alpha=0.5, edgecolor=INK, lw=1, zorder=3))
    axis.text(ROBOT_BASE[0], ROBOT_BASE[1] - 62, "arm base", ha="center", va="top",
              fontsize=NOTE_SIZE, color=MUTED)

    px, py = patch[:, 0].max(), patch[:, 1].min()
    axis.text(px + 6, py + 20, "where stand 3\nmeasures", ha="left", va="bottom",
              fontsize=NOTE_SIZE, color=GOOD)

    axis.set_title("Eight stands round the zone, each facing across it",
                   fontsize=TITLE_SIZE, color=INK)
    axis.set_aspect("equal")
    allx = np.r_[patch[:, 0], [s[0] for s in STANDS], -60]
    ally = np.r_[patch[:, 1], [s[1] for s in STANDS], 60]
    axis.set_xlim(allx.min() - 60, allx.max() + 110)
    axis.set_ylim(ally.min() - 60, ally.max() + 60)
    bare(axis)
    save(figure, "looking-remembering-and-stopping", "the-ring-of-eight-stands.png")


# --------------------------------------------------------------------------- #
# 2. The hand hangs below the waypoint.
# --------------------------------------------------------------------------- #

# An illustrative glass and waypoint, chosen inside the committed ranges: a
# glass 180 mm tall (inside 100 to 220 mm), and a waypoint 200 mm up, which
# is above its rim, between PUSH_HEIGHT and TRAVEL_HEIGHT.
EXAMPLE_GLASS = (180.0, 90.0, 0.48)   # height, rim, foot as a share of rim
EXAMPLE_WAYPOINT = 200.0


def hand(axis, x, z, colour, alpha=0.35, width=26.0):
    """The rolled hand from the side: JAW_HALF_HEIGHT above and below its middle."""
    axis.add_patch(Rectangle((x - width / 2, z - JAW_HALF_HEIGHT), width, 2 * JAW_HALF_HEIGHT,
                             facecolor=colour, alpha=alpha, edgecolor=colour, lw=1.2, zorder=5))


def hand_hangs_below_the_waypoint() -> None:
    figure, axis = new(7.0, 4.4)
    height, rim, foot = EXAMPLE_GLASS
    gx = 300.0
    z = EXAMPLE_WAYPOINT
    low = z - JAW_HALF_HEIGHT

    axis.plot([-40, 520], [0, 0], color=INK, lw=1.4)
    glass_from_the_side(axis, gx, height, rim, foot, colour=GLASS, alpha=0.25, lw=1.3)

    # The band the hand sweeps as it travels along the path.
    axis.add_patch(Rectangle((40, low), 420, 2 * JAW_HALF_HEIGHT, facecolor=WARN, alpha=0.08,
                             edgecolor="none", zorder=1))
    axis.plot([40, 460], [z, z], color=INK, lw=1.0, ls=(0, (5, 3)), zorder=4)
    axis.annotate("", xy=(460, z), xytext=(420, z),
                  arrowprops=dict(arrowstyle="-|>", color=INK, lw=1.0), zorder=4)
    axis.plot([40, 460], [low, low], color=WARN, lw=1.2, zorder=4)

    hand(axis, 90, z, INK)
    axis.plot(90, z, "o", color=INK, ms=5, zorder=6)
    axis.text(112, z + 6, f"waypoint, {z:.0f} mm", fontsize=LABEL_SIZE, color=INK, va="bottom")
    axis.text(112, low - 6, f"fingertips, {low:.0f} mm", fontsize=LABEL_SIZE, color=WARN, va="top")

    # The 70 mm drop, drawn as a dimension line left of the hand.
    axis.annotate("", xy=(50, low), xytext=(50, z),
                  arrowprops=dict(arrowstyle="<->", color=MUTED, lw=1.0))
    axis.text(44, (z + low) / 2, f"{JAW_HALF_HEIGHT:.1f} mm", ha="right", va="center",
              fontsize=LABEL_SIZE, color=MUTED)

    # Where the swept band meets the glass: the part of its outline above the
    # fingertips, which the hand drags through.
    hit_half = rim / 2 * (foot + (1 - foot) * low / height)
    axis.add_patch(Polygon([(gx - hit_half, low), (gx + hit_half, low),
                            (gx + rim / 2, height), (gx - rim / 2, height)], closed=True,
                           facecolor=WARN, alpha=0.40, edgecolor="none", zorder=4))
    axis.text(gx - rim / 2 - 8, height - 4, f"rim, {height:.0f} mm", ha="right", va="top",
              fontsize=LABEL_SIZE, color=GLASS)
    axis.text(gx + rim / 2 + 10, (low + height) / 2, "swept", fontsize=LABEL_SIZE,
              color=WARN, va="center")

    axis.set_title("The waypoint clears the rim. The fingers do not.", fontsize=TITLE_SIZE, color=INK)
    axis.set_aspect("equal")
    axis.set_xlim(-60, 540)
    axis.set_ylim(-10, z + JAW_HALF_HEIGHT + 20)
    bare(axis)
    save(figure, "looking-remembering-and-stopping", "the-hand-hangs-below-the-waypoint.png")


# --------------------------------------------------------------------------- #
# 3. Four answers in five are looks.
# --------------------------------------------------------------------------- #

# 04-clear-the-table/demonstrations/collected.json, "fitted-on" (900 tables):
# kinds drive 14,371 and stay 12,322 are looks (26,693, looking_share 0.792);
# ranging 4,311 and testing 972 are probes; pushing 857; done 888. The
# demonstrations README groups them the same way. Shares are of "answers",
# 33,721.
ANSWERS = 33_721
KINDS = (
    ("look", 14_371 + 12_322, GLASS),
    ("probe", 4_311 + 972, MUTED),
    ("push", 857, WARN),
    ("done", 888, INK),
)


def four_answers_in_five_are_looks() -> None:
    assert sum(n for _, n, _ in KINDS) == ANSWERS
    figure, axis = new(7.0, 2.9)
    for row, (name, count, colour) in enumerate(KINDS):
        y = len(KINDS) - 1 - row
        axis.barh(y, count, height=0.62, color=colour, alpha=0.85)
        share = 100 * count / ANSWERS
        note = f"{count:,}  ({share:.0f}%)"
        if name == "push":
            note = f"{count:,}  (1 in {ANSWERS / count:.0f})"
        axis.text(count + 350, y, note, va="center", fontsize=LABEL_SIZE, color=INK)
    axis.set_yticks(range(len(KINDS)))
    axis.set_yticklabels([k[0] for k in reversed(KINDS)], fontsize=LABEL_SIZE + 1, color=INK)
    axis.tick_params(axis="y", length=0)
    axis.set_xticks([])
    for side in axis.spines.values():
        side.set_visible(False)
    axis.set_xlim(0, ANSWERS * 0.98)
    axis.set_title("The teacher's 33,721 answers, by kind", fontsize=TITLE_SIZE, color=INK)
    save(figure, "why-the-learned-ones-failed", "four-answers-in-five-are-looks.png")


# --------------------------------------------------------------------------- #
# 4. The push is smaller than the error.
# --------------------------------------------------------------------------- #

# bench/keeping_clear.py, carried_on(): "A single push moves a glass about
# thirteen millimetres", "about seventy-six millimetres of clear space", and
# the policy "places its waypoints to within about twenty millimetres".
TEACHER_PUSH = 13.0
# 03-push-glasses-apart/bench/bench.py GRIP_ROOM, 76.2 mm, quoted as 76 mm.
ROOM_NEEDED = 76.2
# 04-clear-the-table/03-imitation-from-demonstrations/weights/training.json,
# "the_pushes_it_never_saw" waypoint_mm_median for the three seeds; the same
# three numbers are in that folder's README table.
POLICY_ERROR_SEEDS = (17.7, 20.4, 19.4)


def the_push_is_smaller_than_the_error() -> None:
    figure, axis = new(7.0, 2.6)
    low, high = min(POLICY_ERROR_SEEDS), max(POLICY_ERROR_SEEDS)
    middle = float(np.median(POLICY_ERROR_SEEDS))
    rows = (
        ("one teacher push", TEACHER_PUSH, GLASS, f"about {TEACHER_PUSH:.0f} mm"),
        ("the policy's error", middle, WARN, f"{low:.0f} to {high:.0f} mm"),
        ("room a glass needs", ROOM_NEEDED, MUTED, f"{ROOM_NEEDED:.0f} mm"),
    )
    for row, (name, value, colour, note) in enumerate(rows):
        y = len(rows) - 1 - row
        axis.barh(y, value, height=0.55, color=colour, alpha=0.85)
        right = value
        if name == "the policy's error":
            axis.plot([low, high], [y, y], color=INK, lw=1.2)
            axis.plot([low, low], [y - 0.12, y + 0.12], color=INK, lw=1.2)
            axis.plot([high, high], [y - 0.12, y + 0.12], color=INK, lw=1.2)
            right = high
        axis.text(right + 1.5, y, note, va="center", fontsize=LABEL_SIZE, color=INK)
    axis.set_yticks(range(len(rows)))
    axis.set_yticklabels([r[0] for r in reversed(rows)], fontsize=LABEL_SIZE + 1, color=INK)
    axis.tick_params(axis="y", length=0)
    axis.set_xlim(0, 92)
    axis.set_xticks([0, 20, 40, 60, 80])
    axis.set_xlabel("millimetres", fontsize=LABEL_SIZE, color=MUTED)
    axis.tick_params(axis="x", labelsize=NOTE_SIZE, colors=MUTED)
    for name, side in axis.spines.items():
        side.set_visible(name == "bottom")
        side.set_color(MUTED)
    axis.set_title("What is copied is smaller than the copier's error", fontsize=TITLE_SIZE, color=INK)
    save(figure, "why-the-learned-ones-failed", "the-push-is-smaller-than-the-error.png")


# --------------------------------------------------------------------------- #
# 5. Two legal heights.
# --------------------------------------------------------------------------- #

# Two illustrative glasses, at the two ends of keeping_clear.py's height range.
SIDE_GLASSES = ((130.0, GLASS_TALLEST, 90.0, 0.48), (430.0, 150.0, 80.0, 0.5))


def two_legal_heights() -> None:
    figure, axis = new(7.4, 4.8)
    named = SIDE_GLASSES[1]

    axis.plot([-170, 640], [0, 0], color=INK, lw=1.4)
    for gx, height, rim, foot in SIDE_GLASSES:
        glass_from_the_side(axis, gx, height, rim, foot, colour=GLASS, alpha=0.25, lw=1.3)

    # The refused band: a waypoint anywhere between the two heights.
    axis.add_patch(Rectangle((-170, PUSH_HEIGHT + 8), 810, TRAVEL_HEIGHT - PUSH_HEIGHT - 16,
                             facecolor="none", edgecolor=WARN, hatch="///", lw=0, alpha=0.25,
                             zorder=0))
    axis.text(-160, (PUSH_HEIGHT + TRAVEL_HEIGHT) / 2 + 8, "anything between\nis raised to\ntravel height",
              ha="left", va="center", fontsize=LABEL_SIZE, color=WARN,
              bbox=dict(facecolor=PAPER, edgecolor="none", pad=2), zorder=7)

    # A look: travels high, with the fingertips still above the tallest glass.
    axis.plot([-60, 600], [TRAVEL_HEIGHT, TRAVEL_HEIGHT], color=GOOD, lw=2.0, zorder=4)
    axis.annotate("", xy=(600, TRAVEL_HEIGHT), xytext=(560, TRAVEL_HEIGHT),
                  arrowprops=dict(arrowstyle="-|>", color=GOOD, lw=2.0), zorder=4)
    hand(axis, 40, TRAVEL_HEIGHT, GOOD, alpha=0.30)
    axis.text(200, TRAVEL_HEIGHT + 8, f"look: travel at {TRAVEL_HEIGHT:.0f} mm",
              fontsize=LABEL_SIZE, color=GOOD, va="bottom")

    # A push: down at one named glass's foot, then along at push height.
    gx, _, rim, foot = named
    start = gx - rim / 2 - 60
    axis.plot([start, start], [TRAVEL_HEIGHT - 2, PUSH_HEIGHT], color=INK, lw=1.4, ls=(0, (3, 2)),
              zorder=4)
    axis.plot([start, gx + 20], [PUSH_HEIGHT, PUSH_HEIGHT], color=INK, lw=2.0, zorder=4)
    axis.annotate("", xy=(gx + 20, PUSH_HEIGHT), xytext=(gx - 10, PUSH_HEIGHT),
                  arrowprops=dict(arrowstyle="-|>", color=INK, lw=2.0), zorder=6)
    hand(axis, start, PUSH_HEIGHT, INK, alpha=0.30)
    axis.text(gx + rim / 2 + 14, PUSH_HEIGHT, f"push: {PUSH_HEIGHT:.0f} mm,\none named glass",
              ha="left", va="center", fontsize=LABEL_SIZE, color=INK)

    axis.set_title("An answer travels high or pushes low", fontsize=TITLE_SIZE, color=INK)
    axis.set_aspect("equal")
    axis.set_xlim(-170, 650)
    axis.set_ylim(-10, TRAVEL_HEIGHT + JAW_HALF_HEIGHT + 20)
    bare(axis)
    save(figure, "what-fixed-them-and-what-did-not", "two-legal-heights.png")


if __name__ == "__main__":
    ring_of_eight_stands()
    hand_hangs_below_the_waypoint()
    four_answers_in_five_are_looks()
    the_push_is_smaller_than_the_error()
    two_legal_heights()
