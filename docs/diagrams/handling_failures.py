"""Generate the diagrams for docs/07_lay-of-the-land/07_handling-failures/.

Each document's pictures go to a folder named after it, under
docs/images/handling-failures/.

Run with:  pixi run python ../docs/diagrams/handling_failures.py
Add --png <dir> to also write PNG copies for checking.
Add --trace to print every number that the documents quote.

One made-up example runs through the whole chapter: an arm picks 1,000 mugs from a
table in one eight-hour shift and stands each one in a slot of a tray. The counts
are chosen by hand in the block below, and everything else is worked out from them.
"""

import math
import pathlib
import sys

import matplotlib
matplotlib.use('Agg')
from matplotlib.axes import Axes  # noqa: E402
from matplotlib.figure import Figure  # noqa: E402
from matplotlib.patches import FancyBboxPatch, Rectangle  # noqa: E402
import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402

IMAGES: pathlib.Path = (pathlib.Path(__file__).resolve().parents[1] / 'images'
                        / 'handling-failures')
PNG_DIR: pathlib.Path | None = None     # set by --png <dir> to also write PNG copies

# The same palette as the other diagram scripts.
GRID: str = '#d6d6d6'
LINK: str = '#3b82c4'
LINK_PALE: str = '#c9dcef'
JOINT: str = '#f0a500'
SLIDE: str = '#2a9d3f'
GRIP: str = '#e05555'
INK: str = '#222222'
MUTED: str = '#777777'
PURPLE: str = '#8e5bb5'

# --------------------------------------------------------------------------
# the example shift: these counts are chosen, the rest is computed
# --------------------------------------------------------------------------

SHIFT_MIN: float = 480.0        # planned working time
MUGS: int = 1000                # mugs the arm tried
FIRST_TRY: int = 950            # right the first time
RECOVERED: int = 40             # failed, noticed, fixed by the robot itself
NEEDED_PERSON: int = 8          # failed, noticed, a person had to come
SILENT: int = 2                 # failed, and nothing noticed
FALSE_ALARMS: int = 12          # nothing was wrong, but a check raised an alarm
MIN_PER_STOP: float = 3.0       # average time from the stop until the arm works again
IDEAL_CYCLE_S: float = 25.0     # the fastest time for one mug

# The 50 failures of the shift by cause: (cause, count, severity, detection).
# Severity and detection are scores from 1 to 10. A high detection score means the
# failure is hard to notice.
CAUSES: list[tuple[str, int, int, int]] = [
    ('Gripper closed on nothing', 21, 2, 1),
    ('Mug slipped while lifting', 11, 5, 3),
    ('Camera did not find the mug', 8, 2, 1),
    ('Path was blocked', 5, 3, 2),
    ('Mug left leaning in its slot', 3, 6, 4),
    ('Mug put in the wrong slot', 2, 8, 9),
]
# Occurrence scores from 1 to 10, one per cause above, higher for more frequent.
OCCURRENCE: list[int] = [7, 6, 5, 4, 3, 3]


def phi(z: float) -> float:
    """Share of a bell curve that lies below z standard deviations."""
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))


def shift_numbers() -> dict[str, float]:
    failures = RECOVERED + NEEDED_PERSON + SILENT
    noticed = RECOVERED + NEEDED_PERSON
    assert FIRST_TRY + failures == MUGS
    assert sum(c[1] for c in CAUSES) == failures
    down = NEEDED_PERSON * MIN_PER_STOP
    run = SHIFT_MIN - down
    good = FIRST_TRY + RECOVERED
    availability = run / SHIFT_MIN
    performance = IDEAL_CYCLE_S * MUGS / (run * 60)
    quality = good / MUGS
    return {
        'failures': failures,
        'noticed': noticed,
        'first-try success %': 100 * FIRST_TRY / MUGS,
        'final success %': 100 * quality,
        'detection rate %': 100 * noticed / failures,
        'false alarm rate %': 100 * FALSE_ALARMS / FIRST_TRY,
        'alarms that were real %': 100 * noticed / (noticed + FALSE_ALARMS),
        'recovery rate %': 100 * RECOVERED / noticed,
        'mugs between interventions': MUGS / NEEDED_PERSON,
        'minutes stopped': down,
        'minutes running': run,
        'MTBF minutes': run / NEEDED_PERSON,
        'MTTR minutes': MIN_PER_STOP,
        'availability %': 100 * availability,
        'mean cycle s': run * 60 / MUGS,
        'good mugs per hour': good / (SHIFT_MIN / 60),
        'performance %': 100 * performance,
        'OEE %': 100 * availability * performance * quality,
    }


