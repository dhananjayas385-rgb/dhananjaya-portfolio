/**
 * Central portfolio data — Dhananjaya S.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it is true: no invented numbers, dates or links.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/**
 * Flip to `true` after you drop your photos in the project root and run `npm run images`
 * (see README → "Add your photo"). Until then a placeholder silhouette is shown.
 */
const HAS_PHOTO = true;

export const profile = {
  fullName: 'Dhananjaya S.',
  displayName: 'Dhananjaya S.',
  firstName: 'DHANANJAYA',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DHANANJAYA ORIGINAL',
  role: 'ISE Student · Data Engineering + AI',
  tagline: ['ISE Student', 'Data Engineering', 'AI'],
  intro:
    'An Information Science and Engineering student at P.E.S. College of Engineering, Mandya — turning ideas into practical software and exploring data engineering, cloud and AI through hands-on projects.',
  location: 'Mandya, Karnataka',
  email: 'dhananjayas385@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dhananjaya-s-065a5932b',
    github: 'https://github.com/dhananjayas385-rgb',
  },
  /**
   * Path to your resume PDF, e.g. '/assets/Dhananjaya_S_Resume.pdf' (put the file in public/assets/).
   * While this is empty, the PDF download buttons are hidden and the designed resume sheet is shown instead.
   */
  resumePdf: '',
  resumeFileName: 'Dhananjaya_S_Resume.pdf',
  portrait: HAS_PHOTO
    ? {
        src: '/assets/portrait-720.webp',
        srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
        alt: 'Portrait of Dhananjaya S.',
      }
    : {
        src: '/assets/portrait-placeholder.svg',
        srcSet: undefined as string | undefined,
        alt: 'Placeholder portrait for Dhananjaya S.',
      },
  interests: ['Python Development', 'Data Engineering', 'Artificial Intelligence', 'Cloud Computing'],
  languages: ['Kannada', 'English', 'Hindi'],
};

export const education = [
  {
    school: 'P.E.S. College of Engineering',
    place: 'Mandya',
    degree: 'B.E. — Information Science and Engineering',
    period: '2024 – 2028 (Expected)',
    score: 'CGPA 9.14',
  },
];

