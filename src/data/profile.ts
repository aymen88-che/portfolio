/**
 * Everything personal on the site lives here.
 * Edit this file to change your text, links, skills or education.
 * Projects live in src/content/projects/ (one Markdown file each).
 */

export interface Profile {
  name: string;
  initials: string;
  title: string;
  tagline: string;
  /** Short sentence used by search engines and link previews. */
  description: string;
  bio: string[];
  location: string;
  school: { name: string; program: string; years: string };
  languages: { name: string; level: string }[];
  email: string;
  links: { github: string; linkedin: string };
  /** Path of your CV inside /public, e.g. "/cv-aymen-cherif.pdf". Leave empty to hide the button. */
  cv: string;
  /** Optional image in /public (e.g. "/avatar.png"). Leave empty to use the "AC" monogram. */
  avatar: string;
  /** What you are looking for. Shown in the hero, the "Open to" card and the contact block. */
  availability: {
    /** Short line for the badge at the top of the page. Leave empty to hide the whole block. */
    badge: string;
    headline: string;
    summary: string;
    offers: { type: string; period: string; detail: string }[];
    fields: string[];
  };
  skills: { group: string; items: string[] }[];
  education: { school: string; program: string; years: string; details: string[] }[];
}

export const profile: Profile = {
  name: 'Aymen Cherif',
  initials: 'AC',
  title: 'Math & Computer Science Student',
  tagline: 'Building things where logic meets code.',
  description:
    'Aymen Cherif — math & computer science student at CY Tech, Paris, looking for a 3-year apprenticeship (Sept 2027 – Aug 2030) and a summer internship in back-end, data, AI or cybersecurity.',
  bio: [
    "I'm a second-year integrated preparatory student at CY Tech in Paris, focused on mathematics and computer science.",
    'I enjoy the moment an abstract idea becomes working code — choosing the right data structure, proving to myself why an algorithm holds, then making it run on real data.',
    "I join the CY Tech engineering cycle in September 2027, and I'm actively looking for a 3-year apprenticeship in back-end development, data, AI or cybersecurity — as well as a summer internship in one of these fields.",
  ],
  location: 'Paris, France',
  school: {
    name: 'CY Tech',
    program: 'Integrated preparatory cycle — Mathematics & Computer Science',
    years: '2025 – 2027',
  },
  languages: [
    { name: 'Arabic', level: 'Native' },
    { name: 'French', level: 'B2' },
    { name: 'English', level: 'B2' },
  ],
  email: 'aymche88@gmail.com',
  links: {
    github: 'https://github.com/aymen88-che',
    linkedin: 'https://www.linkedin.com/in/aymen-cherif-400746235',
  },
  cv: '',
  avatar: '/avatar.svg',
  availability: {
    badge: 'Open to a 3-year apprenticeship · Sept 2027',
    headline: 'Looking for a 3-year apprenticeship',
    summary:
      "I'm in my 2nd year of the pre-engineering cycle at CY Tech and join the engineering cycle in September 2027. I'm actively looking for a 3-year apprenticeship (alternance), and for a summer internship in the same fields.",
    offers: [
      { type: 'Apprenticeship (alternance)', period: 'Sept 2027 – Aug 2030', detail: '3 years, alongside the CY Tech engineering cycle' },
      { type: 'Summer internship', period: 'Summer 2027', detail: 'Before I start the engineering cycle' },
    ],
    fields: ['Back-end development', 'Data', 'AI', 'Cybersecurity'],
  },
  skills: [
    { group: 'Languages', items: ['C', 'Python', 'SQL', 'PHP', 'JavaScript'] },
    { group: 'Web', items: ['CSS', 'DOM', 'AJAX'] },
    { group: 'Computer science', items: ['Data structures', 'AVL trees', 'Linked lists', 'Memory management'] },
    { group: 'Tools', items: ['Git & GitHub', 'Make', 'GCC', 'Valgrind'] },
  ],
  education: [
    {
      school: 'CY Tech — Cergy Paris Université',
      program: 'Integrated preparatory cycle (Pré-ING), Mathematics & Computer Science, physics option',
      years: '2025 – 2027',
      details: [
        'Two-year preparatory track leading into the CY Tech engineering cycle.',
        'Coursework in mathematics, algorithms, C programming, databases and web development.',
      ],
    },
  ],
};