def cycle_times() -> np.ndarray:
    """One time per mug. Three groups, scaled so that they fill the running time."""
    rng = np.random.default_rng(7)
    noticed = RECOVERED + NEEDED_PERSON
    normal = rng.normal(26.0, 1.2, MUGS - noticed - FALSE_ALARMS)
    checked_twice = rng.normal(31.0, 1.0, FALSE_ALARMS)
    retried = rng.normal(53.0, 3.5, noticed)
    t = np.concatenate([normal, checked_twice, retried])
    return t * (shift_numbers()['minutes running'] * 60 / t.sum())


# --------------------------------------------------------------------------
# small drawing helpers
# --------------------------------------------------------------------------

def _save(fig: Figure, folder: str, name: str) -> None:
    out = IMAGES / folder
    out.mkdir(parents=True, exist_ok=True)
    fig.savefig(out / name, bbox_inches='tight', pad_inches=0.25, facecolor='white')
    if PNG_DIR is not None:
        fig.savefig(PNG_DIR / f'{folder}__{name[:-4]}.png', bbox_inches='tight',
                    pad_inches=0.25, facecolor='white', dpi=110)
    plt.close(fig)


def _clean(ax: Axes, grid: str | None = 'y') -> None:
    for side in ('top', 'right'):
        ax.spines[side].set_visible(False)
    for side in ('left', 'bottom'):
        ax.spines[side].set_color(MUTED)
    ax.tick_params(colors=MUTED, labelsize=10)
    if grid:
        ax.grid(axis=grid, color=GRID, lw=0.8)
    ax.set_axisbelow(True)


def _box(ax: Axes, x: float, y: float, w: float, h: float, text: str, color: str,
         fill: str = 'white', size: float = 11) -> None:
    ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h,
                                boxstyle='round,pad=0.02,rounding_size=0.12',
                                facecolor=fill, edgecolor=color, lw=2, zorder=4))
    ax.text(x, y, text, ha='center', va='center', fontsize=size, color=INK, zorder=5)


def _arrow(ax: Axes, a: tuple[float, float], b: tuple[float, float],
           color: str = MUTED) -> None:
    ax.annotate('', xy=b, xytext=a, zorder=3,
                arrowprops={'arrowstyle': '-|>', 'color': color, 'lw': 1.7,
                            'shrinkA': 0, 'shrinkB': 0})


# --------------------------------------------------------------------------
# 01 when a robot fails
# --------------------------------------------------------------------------

STEP_RATES: tuple[float, ...] = (0.999, 0.99, 0.95)


def steps_multiply() -> None:
    fig, ax = plt.subplots(figsize=(8.2, 4.4))
    n = np.arange(1, 21)
    for rate, color in zip(STEP_RATES, (SLIDE, LINK, GRIP)):
        ax.plot(n, 100 * rate ** n, 'o-', color=color, lw=2, ms=4)
        ax.text(20.4, 100 * rate ** 20, f'{rate * 100:g} % per step', color=color,
                va='center', fontsize=11)
    ax.axvline(8, color=MUTED, lw=1.2, ls='--')
    ax.text(8.2, 32, 'the mug job:\n8 steps', color=MUTED, fontsize=10.5, va='bottom')
    ax.set_xlim(0.5, 20.5)
    ax.set_ylim(30, 102)
    ax.set_xticks([1, 4, 8, 12, 16, 20])
    ax.set_xlabel('steps in the job', color=INK, fontsize=11)
    ax.set_ylabel('jobs with no failure (%)', color=INK, fontsize=11)
    _clean(ax)
    _save(fig, 'when-a-robot-fails', 'steps-multiply.svg')


