// Display text for the mini books. The structure itself comes from the
// folders in docs/: each top-level folder is a book, each folder or .md file
// inside a book is a chapter, and each .md file in a chapter is a section, all
// in the order their number prefixes give (docs/01_robotics-intro/03_arm).
//
// Books and chapters are keyed by folder name without the number prefix. A
// book not listed in BOOK_INFO still appears, titled from its folder name, and
// a chapter not listed in CHAPTER_TITLES uses the title of its first document.

export type Accent =
  | 'teal' | 'violet' | 'amber' | 'blue' | 'green' | 'rose' | 'gold' | 'indigo'
  | 'cyan' | 'slate';

import type { AuthorId } from './authors';

export type BookInfo = {
  title: string;
  // A one- or two-word name for the header, where six full titles do not fit.
  shortTitle: string;
  subtitle: string;
  description: string;
  accent: Accent;
  // Who wrote the book, from AUTHORS in lib/authors.ts. Every page of the book
  // shows them and names them to search engines as its authors.
  authors: AuthorId[];
};

export const ACCENTS: Accent[] = [
  'teal', 'violet', 'amber', 'blue', 'green', 'rose', 'gold', 'indigo', 'cyan', 'slate',
];

// The books are grouped into parts. A part is a shelf: several books that
// belong together. The word "section" is already taken here, because a section
// is one document inside a chapter, so these groups are called parts instead.
//
// Each part lists its books by folder name without the number prefix, and the
// order below is the order they are shown in. A book that no part lists still
// appears, in a part of its own at the end, so adding a book never makes it
// disappear from the site.

export type Part = {
  slug: string;
  title: string;
  /** Two or three words for the header, where the full title does not fit. */
  shortTitle: string;
  /** One sentence saying who the part is for and what it covers. */
  blurb: string;
  books: string[];
};

export const PARTS: Part[] = [
  {
    slug: 'foundation',
    title: 'Robotics Foundation',
    shortTitle: 'Foundation',
    blurb:
      'Start here. These five books build the ground every robot arm stands on: the Python and the maths, how a camera turns the world into numbers, the simulators and frameworks the field is built on, ROS, the software the parts talk through, and how a neural network works, from a single neuron worked out by hand up to the models that drive an arm today.',
    books: ['robotics-intro', 'perception', 'frameworks', 'ros-and-rviz', 'neural-networks'],
  },
  {
    slug: 'techniques-and-models',
    title: 'Techniques and Models',
    shortTitle: 'Techniques & Models',
    blurb:
      'The methods themselves. The first book holds the techniques somebody wrote down, each explained on its own and with where it is the right tool. The second is a map of what goes into a robot arm today: the models and tools in use in 2026, area by area, with what is coming next and what was recently replaced.',
    books: ['programming-techniques', 'lay-of-the-land'],
  },
  {
    slug: 'by-example',
    title: 'Robotics by Example',
    shortTitle: 'By Example',
    blurb:
      'Three problems from one work cell, each followed the whole way down. Instead of explaining a method and then showing a use for it, these books start with a table, a camera and a job to do, build six quite different answers to the same job, and measure all six against one another with the same examiner. The first book is about seeing, the second is about moving, and the third removes the help the second was given.',
    books: ['seeing-the-glasses', 'pushing-the-glasses-apart', 'clearing-the-table'],
  },
];

