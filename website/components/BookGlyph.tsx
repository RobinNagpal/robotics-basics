import type { Accent } from '@/lib/books.config';

// A small line drawing for each book's cover, chosen by the book's folder name.
// A book without its own drawing falls back to the arm on a grid.
//
// On the site the drawing takes its size from CSS. The book's share picture,
// drawn by app/og/[image]/route.tsx, has no CSS, so it passes a width and a
// height instead.
export default function BookGlyph({ slug, width, height }: { slug: string; accent: Accent; width?: number; height?: number }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...(width && height ? { width, height } : {}),
  };

  // Robot Arm Basics: two frames, and a transform from one to the other.
  if (slug === 'robotics-intro') {
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <path d="M20 62 L20 22" />
        <path d="M20 62 L60 62" />
        <path d="M20 62 L4 74" opacity="0.5" />
        <path d="M17 26 L20 22 L23 26" />
        <path d="M56 59 L60 62 L56 65" />
        <g transform="translate(78 30) rotate(-25)">
          <path d="M0 0 L0 -22" />
          <path d="M0 0 L26 0" />
          <path d="M-3 -18 L0 -22 L3 -18" />
          <path d="M22 -3 L26 0 L22 3" />
        </g>
        <path d="M20 62 Q 50 40 78 30" strokeDasharray="3 4" opacity="0.6" />
        <circle cx="78" cy="30" r="2.5" fill="currentColor" />
      </svg>
    );
  }

  // Perception: a camera, its field of view, and a box found in the picture.
  if (slug === 'perception') {
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <rect x="6" y="30" width="18" height="14" rx="3" />
        <path d="M24 34 L30 31 L30 43 L24 40" />
        <path d="M30 37 L108 12" opacity="0.55" />
        <path d="M30 37 L108 66" opacity="0.55" />
        <rect x="70" y="30" width="22" height="18" rx="2" strokeDasharray="3 3" />
        <path d="M74 44 L81 36 L88 44 Z" />
        <circle cx="86" cy="35" r="2" fill="currentColor" />
      </svg>
    );
  }

  // ROS and RViz: programs as nodes, joined by the topics they talk over.
  if (slug === 'ros-and-rviz') {
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <rect x="8" y="12" width="26" height="16" rx="4" />
        <rect x="8" y="52" width="26" height="16" rx="4" />
        <rect x="86" y="32" width="26" height="16" rx="4" />
        <path d="M34 20 Q 60 20 72 34" opacity="0.7" />
        <path d="M34 60 Q 60 60 72 46" opacity="0.7" />
        <path d="M72 40 L86 40" />
        <path d="M82 37 L86 40 L82 43" />
        <circle cx="72" cy="40" r="3" fill="currentColor" />
      </svg>
    );
  }

  // Programming Techniques: a grid with obstacles and the shortest path round them.
  if (slug === 'programming-techniques') {
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <g opacity="0.3" strokeWidth="1">
          <path d="M10 10 H110 M10 25 H110 M10 40 H110 M10 55 H110 M10 70 H110" />
          <path d="M10 10 V70 M30 10 V70 M50 10 V70 M70 10 V70 M90 10 V70 M110 10 V70" />
        </g>
        <rect x="50" y="25" width="20" height="30" fill="currentColor" opacity="0.25" stroke="none" />
        <rect x="30" y="55" width="20" height="15" fill="currentColor" opacity="0.25" stroke="none" />
        <path d="M20 62 L20 47 L40 47 L40 17 L80 17 L80 32 L100 32" strokeWidth="2.2" />
        <circle cx="20" cy="62" r="3" fill="currentColor" />
        <circle cx="100" cy="32" r="4" />
      </svg>
    );
  }

  // Neural Networks and AI Models: one neuron, which is where that book starts.
  // Three inputs arrive on their weighted lines, the body adds them up, and the
  // bent line of the rectified linear unit leaves on the right.
  if (slug === 'neural-networks') {
    const inputs = [16, 40, 64];
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        {inputs.map((y) => (
          <circle key={`i${y}`} cx="14" cy={y} r="3.5" />
        ))}
        {inputs.map((y) => (
          <path key={`w${y}`} d={`M18 ${y} L46 40`} opacity="0.55" />
        ))}
        <circle cx="54" cy="40" r="9" />
        <path d="M50 40 L58 40 M54 36 L54 44" strokeWidth="1.3" />
        <path d="M63 40 L78 40" />
        <path d="M74 37 L78 40 L74 43" />
        <g transform="translate(82 0)">
          <path d="M0 56 L26 56" opacity="0.4" strokeWidth="1" />
          <path d="M0 20 L0 56" opacity="0.4" strokeWidth="1" />
          <path d="M0 42 L13 42 L26 20" strokeWidth="2.2" />
        </g>
      </svg>
    );
  }

  // Robotics: Lay of the Land: a small network, three layers of neurons joined by
  // weights, for a book that is mostly a map of models.
  if (slug === 'lay-of-the-land') {
    const left = [18, 40, 62];
    const mid = [12, 30, 50, 68];
    const right = [28, 52];
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <g opacity="0.35" strokeWidth="1">
          {left.flatMap((a) => mid.map((b) => <path key={`l${a}-${b}`} d={`M26 ${a} L56 ${b}`} />))}
          {mid.flatMap((a) => right.map((b) => <path key={`r${a}-${b}`} d={`M64 ${a} L92 ${b}`} />))}
        </g>
        {left.map((y) => <circle key={`a${y}`} cx="22" cy={y} r="4" />)}
        {mid.map((y) => <circle key={`b${y}`} cx="60" cy={y} r="4" />)}
        {right.map((y) => <circle key={`c${y}`} cx="96" cy={y} r="4" fill="currentColor" />)}
      </svg>
    );
  }

  // Seeing the Glasses: three tapered glasses on a table, with the camera
  // looking down at them, which is the question the whole book works through.
  if (slug === 'seeing-the-glasses') {
    const glasses = [
      { x: 26, w: 7, h: 20 },
      { x: 52, w: 9, h: 28 },
      { x: 80, w: 6, h: 16 },
    ];
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <path d="M10 66 L110 66" opacity="0.5" />
        {glasses.map((g) => (
          <path key={g.x} d={`M${g.x - g.w - 2} ${66 - g.h} L${g.x - g.w + 1.5} 66 L${g.x + g.w - 1.5} 66 L${g.x + g.w + 2} ${66 - g.h}`} />
        ))}
        <path d="M44 10 L68 10 L68 22 L44 22 Z" />
        <circle cx="56" cy="16" r="3" fill="currentColor" />
        <path d="M52 22 L26 44 M56 22 L52 36 M60 22 L80 48" strokeDasharray="3 4" opacity="0.55" />
      </svg>
    );
  }

  // Pushing the Glasses Apart: two glasses that started together, the gripper
  // jaw that came down between them, and the room the push opened up.
  if (slug === 'pushing-the-glasses-apart') {
    const glass = (x: number, w: number, h: number) =>
      `M${x - w - 2} ${66 - h} L${x - w + 1.5} 66 L${x + w - 1.5} 66 L${x + w + 2} ${66 - h}`;
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <path d="M10 66 L110 66" opacity="0.5" />
        {/* where the two glasses stood before the push */}
        <path d={glass(50, 8, 24)} strokeDasharray="3 3" opacity="0.35" />
        <path d={glass(68, 8, 24)} strokeDasharray="3 3" opacity="0.35" />
        {/* where they stand after it */}
        <path d={glass(28, 8, 24)} />
        <path d={glass(92, 8, 24)} />
        {/* the jaw that came down between them */}
        <path d="M56 8 L56 30 M50 30 L50 44 M62 30 L62 44" />
        {/* the room the push opened */}
        <path d="M40 58 L22 58 M80 58 L98 58" opacity="0.8" />
        <path d="M26 55 L22 58 L26 61 M94 55 L98 58 L94 61" opacity="0.8" />
      </svg>
    );
  }

  // Clearing the Table: three glasses that already have room between them, and
  // the jaw carrying its own small camera, which sees only a short way ahead.
  // There is no camera above the table, which is the one thing this book changes.
  if (slug === 'clearing-the-table') {
    const glass = (x: number, w: number, h: number) =>
      `M${x - w - 2} ${66 - h} L${x - w + 1.5} 66 L${x + w - 1.5} 66 L${x + w + 2} ${66 - h}`;
    return (
      <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
        <path d="M10 66 L110 66" opacity="0.5" />
        {/* three glasses, each with room around it */}
        <path d={glass(20, 7, 22)} />
        <path d={glass(56, 7, 22)} />
        <path d={glass(98, 7, 22)} />
        {/* the jaw, between two of them */}
        <path d="M77 6 L77 26 M71 26 L83 26 M71 26 L71 40 M83 26 L83 40" />
        {/* the small camera on the jaw, and its short view */}
        <rect x="79" y="14" width="8" height="6" rx="1" />
        <path d="M87 17 L98 28 M87 19 L93 33" strokeDasharray="2 3" opacity="0.6" />
      </svg>
    );
  }

  // Frameworks, and the fallback: an arm on a grid, reaching for a part.
  return (
    <svg className="book-glyph" viewBox="0 0 120 80" aria-hidden {...common}>
      <path d="M6 70 L114 70" opacity="0.5" />
      <path d="M14 76 L106 76" opacity="0.25" />
      <rect x="22" y="62" width="20" height="8" rx="2" />
      <circle cx="32" cy="56" r="4" />
      <path d="M32 56 L56 30" />
      <circle cx="56" cy="30" r="3.5" />
      <path d="M56 30 L84 40" />
      <path d="M84 40 L90 36 M84 40 L90 46" />
      <rect x="88" y="54" width="14" height="16" rx="1.5" />
    </svg>
  );
}