def one_failed_grasp() -> None:
    """The finger opening during one failed and one good grasp, with the four parts."""
    fig, ax = plt.subplots(figsize=(10, 4.6))
    # time (s), opening (mm): closes on nothing, opens again, closes on an 80 mm mug
    t = [0, 6, 7, 7.6, 9.9, 11.1, 15, 16, 24]
    w = [100, 100, 0, 0, 0, 100, 100, 80, 80]
    bands = [(0, 5, 'PREVENT', 'look first,\ncheck the path', LINK),
             (6.8, 9.4, 'NOTICE', 'fingers met:\nno mug', JOINT),
             (9.4, 17.2, 'RESPOND', 'go up, look again,\ntry once more', GRIP),
             (19.5, 24, 'LEARN', 'save what\nhappened', PURPLE)]
    for a, b, name, text, color in bands:
        ax.add_patch(Rectangle((a, -8), b - a, 168, color=color, alpha=0.12, lw=0))
        ax.text((a + b) / 2, 150, name, ha='center', va='center', color=color,
                fontsize=10.5, weight='bold')
        ax.text((a + b) / 2, 126, text, ha='center', va='center', color=INK, fontsize=9.5)
    ax.plot(t, w, color=INK, lw=2.4, zorder=5)
    ax.axhline(80, color=SLIDE, lw=1.3, ls='--')
    ax.text(0.2, 73, 'width of the mug', color=SLIDE, fontsize=10, va='center')
    ax.set_xlim(0, 24)
    ax.set_ylim(-8, 160)
    ax.set_yticks([0, 40, 80])
    ax.set_xlabel('time (seconds)', color=INK, fontsize=11)
    ax.set_ylabel('finger opening (mm)', color=INK, fontsize=11)
    _clean(ax, grid=None)
    _save(fig, 'when-a-robot-fails', 'one-failed-grasp.svg')


# --------------------------------------------------------------------------
# 02 what usually goes wrong
# --------------------------------------------------------------------------

def noticed_and_undone() -> None:
    fig, ax = plt.subplots(figsize=(8.6, 5.0))
    ax.axis('off')
    ax.set_xlim(-1.5, 8.2)
    ax.set_ylim(-0.2, 5.4)
    cells = [(0, 2.5, 'Gripper closed\non nothing', 'try again', SLIDE),
             (4.1, 2.5, 'Mug fell\nand broke', 'stop, call a person', JOINT),
             (0, 0, 'Mug in the\nwrong slot', 'easy to fix,\nif something looks', JOINT),
             (4.1, 0, 'Wrong mug\nalready shipped', 'found by the customer', GRIP)]
    for x, y, what, then, color in cells:
        ax.add_patch(FancyBboxPatch((x, y), 3.9, 2.3, facecolor=color, alpha=0.14, lw=0,
                                    boxstyle='round,pad=0,rounding_size=0.12'))
        ax.text(x + 1.95, y + 1.5, what, ha='center', va='center', fontsize=12.5,
                color=INK, weight='bold')
        ax.text(x + 1.95, y + 0.5, then, ha='center', va='center', fontsize=10.5, color=INK)
    for x, text in ((1.95, 'can be undone'), (6.05, 'cannot be undone')):
        ax.text(x, 5.1, text, ha='center', va='center', fontsize=11.5, color=MUTED)
    for y, text in ((3.65, 'the robot\nnotices'), (1.15, 'silent')):
        ax.text(-0.75, y, text, ha='center', va='center', fontsize=11.5, color=MUTED)
    _save(fig, 'what-usually-goes-wrong', 'noticed-and-undone.svg')


# --------------------------------------------------------------------------
# 03 prevent
# --------------------------------------------------------------------------

MUG_MM: float = 80.0
AIM_SD_MM: float = 5.0


def hits_rim(opening: float, sd: float) -> float:
    """Share of grasps where the aim is off by more than the room on one side."""
    room = (opening - MUG_MM) / 2
    return 2 * phi(-room / sd)


