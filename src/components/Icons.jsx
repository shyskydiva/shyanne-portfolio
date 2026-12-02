/* Small inline SVG icons. `currentColor` means they take the text
   color of whatever they sit inside, so they re-color with the theme.
   aria-hidden hides them from screen readers (the button labels do the talking). */

const base = {
  width: 24,   /* 24px icon + 10px padding = 44px round button, as in Figma */
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const MoonIcon = () => (
  <svg {...base} strokeWidth="2.2">
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export const SunIcon = () => (
  <svg {...base} strokeWidth="2.2">
    <circle cx="12" cy="12" r="4.5" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const MenuIcon = () => (
  <svg {...base} strokeWidth="2.4">
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = () => (
  <svg {...base} strokeWidth="2.4">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

/* Four-point sparkle in front of the kicker text — filled, 14px (Figma) */
export const SparkleIcon = () => (
  <svg {...base} width={14} height={14} fill="currentColor" stroke="none">
    <path d="M12 0c.9 6.4 5.6 11.1 12 12-6.4.9-11.1 5.6-12 12-.9-6.4-5.6-11.1-12-12C6.4 11.1 11.1 6.4 12 0z" />
  </svg>
);

/* Little filled cloud — the Contact page kicker icon, 14px wide (Figma) */
export const CloudIcon = () => (
  <svg {...base} width={14} height={9} viewBox="0 -1 24 15" fill="currentColor" stroke="none">
    <path d="M6 14a5 5 0 0 1-.6-10A6.5 6.5 0 0 1 17.6 3.2 5.4 5.4 0 1 1 18.5 14z" />
  </svg>
);

/* Arrow for the "float to my projects" button — points down to Featured Projects */
export const ArrowDownIcon = () => (
  <svg {...base} width={20} height={20} strokeWidth="2.6">
    <path d="M12 5v14M6 13l6 6 6-6" />
  </svg>
);

/* Open book — the "Studying" card on the About page */
export const BookIcon = () => (
  <svg {...base} strokeWidth="2.2">
    <path d="M12 6.5C10 5 7 4.5 3 5v13c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5zM12 6.5v13" />
  </svg>
);

/* ---------- Contact page ---------- */

/* Envelope — Email card */
export const MailIcon = () => (
  <svg {...base} strokeWidth="2">
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
  </svg>
);

/* LinkedIn "in" mark — LinkedIn card */
export const LinkedInIcon = () => (
  <svg {...base} fill="currentColor" stroke="none">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5z" />
  </svg>
);

/* GitHub octocat mark — GitHub card */
export const GitHubIcon = () => (
  <svg {...base} fill="currentColor" stroke="none">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);

/* Paper plane — "send it off" button, 14px (Figma) */
export const SendIcon = () => (
  <svg {...base} width={14} height={14} strokeWidth="2.4">
    <path d="M21.5 2.5L10.5 13.5M21.5 2.5l-7 19-4-8-8-4 19-7z" />
  </svg>
);

/* Small chevron — the dropdown arrow on select fields */
export const ChevronDownIcon = () => (
  <svg {...base} width={12} height={12} strokeWidth="2.6">
    <path d="M5 9l7 7 7-7" />
  </svg>
);