/** No formal work experience yet — the resume sheet hides this block while the list is empty. */
export const experience: { company: string; role: string; place: string; period: string; points: string[] }[] = [];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  /** Delivery status shown on cards and in the overlay (the source material has no dates). */
  status: 'Completed' | 'In progress';
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when there is no public repository — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  motif: 'drop' | 'grid' | 'cloud' | 'community';
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const projects: Project[] = [
  {
    id: 'blood-bank',
    title: 'Blood Bank Management System',
    status: 'Completed',
    genre: 'Django • Web Application',
    logline: 'A Django web application that manages blood bank operations, donor information and blood requests.',
    stack: ['Python', 'Django', 'HTML', 'CSS'],
    build: [
      'A Django-based web application to manage blood bank operations, including donor information and blood requests.',
    ],
    features: ['Blood bank operations management', 'Donor information', 'Blood requests'],
    metrics: [
      { value: 'Completed', label: 'status' },
      { value: 'Django', label: 'framework' },
      { value: '4', label: 'technologies used' },
    ],
    palette: crimson,
    motif: 'drop',
  },
  {
    id: 'vehicle-parking',
    title: 'Vehicle Parking Management System',
    status: 'Completed',
    genre: 'Academic Project • Management System',
    logline: 'An academic project for managing vehicle parking operations and organising parking-related information.',
    stack: ['Programming', 'Management System'],
    build: [
      'An academic project focused on managing vehicle parking operations and organising parking-related information.',
    ],
    features: ['Vehicle parking operations', 'Organised parking-related information'],
    metrics: [
      { value: 'Completed', label: 'status' },
      { value: 'Academic', label: 'project type' },
    ],
    palette: amber,
    motif: 'grid',
  },
  {
    id: 'aws-cloud-mini',
    title: 'AWS Cloud Mini Project',
    status: 'In progress',
    genre: 'Cloud • Database Connectivity',
    logline: 'A cloud project built around AWS services, database connectivity and cloud resource management.',
    stack: ['AWS', 'RDS', 'S3', 'Cloud'],
    build: [
      'A cloud-based project involving AWS services, database connectivity and cloud resource management.',
    ],
    features: ['AWS services', 'Database connectivity (RDS)', 'Storage (S3)', 'Cloud resource management'],
    metrics: [
      { value: 'In progress', label: 'status' },
      { value: 'AWS', label: 'platform' },
      { value: '4', label: 'technologies used' },
    ],
    palette: ocean,
    motif: 'cloud',
  },
  {
    id: 'ykp-platform',
    title: 'YKP – Public Platform',
    status: 'In progress',
    genre: 'Community Platform • React',
    logline: 'A public engagement platform for opinion polls, local updates and community participation.',
    stack: ['React', 'Community', 'Digital Platform'],
    build: [
      'A public engagement platform focused on public opinion polls, local updates and community participation.',
    ],
    features: ['Public opinion polls', 'Local updates', 'Community participation'],
    metrics: [
      { value: 'In progress', label: 'status' },
      { value: 'React', label: 'front end' },
      { value: '3', label: 'core features' },
    ],
    palette: violet,
    motif: 'community',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'cgpa',
    title: 'CGPA 9.14',
    org: 'B.E. Information Science & Engineering',
    detail: 'Current CGPA at P.E.S. College of Engineering, Mandya.',
    laurel: 'Academics',
  },
  {
    id: 'coursera',
    title: '4 Courses',
    org: 'Coursera',
    detail: 'Data Structures and Algorithms, Django web applications, Prompt Engineering and Python for Beginners.',
    laurel: 'Completed',
  },
  {
    id: 'facebook',
    title: '5.5K Followers',
    org: 'Facebook',
    detail: 'Created and grew a content page with a real audience through consistent posting and engagement.',
    laurel: 'Community',
  },
  {
    id: 'instagram',
    title: '3.3K Followers',
    org: 'Instagram',
    detail: 'Built a second content page with an engaged audience — growing digital communities.',
    laurel: 'Community',
  },
  {
    id: 'languages',
    title: '3 Languages',
    org: 'Kannada • English • Hindi',
    detail: 'Comfortable communicating across three languages.',
    laurel: 'Multilingual',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

/** Add a `link` (credential URL) to any entry and the card becomes clickable. */
export const certifications: Certification[] = [
  { issuer: 'Coursera', name: 'Data Structures and Algorithms' },
  { issuer: 'Coursera', name: 'Building Web Applications Using Django' },
  { issuer: 'Coursera', name: 'Prompt Engineering' },
  { issuer: 'Coursera', name: 'Python for Beginners' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'The foundations',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Focus' },
      { name: 'C', mono: 'C' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Interfaces & server-side apps',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'React', mono: 'Re' },
      { name: 'Django', mono: 'Dj' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured data',
    skills: [{ name: 'SQL', mono: 'Sq' }],
  },
  {
    id: 'cloud',
    title: 'Cloud & Tools',
    subtitle: 'Shipping & collaboration',
    skills: [
      { name: 'AWS Fundamentals', mono: 'Aw' },
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
  {
    id: 'interests',
    title: 'Exploring',
    subtitle: 'Coming soon to the series',
    skills: [
      { name: 'Data Engineering', mono: 'De' },
      { name: 'Artificial Intelligence', mono: 'Ai' },
      { name: 'Cloud Computing', mono: 'Cc' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects or courses above.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['Blood Bank Management System', 'Coursera: Python for Beginners'],
  JavaScript: ['YKP – Public Platform (React)'],
  HTML: ['Blood Bank Management System'],
  CSS: ['Blood Bank Management System'],
  React: ['YKP – Public Platform'],
  Django: ['Blood Bank Management System', 'Coursera: Building Web Applications Using Django'],
  'AWS Fundamentals': ['AWS Cloud Mini Project'],
  GitHub: ['Project hosting & version control'],
  'Data Engineering': ['Current focus alongside Python & SQL'],
  'Artificial Intelligence': ['Coursera: Prompt Engineering'],
  'Cloud Computing': ['AWS Cloud Mini Project'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2024 – Present',
    synopsis: 'B.E. in Information Science and Engineering at P.E.S. College of Engineering, Mandya.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Engineer',
        description: 'Information Science and Engineering at P.E.S. College of Engineering, Mandya — currently holding a CGPA of 9.14.',
        tags: ['B.E.', 'ISE', 'CGPA 9.14'],
        runtime: '2024 – 2028 (expected)',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Multilingual',
        description: 'Communicating in Kannada, English and Hindi.',
        tags: ['Kannada', 'English', 'Hindi'],
        runtime: '3 languages',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Learning by Doing',
    period: 'Coursera',
    synopsis: 'Four completed courses that built the foundations — algorithms, Python, web development and AI prompting.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Foundations',
        description: 'Python for Beginners and Data Structures and Algorithms — the programming core.',
        tags: ['Python', 'DSA'],
        runtime: '2 courses',
        palette: jade,
      },
      {
        code: 'S02 E02',
        title: 'The Web Developer',
        description: 'Building Web Applications Using Django — server-side web development with Python.',
        tags: ['Django', 'Web'],
        runtime: '1 course',
        palette: ocean,
      },
      {
        code: 'S02 E03',
        title: 'The Prompt Engineer',
        description: 'Prompt Engineering — getting useful results from modern AI tools.',
        tags: ['AI', 'Prompt Engineering'],
        runtime: '1 course',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Building Projects',
    period: 'Academic & personal',
    synopsis: 'Four Originals — two completed, two in production.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Django Build',
        description: 'Blood Bank Management System — donor information and blood requests in a Django web app.',
        tags: ['Python', 'Django', 'HTML', 'CSS'],
        runtime: 'Completed',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'The Operator',
        description: 'Vehicle Parking Management System — managing parking operations and information.',
        tags: ['Academic', 'Management System'],
        runtime: 'Completed',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'The Cloud Build',
        description: 'AWS Cloud Mini Project — AWS services, database connectivity and cloud resource management.',
        tags: ['AWS', 'RDS', 'S3'],
        runtime: 'In progress',
        palette: ocean,
      },
      {
        code: 'S03 E04',
        title: 'The Community Platform',
        description: 'YKP – Public Platform — opinion polls, local updates and community participation.',
        tags: ['React', 'Community'],
        runtime: 'In progress',
        palette: violet,
      },
    ],
  },
  {
    number: 4,
    title: 'The Creator',
    period: 'Alongside the code',
    synopsis: 'Content pages with a real audience, grown through consistent posting and engagement.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Audience',
        description: 'Growing digital communities — 5.5K followers on Facebook and 3.3K on Instagram.',
        tags: ['Facebook 5.5K', 'Instagram 3.3K'],
        runtime: 'Ongoing',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The interests point to the next arc of the story.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Deepening Python, SQL and AWS while building Data Engineering and AI projects.',
        tags: ['Python', 'SQL', 'AWS', 'Data Engineering', 'AI'],
        runtime: 'In production',
        palette: violet,
      },
      {
        code: 'S05 E02',
        title: 'The Graduate',
        description: 'Expected graduation in 2028 with a B.E. in Information Science and Engineering.',
        tags: ['2028', 'B.E. ISE'],
        runtime: 'Coming 2028',
        palette: amber,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Academic high', title: 'CGPA 9.14', detail: 'B.E. ISE • P.E.S. College of Engineering', palette: jade },
  { label: 'Core language', title: 'Python', detail: 'Python • SQL • AWS', palette: amber },
  { label: 'The Django Original', title: 'Blood Bank System', detail: 'Donors & blood requests', palette: crimson },
  { label: 'In production', title: 'AWS Cloud Mini', detail: 'RDS • S3 • cloud resources', palette: ocean },
  { label: 'Community build', title: 'YKP Platform', detail: 'Polls • local updates • participation', palette: violet },
  { label: 'Learning arc', title: '4 Courses', detail: 'DSA • Django • Prompting • Python', palette: jade },
  { label: 'The audience', title: '8.8K', detail: 'Facebook 5.5K + Instagram 3.3K followers', palette: amber },
  { label: 'Current focus', title: 'Data + AI', detail: 'Data Engineering, AI & Cloud', palette: ocean },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.E. · ISE',
    lines: ['P.E.S. College of Engineering, Mandya', '2024 – 2028 (Expected)'],
    chips: ['CGPA 9.14'],
  },
  {
    kicker: 'Skills',
    title: 'Python first.',
    lines: ['Python, C, JavaScript · HTML, CSS, React, Django', 'SQL · AWS Fundamentals · Git & GitHub'],
    chips: ['Python', 'Django', 'React', 'SQL', 'AWS', 'Git'],
  },
  {
    kicker: 'Learning',
    title: 'Four Courses',
    lines: ['Data Structures and Algorithms', 'Building Web Applications Using Django', 'Prompt Engineering · Python for Beginners'],
  },
  {
    kicker: 'Projects',
    title: 'Four Originals',
    lines: ['Blood Bank Management System — Django', 'Vehicle Parking Management System', 'AWS Cloud Mini Project · YKP – Public Platform'],
  },
  {
    kicker: 'Community',
    title: 'Growing Audiences',
    lines: ['5.5K followers on Facebook', '3.3K followers on Instagram'],
  },
  {
    kicker: 'Current mission',
    title: 'Now exploring',
    lines: ['Data Engineering · Artificial Intelligence · Cloud Computing'],
  },
];

export type ProfileId = 'dhananjaya' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'dhananjaya',
    name: 'Dhananjaya',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & interests', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} highlights`, palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Courses`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & contact', palette: violet },
};