def room_for_error() -> None:
    fig, ax = plt.subplots(figsize=(8.4, 4.2))
    x = np.linspace(-20, 20, 400)
    y = np.exp(-0.5 * (x / AIM_SD_MM) ** 2)
    ax.plot(x, y, color=INK, lw=2)
    ax.fill_between(x, y, where=np.abs(x) <= 10, color=SLIDE, alpha=0.25, lw=0)
    ax.fill_between(x, y, where=x >= 10, color=GRIP, alpha=0.6, lw=0)
    ax.fill_between(x, y, where=x <= -10, color=GRIP, alpha=0.6, lw=0)
    for room, h, color, text in ((10, 0.62, LINK, 'fingers open 100 mm'),
                                 (15, 0.36, PURPLE, 'fingers open 110 mm')):
        for s in (-1, 1):
            ax.plot([s * room] * 2, [0, h], color=color, lw=2, ls='--')
        ax.text(room + 0.5, h, text, color=color, fontsize=10.5, va='center')
    ax.text(0, 0.35, 'fingers go\nround the mug', ha='center', color=INK, fontsize=11)
    ax.set_xlim(-20, 25)
    ax.set_ylim(0, 1.08)
    ax.set_yticks([])
    ax.set_xticks([-20, -10, 0, 10, 20])
    ax.set_xlabel('how far off the aim is (mm)', color=INK, fontsize=11)
    _clean(ax, grid=None)
    ax.spines['left'].set_visible(False)
    _save(fig, 'prevent', 'room-for-error.svg')


# --------------------------------------------------------------------------
# 04 notice
# --------------------------------------------------------------------------

GOOD: tuple[float, float] = (20.0, 8.0)     # score of a good grasp: mean, spread
BAD: tuple[float, float] = (60.0, 15.0)     # score of a failed grasp
LIMITS: tuple[float, ...] = (30.0, 35.0, 45.0)


def alarm_rates(limit: float) -> tuple[float, float]:
    """(false alarm rate, missed failure rate) for one limit."""
    return 1 - phi((limit - GOOD[0]) / GOOD[1]), phi((limit - BAD[0]) / BAD[1])


def choosing_the_limit() -> None:
    fig, ax = plt.subplots(figsize=(8.6, 4.3))
    x = np.linspace(0, 100, 600)

    def bell(m: float, s: float) -> np.ndarray:
        return np.exp(-0.5 * ((x - m) / s) ** 2) / s

    good, bad = bell(*GOOD), bell(*BAD)
    limit = 35.0
    ax.plot(x, good, color=SLIDE, lw=2.2)
    ax.plot(x, bad, color=GRIP, lw=2.2)
    ax.fill_between(x, good, where=x >= limit, color=SLIDE, alpha=0.55, lw=0)
    ax.fill_between(x, bad, where=x <= limit, color=GRIP, alpha=0.45, lw=0)
    ax.axvline(limit, color=INK, lw=1.8, ls='--')
    ax.text(limit + 0.8, 0.128, 'the limit', fontsize=11, color=INK, va='center')
    ax.text(20, 0.133, 'good grasps', fontsize=11.5, color=SLIDE, ha='center')
    ax.text(62, 0.074, 'failed grasps', fontsize=11.5, color=GRIP, ha='center')
    ax.annotate('missed\nfailures', xy=(31.5, 0.003), xytext=(19, 0.035), color=GRIP,
                fontsize=10.5, ha='center',
                arrowprops={'arrowstyle': '-', 'color': GRIP, 'lw': 1.1})
    ax.annotate('false alarms', xy=(36.6, 0.008), xytext=(41, 0.095), color=SLIDE,
                fontsize=10.5, ha='left',
                arrowprops={'arrowstyle': '-', 'color': SLIDE, 'lw': 1.1})
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 0.145)
    ax.set_yticks([])
    ax.set_xlabel('strangeness score', color=INK, fontsize=11)
    _clean(ax, grid=None)
    ax.spines['left'].set_visible(False)
    _save(fig, 'notice', 'choosing-the-limit.svg')


# --------------------------------------------------------------------------
# 05 respond
# --------------------------------------------------------------------------

