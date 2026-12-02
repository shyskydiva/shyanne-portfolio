/* Site-wide content in one place, so text and links are easy to update. */
export const site = {
  name: 'Shyanne Cortes',
  location: 'Rochester, NY',
  email: 'ShyanneCortes@gmail.com',
  github: 'https://github.com/shyskydiva',
  linkedin: 'https://www.linkedin.com/in/shyanne-cortes-2806912bb',
  resume: '/shyanne-cortes-resume.pdf', // put the PDF in /public
  contactEndpoint: '/api/contact.php', // PHP script that saves form messages to MySQL (to be built)
};

export const currentRole = {
  title: 'Test Engineer Co-op @ Amplify',
  summary: 'Migrating test suites to Python with pytest, building API and load tests, and tracking down issues with Datadog and CloudWatch.',
  dates: 'May - Dec 2026',
  progress: 7, // months done out of 8 — fills the little progress bar
  total: 8,
};

export const highlights = [
  { text: 'Resident Advisor', date: 'Jan 2024 - Present' },
  { text: 'Teaching Assistant: Introduction to Database and Modeling', date: 'Aug 2026 - Present' },
  { text: 'Teaching Assistant: Database Connectivity and Access', date: 'May 2024 - May 2026' },
  { text: 'Programs Chair: National Society of Black Engineers (NSBE)', date: 'Aug 2025 - May 2026' },
  { text: 'Secretary: Caribbean Student Association (CSA)', date: 'Aug 2024 - Mar 2025' },
  { text: 'Vice President: User Experience Club (UX Club)', date: 'Jan 2023 - May 2023' },
];

/* About page — bio paragraphs, the three fact cards, and what you're looking for.
   Each fact's `icon` picks an icon in About.jsx: 'cloud', 'book' or 'moon'. */
export const about = {
  bio: [
    "I'm a 5th year Web and Mobile Computing student at RIT who loves the part of software people actually see and touch. I like figuring out why something feels confusing, then making it feel obvious.",
    "Outside of class I'm a TA and an RA, so I spend a lot of my time helping people get unstuck. That shows up in how I build: full-stack apps that are reliable on the inside and friendly on the outside.",
  ],
  facts: [
    { icon: 'cloud', title: 'Based in', text: 'Rochester, NY' },
    { icon: 'book', title: 'Studying', text: 'Web and Mobile Computing, RIT' },
    { icon: 'moon', title: 'Off the clock', text: 'Reading, Minecraft, Anime' },
  ],
  lookingFor: 'Full-time full-stack, software developer or UX roles, starting May 2027.',
};

export const experience = [
  {
    role: 'Test Engineer Co-op',
    org: 'Amplify',
    dates: 'May - Dec 2026',
    summary:
      'Migrated 4 JavaScript test suites to Python with pytest, built Selenium regression tests in Java, and wrote API and load tests to catch issues before release. Investigated bugs and monitored app health with Datadog and AWS CloudWatch.',
  },
  {
    role: 'Web Developer Intern',
    org: 'Saunders College of Business',
    dates: 'Jan - May 2026',
    summary:
      'Built and maintained responsive pages with PHP (CodeIgniter), HTML, CSS and JavaScript, designing each layout in Figma first. Worked with staff to restructure content and make the site easier to navigate.',
  },
  {
    role: 'Web Designer',
    org: 'Magic Spell Studios',
    dates: 'Mar - Jun 2025',
    summary:
      'Designed and built client-facing websites with HTML, CSS, JavaScript, Wix and Squarespace, then refined them through client feedback to be faster, more responsive and more accessible.',
  },
];


/* Skills shown as tags on the About page — the 12 most relevant to
   full-stack / software developer and UX roles. Order here = order on the page. */
export const skills = [
  'JavaScript / TypeScript',
  'Python',
  'Java',
  'HTML & CSS',
  'React',
  'Node.js',
  'MySQL',
  'MongoDB',
  'AWS',
  'pytest',
  'Figma',
  'UX',
];

/* Also know - :
   PHP, C#, Next.js, Vite, Tailwind CSS, Bootstrap, jQuery, Express, FastAPI,
   CodeIgniter, .NET, REST APIs, PostgreSQL, Selenium, Jest, Playwright, JUnit,
   Postman, Datadog, CloudWatch, Docker, CI/CD, Git, GitHub, Jira, VS Code,
   Agile / Scrum, Project management */

/* Projects — Home shows the ones with featured: true (compact cards);
   the Projects page shows all of them (full cards), filtered by cat. */
export const projects = [
  {
    id: 'pink-lane',
    cat: 'solo',
    label: 'Solo Project',
    title: 'Pink Lane',
    when: '2026',
    thumb: '/images/pink-lane.jpg',
    desc: 'A Rush Hour puzzle solver in Python. Pick an easy, medium or hard board and breadth-first search finds the fewest moves to free your car, wrapped in a bold, arcade-style interface I designed.',
    tags: ['Python', 'Algorithms', 'UI design'],
    links: [
      { label: 'live demo', href: 'https://shyskydiva.github.io/rush-hour-solver/', external: true },
      { label: 'GitHub', href: 'https://github.com/shyskydiva/rush-hour-solver', external: true },
    ],
    featured: true,
  },
  {
    id: 'portfolio',
    cat: 'solo',
    label: 'Solo Project',
    title: 'This Portfolio',
    when: '2026',
    thumb: '/images/portfolio.jpg',
    desc: 'The site you\'re on. Designed in Figma and built from scratch in React, with light and dark themes, a layout that scales from phone to desktop, and a contact form that saves messages to MySQL through PHP.',
    tags: ['React', 'PHP', 'UX', 'MySQL'],
    links: [{ label: 'GitHub', href: 'https://github.com/shyskydiva/shyanne-portfolio', external: true }],
    featured: true,
  },
];
