# Maintenance guide

How to update every part of this portfolio. Each section names the exact file, the
variable to change, and shows the code before and after.

**The golden rule:** almost all content lives in `src/data/`. You should rarely need
to touch a component (`src/components/`) to change text, links or images.

| Folder | What's in it |
|---|---|
| `src/data/` | All content: profile, projects, experience, skills, links, résumé |
| `public/` | Files served as-is: images, the résumé PDF, favicons |
| `src/styles/` | Site-wide CSS: colours, fonts, buttons, layout |
| `src/components/` | React components, each with its own `.css` file next to it |
| `src/pages/` | The home page and the project details page |

**Image paths** in the data files are written *without* a leading slash and are
relative to `public/`. `'images/projects/zaron/home.jpg'` means the file
`public/images/projects/zaron/home.jpg`.

After any change, check it with `npm run dev` (see [§22](#22-run-the-website-locally)).

---

## Contents

1. [Change my profile image](#1-change-my-profile-image)
2. [Update my professional summary](#2-update-my-professional-summary)
3. [Change a project thumbnail](#3-change-a-project-thumbnail)
4. [Add multiple project gallery images](#4-add-multiple-project-gallery-images)
5. [Change a project website URL](#5-change-a-project-website-url)
6. [Add a new project](#6-add-a-new-project)
7. [Edit project details](#7-edit-project-details)
8. [Remove or hide a project](#8-remove-or-hide-a-project)
9. [Change project ordering](#9-change-project-ordering)
10. [Update company experience](#10-update-company-experience)
11. [Update my designation](#11-update-my-designation)
12. [Add a new company](#12-add-a-new-company)
13. [Replace my resume PDF](#13-replace-my-resume-pdf)
14. [Change resume download URL](#14-change-resume-download-url)
15. [Add or remove a technology icon](#15-add-or-remove-a-technology-icon)
16. [Update social media links](#16-update-social-media-links)
17. [Change contact information](#17-change-contact-information)
18. [Change global colors](#18-change-global-colors)
19. [Change typography](#19-change-typography)
20. [Update button styles](#20-update-button-styles)
21. [Modify responsive layouts](#21-modify-responsive-layouts)
22. [Run the website locally](#22-run-the-website-locally)
23. [Build the production application](#23-build-the-production-application)
24. [Troubleshoot common errors](#24-troubleshoot-common-errors)

---

## 1. Change my profile image

- **File:** `src/components/sections/Hero/Hero.jsx`
- **Variable:** `PORTRAIT` (top of the file)
- **Also:** `index.html` (the `preload` line) and `public/images/profile/`

The hero portrait is a cut-out (transparent background) that sits on the blue
circle. Use a PNG or WebP with a transparent background, roughly 600 × 1000 px,
under 150 KB if possible. WebP is best for size.

1. Put the new file in `public/images/profile/`, e.g. `portrait-2027.webp`.
2. Update `PORTRAIT`, including the real pixel width and height of the new image:

```js
// Before
const PORTRAIT = {
  src: 'images/profile/portrait.webp',
  width: 604,
  height: 1000,
}

// After
const PORTRAIT = {
  src: 'images/profile/portrait-2027.webp',
  width: 640,
  height: 1040,
}
```

3. In `index.html`, update the preload line so the browser fetches the new file early:

```html
<!-- Before -->
<link rel="preload" as="image" href="/images/profile/portrait.webp" type="image/webp" fetchpriority="high" />

<!-- After -->
<link rel="preload" as="image" href="/images/profile/portrait-2027.webp" type="image/webp" fetchpriority="high" />
```

If you use a PNG, also change `type="image/webp"` to `type="image/png"`.

**Optional:** the link-preview image `public/images/og-image.jpg` (1200 × 630) also
shows the portrait. Replace it with a new image of the same size if you want it to match.

---

## 2. Update my professional summary

- **File:** `src/data/profile.js`
- **Variable:** `about.summary` (the large opening paragraph in "About") and
  `about.paragraphs` (the smaller paragraphs under it)

```js
// Before
export const about = {
  summary:
    'UI/UX Designer with hands-on experience in digital product design, frontend and backend development. ...',
  paragraphs: [
    'I use Figma and modern development technologies — with AI-assisted workflows — ...',
  ],
}

// After
export const about = {
  summary:
    'Product designer with three years of experience designing and building web applications. ...',
  paragraphs: [
    'I use Figma and modern development technologies ...',
    'A second paragraph is added simply by adding another string to this list.',
  ],
}
```

The short introduction in the hero is `hero.intro` in the same file. Wrap one word in
`*asterisks*` to show it in blue:

```js
// Before
intro: 'I turn business requirements into *intuitive* digital experiences — ...',

// After
intro: 'I design and build *useful* products — from Figma prototypes to production code.',
```

---

## 3. Change a project thumbnail

- **File:** `src/data/projects.js`
- **Variable:** `thumbnail` on the project in `allProjects`

The thumbnail appears on the home-page card and at the top of the project page,
inside a browser-window frame with a **16 : 10** shape. A screenshot of about
1600 × 1000 px, saved as JPG or WebP under ~200 KB, works best.

1. Put the image in `public/images/projects/<project>/`.
2. Point `thumbnail` at it:

```js
// Before
thumbnail: 'images/projects/zaron/home.jpg',

// After
thumbnail: 'images/projects/zaron/home-2027.jpg',
```

Set `thumbnail: null` to show the built-in dashboard illustration instead (used today
by the CRM Dashboard project).

---

## 4. Add multiple project gallery images

- **File:** `src/data/projects.js`
- **Variable:** `gallery` on the project, a list of `{ src, alt }`

The gallery appears on the project page below "Tools & technologies". With one image
it is full width; with two or more it becomes a two-column grid on wider screens.
The `alt` text is also shown as the caption, so write a short description.

```js
// Before
gallery: [],

// After
gallery: [
  {
    src: 'images/projects/perroqueta/products.jpg',
    alt: 'Product listing with category filters',
  },
  {
    src: 'images/projects/perroqueta/admin.jpg',
    alt: 'Admin panel for editing product details',
  },
],
```

Put the image files in `public/images/projects/perroqueta/` first.

---

## 5. Change a project website URL

- **File:** `src/data/projects.js`
- **Variable:** `liveUrl` (and `repositoryUrl` for source code)

```js
// Before
liveUrl: 'https://zaron.vercel.app/',
repositoryUrl: '',

// After
liveUrl: 'https://www.zaronindustries.com/',
repositoryUrl: 'https://github.com/Jothiprakash-07/zaron-website',
```

- `liveUrl` controls the **"Live website"** button on the card, the **"Visit live
  site"** button on the project page, and the address shown in the browser frame.
  Leave it as `''` and those buttons disappear (no broken links).
- `repositoryUrl` adds a **"View code"** button on the project page. Only use a public
  repository you are allowed to share.

---

## 6. Add a new project

- **File:** `src/data/projects.js`
- **Variable:** `allProjects`
- **Also:** images in `public/images/projects/<slug>/`

Copy an existing project block, paste it where you want it in the list (the order of
the list is the order on the site) and fill in every field. The comment at the top of
`projects.js` explains each field.

```js
const allProjects = [
  // ...existing projects...

  // After: a new project added at the end
  {
    id: 'travel-app',
    slug: 'travel-app', // URL becomes #/work/travel-app — lowercase, no spaces
    title: 'Travel Booking App',
    shortTitle: 'Travel App',
    category: 'Mobile App Design',
    status: '', // e.g. 'In Progress', or '' to hide
    shortDescription: 'One or two sentences for the home-page card.',
    overview: 'Opening paragraph for the project page.',
    thumbnail: 'images/projects/travel-app/home.jpg',
    gallery: [],
    liveUrl: '',
    repositoryUrl: '',
    role: ['UI/UX design'],
    technologies: ['Figma'], // names matching src/data/tools.js get an icon
    responsibilities: ['User research', 'Wireframes and prototypes'],
    story: [
      { heading: 'The challenge', body: '...' },
      { heading: 'The approach', body: '...' },
    ],
    highlight: null, // or { value: '12', label: 'screens designed' }
    theme: 'blue', // 'ink', 'blue' or 'rose'
    caseStudyPending: false,
    featured: true,
    hidden: false,
  },
]
```

Rules:
- `id` and `slug` must be unique.
- Fields you don't have yet should be empty (`''`, `[]` or `null`), never placeholder
  text: empty fields are hidden automatically.
- The card number ("04 / 04") and the "Next project" link update by themselves.

---

## 7. Edit project details

- **File:** `src/data/projects.js`
- **Variables:** any field on the project

| What you see | Field |
|---|---|
| Big title on the project page | `title` |
| Title on the home-page card | `shortTitle` |
| "Corporate Website & CMS" label | `category` |
| "In Progress" pill | `status` |
| Card text | `shortDescription` |
| "Overview" section | `overview` |
| "Role" in the header, list of roles | `role` |
| "Role & responsibilities" numbered list | `responsibilities` |
| "The challenge" / "The approach" sections | `story` |
| Chips on the card and "Tools & technologies" | `technologies` |
| Big number on the card ("42 products…") | `highlight` |
| Card and header colour | `theme` |
| "Case study being written up" note | `caseStudyPending` |

```js
// Before
status: 'In Progress',
technologies: ['Figma', 'Web design', 'Frontend', 'CMS', 'Admin panel'],

// After
status: '',
technologies: ['Figma', 'React.js', 'Node.js', 'MongoDB'],
```

---

## 8. Remove or hide a project

- **File:** `src/data/projects.js`
- **Variables:** `hidden` and `featured`

| Goal | Change |
|---|---|
| Remove from the site completely (card and page) | `hidden: true` |
| Remove the card but keep the page reachable by its link | `featured: false` |
| Delete it for good | Remove the whole `{ ... }` block, and its images from `public/images/projects/` |

```js
// Before
featured: true,
hidden: false,

// After: hidden everywhere, but kept in the file for later
featured: true,
hidden: true,
```

`hidden: true` is the safe choice: nothing is lost and you can bring the project back
by setting it to `false`. The Arasfirma project is stored this way today, waiting for
its content.

---

## 9. Change project ordering

- **File:** `src/data/projects.js`
- **Variable:** the order of entries in `allProjects`

The site shows projects in the order they appear in the list. To move a project, cut
its whole `{ ... },` block and paste it in the new position.

```js
// Before
const allProjects = [
  { id: 'zaron', ... },
  { id: 'perroqueta', ... },
  { id: 'crm-dashboard', ... },
]

// After: CRM Dashboard first
const allProjects = [
  { id: 'crm-dashboard', ... },
  { id: 'zaron', ... },
  { id: 'perroqueta', ... },
]
```

The card numbers and "Next project" links follow the new order automatically.

---

## 10. Update company experience

- **File:** `src/data/experience.js`
- **Variable:** `experience`, one entry per job, **newest first**

```js
// Before
{
  company: 'Arasfirma',
  location: 'Avinashi',
  role: 'UI/UX Designer',
  period: 'Feb 2026 – Present',
  current: true,
  highlights: [
    'Design user-centric websites, web applications and admin dashboards using Figma.',
    ...
  ],
},

// After: the job has ended
{
  company: 'Arasfirma',
  location: 'Avinashi',
  role: 'UI/UX Designer',
  period: 'Feb 2026 – Mar 2027',
  current: false,
  highlights: [
    'Design user-centric websites, web applications and admin dashboards using Figma.',
    ...
  ],
},
```

- `current: true` adds the green "Current role" tag, the "Currently … at …" line in
  About, and the "Now" entry in the Résumé section. Only one job should have it.
  If none do, the newest job is shown as "Most recent".
- The "since 2024" year in the hero and About is read from the **last** entry's
  `period`, so keep the list in date order.
- The number of roles in the hero card counts this list automatically.

---

## 11. Update my designation

- **File:** `src/data/profile.js`
- **Variable:** `person`

| Field | Where it appears |
|---|---|
| `titles` | Browser tab title, hero label, the hero heading read by screen readers |
| `headline` | Résumé card in the hero |
| `resumeHeadline` | Résumé preview in the Résumé section |
| `hero.ringText` | Text running around the portrait |

```js
// Before
titles: ['UI/UX Designer', 'AI-Assisted Developer'],
headline: 'UI/UX designer & AI-assisted developer',
resumeHeadline: 'UI/UX Designer | AI-Assisted Developer',

// After
titles: ['Product Designer', 'Frontend Developer'],
headline: 'Product designer & frontend developer',
resumeHeadline: 'Product Designer | Frontend Developer',
```

Also update these by hand, because they are not built from the data files:
- `index.html`: the `<title>`, `description`, `og:title`, `og:image:alt` and `twitter:title`
  lines. These are what search engines and link previews read before the page loads.
- `public/images/og-image.jpg` if you want the share image to show the new title.

Your job title for a specific company is `role` in `src/data/experience.js` ([§10](#10-update-company-experience)).

---

## 12. Add a new company

- **File:** `src/data/experience.js`
- **Variable:** `experience`

Add a new entry at the **top** of the list (newest first). If it is your current job,
set `current: true` on it and `current: false` on the previous one.

```js
// Before
export const experience = [
  {
    company: 'Arasfirma',
    ...
    current: true,
  },
  ...
]

// After
export const experience = [
  {
    company: 'New Company Pvt. Ltd.',
    location: 'Bengaluru',
    role: 'Senior UI/UX Designer',
    period: 'Apr 2027 – Present',
    current: true,
    highlights: [
      'What you are responsible for, one point per line.',
    ],
  },
  {
    company: 'Arasfirma',
    ...
    period: 'Feb 2026 – Mar 2027',
    current: false,
  },
  ...
]
```

Update your résumé PDF as well ([§13](#13-replace-my-resume-pdf)) so both match.

---

## 13. Replace my resume PDF

- **File:** `public/resume/jothi-prakash-cv.pdf`
- **Variable:** `resume.pageCount` in `src/data/resume.js`

1. Replace `public/resume/jothi-prakash-cv.pdf` with your new PDF, **keeping the same file name**.
2. If the number of pages changed, update `pageCount` (shown as "PDF · 2 pages"):

```js
// Before
pageCount: 2,

// After
pageCount: 3,
```

Nothing else is needed: "Download CV" (in the hero and the Résumé section) and
"View in browser" all point at this file.
Visitors who downloaded the old one may see a cached copy for a short while.

---

## 14. Change resume download URL

- **File:** `src/data/resume.js`
- **Variables:** `resume.url` (where the file is) and `resume.downloadName`
  (the file name the visitor's browser saves)

**A different file in `public/resume/`:**

```js
// Before
url: assetPath('resume/jothi-prakash-cv.pdf'),
downloadName: 'Jothi-Prakash-CV.pdf',

// After
url: assetPath('resume/jothi-prakash-cv-2027.pdf'),
downloadName: 'Jothi-Prakash-CV-2027.pdf',
```

**A file hosted elsewhere** (Google Drive, Dropbox…): use the full URL without `assetPath`:

```js
url: 'https://example.com/path/to/your-cv.pdf',
```

Browsers ignore `downloadName` for files on another website: those open in a new tab
instead of downloading directly. Keeping the PDF in `public/resume/` gives the best
experience.

---

## 15. Add or remove a technology icon

- **File:** `src/data/tools.js`
- **Variable:** `toolIcons` (and `designTools` for the "Design tools" row)

Any name in a skill card (`src/data/skills.js`) or a project's `technologies` that
matches a key in `toolIcons` **exactly** (same spelling and capitals) gets its icon.
Names without an entry simply show as text.

**Add an icon** (example: Framer):

1. Find the icon at https://react-icons.github.io/react-icons. Brand logos are in the
   "Simple Icons" set, with names starting with `Si`.
2. Import it and add an entry with the brand colour:

```js
// Before
import {
  SiAdobeillustrator,
  ...
} from 'react-icons/si'

export const toolIcons = {
  Figma: { icon: SiFigma, color: '#F24E1E' },
  ...
}

// After
import {
  SiAdobeillustrator,
  SiFramer,
  ...
} from 'react-icons/si'

export const toolIcons = {
  Figma: { icon: SiFigma, color: '#F24E1E' },
  Framer: { icon: SiFramer, color: '#0055FF' },
  ...
}
```

3. Use the name somewhere, e.g. add `'Framer'` to a group in `src/data/skills.js`, a
   project's `technologies`, or the `designTools` list:

```js
// Before
export const designTools = ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop']

// After
export const designTools = ['Figma', 'Adobe XD', 'Illustrator', 'Photoshop', 'Framer']
```

**Remove an icon:** delete its line from `toolIcons` and its now-unused import (the
lint check, `npm run lint`, will point out the import). To remove the skill itself,
delete the name from `src/data/skills.js` or `designTools`.

Icons sit on a small white tile, so very light brand colours (bright yellow, pale cyan)
can be hard to see; use a slightly darker shade, as done for JavaScript and React.

---

## 16. Update social media links

- **File:** `src/data/socialLinks.js`
- **Variable:** `socialLinks`

```js
// Before
{
  name: 'Instagram',
  url: 'https://www.instagram.com/crazy_jo_designs/',
  icon: 'instagram',
  showInHero: true,
},

// After: new address, and shown only in the contact section
{
  name: 'Instagram',
  url: 'https://www.instagram.com/new_handle/',
  icon: 'instagram',
  showInHero: false,
},
```

- Remove a profile by deleting its `{ ... }` block.
- `showInHero: false` keeps it in the contact section but removes the icon from the hero card.
- The "See all on Behance" button in "More work" uses the entry named `'Behance'`. If
  you remove it, that button disappears.

**Adding a new network** (e.g. Dribbble) also needs its icon:

1. In `src/components/common/SocialIcon.jsx`, import the icon and add it to `ICONS`:

```js
// Before
import { FaBehance, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

const ICONS = {
  linkedin: FaLinkedin,
  behance: FaBehance,
  github: FaGithub,
  instagram: FaInstagram,
}

// After
import { FaBehance, FaDribbble, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

const ICONS = {
  linkedin: FaLinkedin,
  behance: FaBehance,
  github: FaGithub,
  instagram: FaInstagram,
  dribbble: FaDribbble,
}
```

2. Add the link in `socialLinks.js` with `icon: 'dribbble'`.

---

## 17. Change contact information

- **File:** `src/data/profile.js`
- **Variable:** `contact`

```js
// Before
export const contact = {
  email: 'jothiprakash.jo07@gmail.com',
  phone: '+91 79041 58379',
  phoneHref: 'tel:+917904158379',
}

// After
export const contact = {
  email: 'hello@example.com',
  phone: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
}
```

`phone` is the text people see; `phoneHref` is what a phone dials, so it must be
`tel:` followed by the number with **no spaces**. The email is used for every
"Get in touch", "Let's talk", "Copy email" and "Ask me about it" link.

---

## 18. Change global colors

- **File:** `src/styles/tokens.css`
- **Variables:** CSS custom properties in `:root`

| Variable | Used for |
|---|---|
| `--paper`, `--paper-2`, `--card` | Light page backgrounds and cards |
| `--ink`, `--ink-2`, `--ink-line` | Dark sections, text, dark cards and borders |
| `--blue`, `--blue-deep` | Accent colour: buttons, highlights, dots |
| `--rose`, `--rose-soft` | Accent for the rose project theme |
| `--text`, `--muted`, `--line` | Body text, secondary text, divider lines |

```css
/* Before */
--blue: #0066ff;
--blue-deep: #0047c2;

/* After: a green accent */
--blue: #00a86b;
--blue-deep: #007a4d;
```

Also change, if relevant:
- `index.html`: `<meta name="theme-color" content="#f3f0ea" />` (the mobile browser bar colour, should match `--paper`).
- `src/styles/themes.css`: the three project card colour themes (`theme-ink`, `theme-blue`, `theme-rose`).

Check that text stays readable after a colour change: white text on the accent colour
needs enough contrast (aim for at least 4.5 : 1, e.g. with https://webaim.org/resources/contrastchecker/).

---

## 19. Change typography

- **Files:** `index.html` (which fonts are downloaded) and `src/styles/tokens.css` (which fonts are used)
- **Variables:** `--display` (headings), `--sans` (body text), `--mono` (small labels)

Fonts come from Google Fonts. To swap the body font from Inter to, say, DM Sans:

1. In `index.html`, change the Google Fonts link:

```html
<!-- Before -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;500&display=swap" />

<!-- After -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..800&family=DM+Sans:wght@400..700&family=JetBrains+Mono:wght@400;500&display=swap" />
```

2. In `src/styles/tokens.css`:

```css
/* Before */
--sans: "Inter", "Segoe UI", system-ui, sans-serif;

/* After */
--sans: "DM Sans", "Segoe UI", system-ui, sans-serif;
```

Heading sizes for the whole site are `h1`–`h3` in `src/styles/base.css`; the big hero
name is `.hero-name` in `src/components/sections/Hero/Hero.css`. They use
`clamp(min, preferred, max)` so they scale with the screen width.

---

## 20. Update button styles

- **Styles:** `src/styles/buttons.css`
- **Component:** `src/components/common/Button/Button.jsx`

Every button and button-styled link on the site uses the `Button` component:

```jsx
<Button href="#projects" icon={<ArrowIcon />}>View my work</Button>
<Button variant="outline" href={url} external>See all on Behance</Button>
<Button variant="blue" href={resume.url} download="CV.pdf">Download CV</Button>
```

| Prop | Effect |
|---|---|
| `variant` | `primary` (default, dark), `light`, `blue`, `outline`, `link`, `icon` |
| `onDark` | Lighter colours for use on dark backgrounds |
| `icon` | Puts an icon in the round blue dot on the right |
| `href` | Renders a link instead of a `<button>` |
| `external` | Opens in a new tab, safely |
| `download` | Downloads the file (optionally with a file name) |
| `disabled`, `loading` | Disabled and busy states |

To change how all buttons look, edit `.btn` in `buttons.css`. For example, square
corners and a shorter height:

```css
/* Before */
.btn {
  ...
  min-height: 52px;
  ...
  border-radius: 999px;
  ...
}

/* After */
.btn {
  ...
  min-height: 48px;
  ...
  border-radius: 10px;
  ...
}
```

Each variant has its own block below (`.btn.light`, `.btn.blue`, `.btn.ghost`,
`.btn.link`, `.btn.icon`). The `outline` variant uses the `.btn.ghost` class.
Keep buttons at least **44 px** tall so they are easy to tap on phones.

---

## 21. Modify responsive layouts

- **Files:** each component's own `.css` file, plus `src/styles/layout.css` for page-wide spacing
- **Pattern:** `@media (max-width: …px)` blocks at the bottom of each CSS file

| Breakpoint | File | What changes |
|---|---|---|
| 1020 px | `src/components/layout/Navbar/Navbar.css` | Nav links collapse into the menu button |
| 1000 px | `src/components/sections/Skills/Skills.css` | Skill cards go from 4 to 2 columns |
| 1000 px, 540 px | `src/components/sections/Process/Process.css` | Process steps stack |
| 900 px | `Hero.css`, `Projects.css`, `MoreWork.css` | Hero, project cards and "More work" stack into one column |
| 860 px | `About.css`, `Experience.css`, `Resume.css` | Two-column sections stack |
| 760 px | `src/styles/layout.css`, `Footer.css`, `ProjectDetailsPage.css` | Section spacing, footer and project page tighten for phones |
| 560 px | `Skills.css` | Skill cards become one column |
| 420 px | `Projects.css` | Long project titles shrink on small phones |

Example: keep the skill cards in two columns down to 600 px instead of 560 px:

```css
/* Before (src/components/sections/Skills/Skills.css) */
@media (max-width: 560px) {

/* After */
@media (max-width: 600px) {
```

The navbar breakpoint is also written in `src/components/layout/Navbar/Navbar.jsx` as
`MOBILE_MENU_QUERY`. If you change 1020 px in the CSS, change it there too.

Page side margins are `--gutter` in `src/styles/tokens.css`; the maximum content width
is `.shell` in `src/styles/layout.css`.

After a layout change, check the site at phone width (375 px) and tablet width (768 px):
in Chrome, press F12, then Ctrl+Shift+M to switch to device view.

---

## 22. Run the website locally

You need [Node.js](https://nodejs.org) 20.19 or newer (check with `node --version`).

```bash
# First time only, in the project folder:
npm install

# Start the development server:
npm run dev
```

Open the address it prints (usually http://localhost:5173). The page updates
automatically when you save a file. Stop the server with Ctrl+C.

Check your code for mistakes before publishing:

```bash
npm run lint
```

---

## 23. Build the production application

```bash
npm run build
```

This creates the finished website in the `dist/` folder. Upload the **contents** of
`dist/` to any static host (Vercel, Netlify, GitHub Pages, cPanel…). To look at the
built version on your computer first:

```bash
npm run preview
```

Notes:
- Pages use `#` URLs (e.g. `/#/work/zaron`), so no server redirect rules are needed.
- If the site will live in a sub-folder (e.g. `https://username.github.io/portfolio/`),
  set `base: '/portfolio/'` in `vite.config.js`. Image and PDF paths already adapt,
  but the icon and preload lines in `index.html` start with `/` and need the same prefix.
- Once you know your final domain, make the share image address absolute in
  `index.html` so WhatsApp, LinkedIn and X can load it:

```html
<!-- Before -->
<meta property="og:image" content="/images/og-image.jpg" />
<meta name="twitter:image" content="/images/og-image.jpg" />

<!-- After -->
<meta property="og:image" content="https://yourdomain.com/images/og-image.jpg" />
<meta name="twitter:image" content="https://yourdomain.com/images/og-image.jpg" />
```

---

## 24. Troubleshoot common errors

**An image doesn't show (broken image icon)**
- The file must be inside `public/`, and the path in the data file must *not* include
  `public/` or start with `/`. Right: `'images/projects/zaron/home.jpg'`.
- File names are **case-sensitive** once deployed: `Home.JPG` and `home.jpg` are
  different files on Vercel and most hosts, even though Windows treats them as the same.

**A project page says "Project not found"**
- The `slug` in `src/data/projects.js` must exactly match the link (`#/work/<slug>`).
- Projects with `hidden: true` show this page on purpose.

**A technology shows text but no icon**
- The name must match a key in `toolIcons` in `src/data/tools.js` exactly,
  including capitals and dots (`'React.js'`, not `'React'` or `'ReactJS'`).

**The page is blank, or the terminal shows a red error after editing a data file**
- Usually a missing comma, quote or bracket. The error names the file and line.
  Every entry in a list ends with `},` and every text value is wrapped in quotes.
- An apostrophe inside single quotes breaks the text: write `'Green’s Technology'`
  (curly ’) or use double quotes `"Green's Technology"`.

**`npm run lint` reports `'X' is defined but never used`**
- You removed the last use of an import. Delete that import line.

**`npm run dev` says the port is in use**
- Another dev server is already running. Stop it with Ctrl+C in its terminal, or use
  the other address Vite prints (e.g. http://localhost:5174).

**`npm` or `vite` is "not recognized"**
- Install Node.js (see [§22](#22-run-the-website-locally)), open a new terminal, and
  run `npm install` in the project folder.

**The old résumé still downloads after replacing the PDF**
- Your browser cached it. Hard-refresh with Ctrl+F5, or open the PDF link in a private window.

**Changes don't appear on the live site**
- Run `npm run build` again and upload the new `dist/` contents. If the host deploys
  from GitHub, the change must be committed and pushed first.