def choosing_a_response() -> None:
    fig, ax = plt.subplots(figsize=(9.6, 6.0))
    ax.axis('off')
    ax.set_xlim(-0.4, 10.6)
    ax.set_ylim(0.1, 7.3)
    qx, ax_ = 2.4, 8.0
    _box(ax, qx, 6.7, 4.2, 0.8, 'Make it safe: hold still', INK, '#f3f3f3')
    rows = [(5.1, 'Is anyone or anything\nin danger?', 'yes', 'Stop everything,\ncall a person', GRIP),
            (3.6, 'Can the step be undone\nor safely repeated?', 'no', 'Put this mug aside,\nor call a person', JOINT),
            (2.1, 'Are there tries left?', 'no', 'Skip this mug,\ncarry on with the next', JOINT)]
    prev = 6.3
    for i, (y, q, side, act, color) in enumerate(rows):
        _box(ax, qx, y, 4.2, 0.95, q, LINK, LINK_PALE)
        _arrow(ax, (qx, prev), (qx, y + 0.5))
        _box(ax, ax_, y, 4.2, 0.95, act, color)
        _arrow(ax, (qx + 2.13, y), (ax_ - 2.13, y), color)
        ax.text((qx + ax_) / 2, y + 0.2, side, ha='center', fontsize=11, color=color)
        down = 'no' if side == 'yes' else 'yes'
        ax.text(qx + 0.18, y - 0.75, down, ha='left', va='center', fontsize=11, color=MUTED)
        prev = y - 0.5
    _box(ax, qx, 0.65, 4.2, 0.8, 'Fix it and try again', SLIDE)
    _arrow(ax, (qx, prev), (qx, 1.07))
    _save(fig, 'respond', 'choosing-a-response.svg')


# --------------------------------------------------------------------------
# 06 measure
# --------------------------------------------------------------------------

def where_the_failures_went() -> None:
    fig, ax = plt.subplots(figsize=(9.2, 2.9))
    parts = [(RECOVERED, 'fixed by the robot', SLIDE),
             (NEEDED_PERSON, 'needed a person', JOINT),
             (SILENT, 'never noticed', GRIP)]
    x = 0
    for n, text, color in parts:
        ax.add_patch(Rectangle((x, 0), n, 1, facecolor=color, edgecolor='white', lw=2))
        ax.text(x + n / 2, 0.5, str(n), ha='center', va='center', color='white',
                fontsize=14, weight='bold')
        if n > 5:
            ax.text(x + n / 2, 1.12, text, ha='center', va='bottom', color=color, fontsize=11)
        else:
            ax.text(x + n + 0.5, 0.5, text, ha='left', va='center', color=color, fontsize=11)
        x += n
    ax.annotate('', xy=(0, -0.22), xytext=(48, -0.22),
                arrowprops={'arrowstyle': '<->', 'color': MUTED, 'lw': 1.3})
    ax.text(24, -0.5, '48 noticed', ha='center', va='center', color=MUTED, fontsize=11)
    ax.set_xlim(-0.5, 60)
    ax.set_ylim(-0.75, 1.6)
    ax.axis('off')
    _save(fig, 'measure', 'where-the-failures-went.svg')


def slow_mugs() -> None:
    t = cycle_times()
    p50, p99, mean = np.percentile(t, 50), np.percentile(t, 99), t.mean()
    fig, ax = plt.subplots(figsize=(8.6, 4.2))
    counts, _, _ = ax.hist(t, bins=np.arange(20, 66, 1), color=LINK, edgecolor='white', lw=0.5)
    top = counts.max()
    for v, text, color, h in ((p50, f'P50: {p50:.0f} s', SLIDE, 0.97),
                              (mean, f'average: {mean:.0f} s', MUTED, 0.80),
                              (p99, f'P99: {p99:.0f} s', GRIP, 0.40)):
        ax.plot([v, v], [0, top * h], color=color, lw=2, ls='--')
        left = v == p50
        ax.text(v + (-1.4 if left else 0.6), top * h, text, color=color, fontsize=11.5,
                va='center', ha='right' if left else 'left')
    ax.text(48, top * 0.13, 'mugs that needed\na second try', color=INK, fontsize=10.5,
            ha='center')
    ax.set_xlim(17, 67)
    ax.set_xlabel('time for one mug (seconds)', color=INK, fontsize=11)
    ax.set_ylabel('mugs', color=INK, fontsize=11)
    _clean(ax)
    _save(fig, 'measure', 'slow-mugs.svg')


# --------------------------------------------------------------------------
# 07 learn
# --------------------------------------------------------------------------

def risk_numbers() -> list[tuple[str, int, int, int, int, int]]:
    """(cause, count, severity, occurrence, detection, risk number)"""
    return [(c, n, s, o, d, s * o * d) for (c, n, s, d), o in zip(CAUSES, OCCURRENCE)]