export const BOOK_INFO: Record<string, BookInfo> = {
  'robotics-intro': {
    title: 'Robot Arm Basics',
    shortTitle: 'Basics',
    subtitle: 'Python, maths, frames, kinematics and arm types',
    description:
      'Start here if you know nothing about robots. The Python and NumPy that robot code is written in, the angles, vectors and matrices an arm needs, frames and transforms, forward and inverse kinematics, and the common kinds of robot arm, with the six-joint arm in detail.',
    accent: 'teal',
    authors: ['hassaan', 'robin'],
  },
  perception: {
    title: 'Perception',
    shortTitle: 'Perception',
    subtitle: 'Cameras, depth and finding objects',
    description:
      'How a camera turns the world into pixels, how to turn pixels back into points, and how a robot finds an object and measures its size and pose, with the techniques, models and licences compared.',
    accent: 'violet',
    authors: ['hassaan', 'robin'],
  },
  frameworks: {
    title: 'Frameworks & Manipulation',
    shortTitle: 'Frameworks',
    subtitle: 'MuJoCo, Gazebo, MoveIt and training arms',
    description:
      'The tools and simulators the field is built on, MuJoCo and Gazebo among them, and what you do with them: gripping, moving an arm, programming and training one or two arms, worked case studies, and what changed at the frontier in 2026.',
    accent: 'amber',
    authors: ['robin', 'hassaan'],
  },
  'ros-and-rviz': {
    title: 'ROS and RViz',
    shortTitle: 'ROS',
    subtitle: 'The robot software stack and its 3D viewer',
    description:
      'What ROS is and how its programs talk to each other, one small program per idea, then a camera, an arm and the two together. It ends with RViz, the 3D viewer that shows you what the robot thinks is happening.',
    accent: 'blue',
    authors: ['hassaan', 'robin'],
  },
  'programming-techniques': {
    title: 'Programming Techniques',
    shortTitle: 'Techniques',
    subtitle: 'The algorithms robot arm software is built from',
    description:
      'The written, language-independent techniques behind seeing, planning and moving: camera geometry, pose from points and calibration, matching and registration, least squares, RANSAC and filters, masks, clustering and 3D maps, sampling-based planning, inverse kinematics and MPC, PID, dynamics and safety monitoring, and state machines and behaviour trees. Each chapter puts the most used techniques first. Each page says where a technique is used on an arm, where it fails, and which library already does it.',
    accent: 'green',
    authors: ['robin'],
  },
  'seeing-the-glasses': {
    title: 'Seeing the Glasses',
    shortTitle: 'Seeing',
    subtitle: 'One perception problem, answered six ways and measured',
    description:
      'Several glasses of one kind stand on a table, and the arm has to work out which pixels belong to which glass. This book follows that single question the whole way down: what the camera can and cannot see, why a glass standing behind another is in no picture at all, and six quite different ways to answer it. One is a written rule with nothing fitted to anything, one is a small network trained in this cell from nothing, and four start from weights somebody else fitted to photographs of the everyday world. All six are built, and all six are scored by the same examiner, so the differences between them are measured rather than argued. The programs are in the repository, and each solution names the folder it was built in.',
    accent: 'cyan',
    authors: ['robin'],
  },
  'pushing-the-glasses-apart': {
    title: 'Pushing the Glasses Apart',
    shortTitle: 'Pushing',
    subtitle: 'One manipulation problem, answered six ways and measured',
    description:
      'The glasses stand too close together for the gripper to reach between them, so the arm has to drag them apart without knocking any of them over. This book answers that six ways, from a single fixed nudge with nothing learned at all, through a model that ranks pushes the geometry proposed, to a borrowed robot foundation model fine-tuned on this cell. All six are built and scored by one examiner, and the result is worth the reading: nothing learned beats the written rule here, the one learned method that wins is the one that learned the quantity the geometry gets wrong, and every method that learns something topples at least one glass where the geometry topples none.',
    accent: 'slate',
    authors: ['robin'],
  },
  'clearing-the-table': {
    title: 'Clearing the Table',
    shortTitle: 'Clearing',
    subtitle: 'The same pushing problem, with nobody helping the arm',
    description:
      'The task of the pushing book with two helps removed. The camera above the table is gone, so the arm carries its own camera and has to travel to see. Nothing counts its pushes or tells it when to stop, so it must say itself when the table is done. The same six answers are run again, with fifteen arm minutes for a queue of fifty tables. This book covers only what changed: why looking became most of the work, why every learned answer at first broke glasses or froze, the shared arithmetic that made them safe, and how a learned world model came to lead.',
    accent: 'gold',
    authors: ['robin'],
  },
  'neural-networks': {
    title: 'Neural Networks and AI Models',
    shortTitle: 'Networks',
    subtitle: 'How a model works and how it is trained, from nothing',
    description:
      'For a reader who knows some maths, some science and some programming, and nothing at all about machine learning. It starts with why some jobs cannot be written as rules, works one neuron out by hand, and builds up through layers, loss, gradient descent and backpropagation to the transformer, which nearly every model in use now is made of. It then explains each family in turn: pretraining and fine-tuning, diffusion and flow matching, models that see, language and vision-language models, learning from outcomes, the policies that move an arm, and world models. It ends with what it takes to run a model on a real robot and judge honestly whether it works.',
    accent: 'indigo',
    authors: ['robin'],
  },
  'lay-of-the-land': {
    title: 'Robotics: Lay of the Land',
    shortTitle: 'Lay of the Land',
    subtitle: 'What goes into a robot arm today',
    description:
      'A map of the building blocks used in arm-based robotics in 2026, one area per chapter: vision, grasping, action and policies, motion planning and control, touch and force sensing, and handling failures. Each of the first five areas sorts its models into those in use now, those coming next and those recently replaced, gives every model an architecture overview, and for vision and policies also covers the techniques, pipelines and tools around them. The last chapter explains how a robot prevents, notices and recovers from failures, and the numbers used to measure it.',
    accent: 'rose',
    authors: ['robin'],
  },
};

