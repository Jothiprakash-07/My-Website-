// Work history, newest first. Source: public/resume/jothi-prakash-cv.pdf.
//
// Fields
//   company, location, role, period   Shown on each row.
//   current      true adds a "Current" tag and makes this the "Now" role
//                in the résumé section.
//   highlights   Bullet points describing the work.

export const experience = [
  {
    company: 'Arasfirma',
    location: 'Avinashi',
    role: 'UI/UX Designer',
    period: 'Feb 2026 – Present',
    current: true,
    highlights: [
      'Design user-centric websites, web applications and admin dashboards using Figma.',
      'Create wireframes, interactive prototypes and scalable design systems.',
      'Develop full-stack web applications using React.js, Next.js, Node.js and MongoDB.',
      'Leverage AI-assisted tools for coding, debugging and end-to-end product development.',
    ],
  },
  {
    company: 'Blended Pedagogy Pvt. Ltd.',
    location: 'Coimbatore',
    role: 'Junior UI Designer',
    period: 'Feb 2025 – Jan 2025',
    current: false,
    highlights: [
      'Designed and prototyped interfaces for digital learning platforms within the R&D team.',
      'Collaborated with developers and researchers on user requirements, design research and usability testing.',
      'Designed responsive, accessible UI components using Figma.',
    ],
  },
  {
    company: 'Green’s Technology',
    location: 'Chennai',
    role: 'UI/UX Design Trainer',
    period: 'Sep 2024 – Feb 2025',
    current: false,
    highlights: [
      'Trained students in UI/UX principles, wireframing, prototyping and responsive design.',
      'Guided students in practical design projects and portfolio development.',
    ],
  },
  {
    company: 'Nexes Info IT Solutions',
    location: 'Chennai',
    role: 'UI Designer',
    period: 'Sep 2024 – Dec 2024',
    current: false,
    highlights: [
      'Redesigned website interfaces to improve usability, responsiveness and visual consistency.',
    ],
  },
  {
    company: 'Dot Com Infoway',
    location: 'Madurai',
    role: 'UI Designer',
    period: 'Feb 2024 – Mar 2024',
    current: false,
    highlights: ['Assisted with web and mobile UI design, wireframes and responsive layouts using Figma.'],
  },
]

/** The role marked `current`, or the most recent one. */
export const currentRole = experience.find((job) => job.current) ?? experience[0]

// Year of the earliest role, e.g. "2024", used in "5 roles since 2024".
export const careerStartYear = experience.at(-1)?.period.match(/\d{4}/)?.[0] ?? ''