def failures_by_cause() -> None:
    fig, ax = plt.subplots(figsize=(8.8, 3.9))
    names = [c[0] for c in CAUSES][::-1]
    counts = [c[1] for c in CAUSES][::-1]
    colors = [GRIP if 'wrong slot' in n else LINK for n in names]
    ax.barh(names, counts, color=colors, height=0.66)
    for i, n in enumerate(counts):
        ax.text(n + 0.35, i, str(n), va='center', fontsize=11.5, color=INK)
    ax.text(3.6, 0, 'few, but nothing notices them', va='center', color=GRIP, fontsize=10.5)
    ax.set_xlim(0, 24)
    ax.set_xlabel('failures in one shift', color=INK, fontsize=11)
    _clean(ax, grid='x')
    ax.tick_params(axis='y', labelsize=11, labelcolor=INK, length=0)
    _save(fig, 'learn', 'failures-by-cause.svg')


# --------------------------------------------------------------------------
# 08 before you deploy
# --------------------------------------------------------------------------

def upper_bound(n: int) -> float:
    """Highest failure rate that still fits n trials with no failure (95 %, exact)."""
    return 1 - 0.05 ** (1 / n)


def trials_needed() -> None:
    fig, ax = plt.subplots(figsize=(8.4, 4.2))
    n = np.arange(10, 1001)
    ax.plot(n, [100 * upper_bound(int(k)) for k in n], color=LINK, lw=2.4)
    for k in (30, 100, 300, 1000):
        y = 100 * upper_bound(k)
        ax.plot(k, y, 'o', color=GRIP, ms=7, zorder=5)
        if k < 1000:
            ax.text(k * 1.06, y + 1.0, f'{k:,} trials: {y:.1f} %', fontsize=11, color=INK)
        else:
            ax.annotate(f'{k:,} trials: {y:.1f} %', xy=(k, y + 0.4), xytext=(k, 5.2),
                        fontsize=11, color=INK, ha='right',
                        arrowprops={'arrowstyle': '-', 'color': MUTED, 'lw': 1.0})
    ax.set_xscale('log')
    ax.set_xticks([10, 30, 100, 300, 1000], ['10', '30', '100', '300', '1,000'])
    ax.minorticks_off()
    ax.set_xlim(10, 1100)
    ax.set_ylim(0, 27)
    ax.set_xlabel('trials in a row with no failure', color=INK, fontsize=11)
    ax.set_ylabel('failure rate could still be (%)', color=INK, fontsize=11)
    _clean(ax)
    _save(fig, 'before-you-deploy', 'trials-needed.svg')


# --------------------------------------------------------------------------

def print_trace() -> None:
    print('steps multiply, 8 steps:',
          {r: round(100 * r ** 8, 1) for r in STEP_RATES})
    print('\nthe shift')
    for k, v in shift_numbers().items():
        print(f'  {k}: {v:.2f}')
    t = cycle_times()
    print('  cycle P50, P95, P99, mean:',
          [round(float(v), 1) for v in (*np.percentile(t, [50, 95, 99]), t.mean())])
    print('\nfingers hit the rim (%)')
    for opening, sd in ((100, 5), (110, 5), (100, 4), (100, 3)):
        print(f'  open {opening}, aim spread {sd}: {100 * hits_rim(opening, sd):.2f}')
    print('\nlimit: false alarms %, missed %, then per 950 good and 50 failed mugs')
    for lim in LIMITS:
        fa, miss = alarm_rates(lim)
        print(f'  {lim:g}: {100 * fa:.2f} {100 * miss:.2f}   {950 * fa:.1f} {50 * miss:.1f}')
    print('\nrisk numbers')
    for row in sorted(risk_numbers(), key=lambda r: -r[-1]):
        print('  ', row)
    print('\nno failure in n trials, the rate could still be (%)')
    for n in (20, 30, 100, 300, 1000):
        print(f'  {n}: {100 * upper_bound(n):.2f}   3/n: {300 / n:.2f}')


def main() -> None:
    global PNG_DIR
    if '--png' in sys.argv:
        PNG_DIR = pathlib.Path(sys.argv[sys.argv.index('--png') + 1])
        PNG_DIR.mkdir(parents=True, exist_ok=True)
    if '--trace' in sys.argv:
        print_trace()
    for draw in (steps_multiply, one_failed_grasp, noticed_and_undone, room_for_error,
                 choosing_the_limit, choosing_a_response, where_the_failures_went,
                 slow_mugs, failures_by_cause, trials_needed):
        draw()


if __name__ == '__main__':
    main()