// Display names for chapters. A chapter not listed here uses the title of its
// first document.
export const CHAPTER_TITLES: Record<string, string> = {
  'python-and-numpy': 'Python and NumPy',
  maths: 'Angles, Vectors and Matrices',
  arm: 'Frames, Position and Transforms',
  kinematics: 'Forward and Inverse Kinematics',
  'arm-types': 'Joints and Types of Arm',
  ros: 'ROS Basics',
  rviz: 'RViz and the 3D View',
  camera: 'Cameras',
  'object-perception': 'Object Perception',
  gripping: 'Gripping',
  'arm-movement': 'Arm Movement',
  'tools-and-libraries': 'Tools and Libraries',
  'one-arm-training': 'Programming and Training One Arm',
  'two-arm-training': 'Two-Arm Training',
  'two-arm-manipulation': 'Two-Arm Manipulation',
  'stone-stacking': 'Case Study: Stone Stacking',
  frontier: 'The Frontier',
  'what-learning-means': 'What Learning From Data Means',
  'inside-a-network': 'Inside a Neural Network',
  'how-training-works': 'How Training Works',
  'making-training-work': 'Making Training Work',
  'turning-the-world-into-numbers': 'Turning the World Into Numbers',
  'the-transformer': 'The Transformer',
  'pretraining-and-adapting': 'Pretraining and Adapting',
  'models-that-generate': 'Models That Generate',
  'models-that-see': 'Models That See',
  'how-vision-networks-see': 'How Vision Networks See',
  'language-and-multimodal-models': 'Language and Multimodal Models',
  'learning-from-outcomes': 'Learning From Outcomes',
  'models-that-act': 'Models That Act',
  'starting-your-own-model': 'Starting a Model of Your Own',
  'using-a-model-for-real': 'Using a Model For Real',
  vision: 'Vision',
  grasping: 'Grasping',
  'action-and-policies': 'Action & Policies',
  'motion-planning-and-control': 'Motion Planning & Control',
  'touch-and-force-sensing': 'Touch & Force Sensing',
  'handling-failures': 'Handling Failures',
  'what-techniques-are': 'What Techniques Are',
  'geometry-and-cameras': 'Geometry and Cameras',
  'searching-and-matching': 'Searching and Matching',
  'fitting-and-estimation': 'Fitting and Estimation',
  'image-and-point-cloud-processing': 'Image and Point Cloud Processing',
  'planning-and-search': 'Planning and Search',
  'control-and-motion': 'Control and Motion',
  'decisions-and-task-logic': 'Decisions and Task Logic',
  'the-cell': 'The Cell Everything Happens In',
  'the-problem': 'The Problem',
  'the-examiner': 'The Examiner',
  'the-six-solutions': 'The Six Solutions',
  'the-results': 'The Results',
  'how-a-mask-becomes-a-record': 'How a Mask Becomes a Record',
  // The six ways of telling the glasses apart, one chapter each.
  'rules-on-the-table': 'Solution 1: Rules on the Table',
  'a-network-trained-from-scratch': 'Solution 2: A Network Trained From Scratch',
  'a-borrowed-model-as-it-downloads': 'Solution 3: A Borrowed Model, as It Downloads',
  'the-same-model-fine-tuned': 'Solution 4: The Same Model, Fine-Tuned',
  'a-foundation-model-with-a-keeper': 'Solution 5: A Foundation Model With a Keeper',
  'a-transformer-segmenter-fine-tuned': 'Solution 6: A Transformer Segmenter, Fine-Tuned',
  // The six ways of pushing them apart, one chapter each.
  'one-fixed-nudge': 'Solution 1: One Fixed Nudge',
  'geometry-generates-a-model-ranks': 'Solution 2: Geometry Generates, a Model Ranks',
  'imitation-from-demonstrations': 'Solution 3: Imitation From Demonstrations',
  'a-world-model-then-plan-with-it': 'Solution 4: A World Model, Then Plan With It',
  'a-foundation-model-as-it-downloads': 'Solution 5: A Foundation Model as It Downloads',
  'the-same-model-fine-tuned-here': 'Solution 6: The Same Model, Fine-Tuned Here',
  'a-newer-larger-model-fine-tuned-here': 'Solution 7: A Newer, Larger Model, Fine-Tuned Here',
  'the-seven-solutions': 'The Seven Solutions',
  'what-every-solution-had-to-add': 'What Every Solution Had to Add',
};
