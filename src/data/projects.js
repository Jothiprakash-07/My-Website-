// Featured projects. Source: public/resume/jothi-prakash-cv.pdf and the live sites.
// Each one gets a card on the home page and its own page
// at #/work/<slug>. Order on the site follows the order of this list.
//
// Fields
//   id, slug          Unique; the slug is used in the page URL.
//   title             Full name, used on the project page.
//   shortTitle        Shorter name for the home-page card.
//   category          e.g. 'Corporate Website & CMS'.
//   status            Optional label such as 'In Progress'. Hidden when empty.
//   shortDescription  One or two sentences for the card.
//   overview          Opening paragraph on the project page. Hidden when empty.
//   thumbnail         Main screenshot (path inside public/), or null for an illustration.
//   gallery           Extra screenshots for the project page: [{ src, alt }].
//   liveUrl           Public website; leave empty to hide the "Live website" buttons.
//   repositoryUrl     Public code repository, if any; adds a "View code" button.
//   role              Your role(s), listed on the project page.
//   technologies      Tools and technologies, shown as tags (with icons from src/data/tools.js).
//   responsibilities  "Role & responsibilities" list on the project page.
//   story             Extra sections on the project page: [{ heading, body }].
//   highlight         Optional key number on the card: { value, label }.
//   theme             Card colour: 'ink', 'blue' or 'rose' (see src/styles/themes.css).
//   caseStudyPending  true shows an "In progress" note on the project page.
//   featured          false hides the project from the home page (its page still works).
//   hidden            true removes the project from the site entirely.

const allProjects = [
  {
    id: 'zaron',
    slug: 'zaron',
    title: 'Zaron Industries',
    shortTitle: 'Zaron',
    category: 'Corporate Website & CMS',
    status: 'In Progress',
    shortDescription:
      'A corporate website redesign for a roofing and building-solutions manufacturer, from Figma design to a responsive build with dynamic content management.',
    overview:
      'Zaron Industries needed a corporate website that presents its product range clearly and lets the team keep content up to date without a developer.',
    thumbnail: 'images/projects/zaron/home.jpg',
    gallery: [
      {
        src: 'images/projects/zaron/products.jpg',
        alt: 'Zaron product catalogue with category filters and search',
      },
    ],
    liveUrl: 'https://zaron.in/',
    repositoryUrl: '',
    role: ['UI/UX design', 'Frontend development', 'CMS & admin panel'],
    technologies: ['Figma', 'Web design', 'Frontend', 'CMS', 'Admin panel'],
    responsibilities: [
      'Figma design for every page and state',
      'Responsive frontend development',
      '42-product catalogue with product detail pages',
      'Projects, blog, careers, and contact pages',
      'Dynamic content management and admin panel development',
    ],
    story: [
      {
        heading: 'The challenge',
        body: 'Present a large, technical product range to industrial and commercial buyers, and make it easy for the internal team to manage that content over time.',
      },
      {
        heading: 'The approach',
        body: 'Organise the catalogue into clear categories with search, give each product a consistent detail page, and back the content-heavy pages — projects, blog, careers — with an admin panel.',
      },
    ],
    highlight: { value: '42', label: 'products in a managed catalogue' },
    theme: 'ink',
    caseStudyPending: false,
    featured: true,
    hidden: false,
  },
  {
    id: 'perroqueta',
    slug: 'perroqueta',
    title: 'Perroqueta',
    shortTitle: 'Perroqueta',
    category: 'Corporate Website & Admin Panel',
    status: '',
    shortDescription:
      'A corporate website for a roofing and architectural materials brand, with product, project, blog, and careers pages backed by an admin panel.',
    overview:
      'Perroqueta supplies roofing and architectural materials for residential, commercial, and industrial projects. The website showcases its product range and completed projects.',
    thumbnail: 'images/projects/perroqueta/home.jpg',
    gallery: [],
    liveUrl: 'https://perroqueta.com/',
    repositoryUrl: '',
    role: ['UI/UX design', 'Frontend development', 'Admin panel'],
    technologies: ['Web design', 'Frontend', 'Admin panel'],
    responsibilities: [
      'Home, about, products, projects, blog, careers, and contact pages',
      'Product range presentation',
      'Completed-project showcase',
      'Admin panel for managing site content',
    ],
    story: [],
    highlight: { value: '7', label: 'site pages, from home to careers' },
    theme: 'blue',
    caseStudyPending: true,
    featured: true,
    hidden: false,
  },
  {
    id: 'crm-dashboard',
    slug: 'crm-dashboard',
    title: 'CRM Dashboard',
    shortTitle: 'CRM Dashboard',
    category: 'UI/UX Design Project',
    status: '',
    shortDescription:
      'A CRM dashboard designed with structured information architecture, data visualization layouts and reusable UI elements.',
    overview:
      'A UI/UX design project for a customer relationship management dashboard, focused on visual hierarchy, consistency and usability.',
    thumbnail: null,
    gallery: [],
    liveUrl: '',
    repositoryUrl: '',
    role: ['UI/UX design'],
    technologies: ['UI/UX', 'Dashboard', 'Figma'],
    responsibilities: [
      'Designed a CRM dashboard with structured information architecture, data visualization layouts and reusable UI elements.',
      'Focused on visual hierarchy, consistency and usability.',
    ],
    story: [],
    highlight: null,
    theme: 'rose',
    caseStudyPending: true,
    featured: true,
    hidden: false,
  },
  {
    // Waiting for details: website URL, screenshots and your role on the project.
    // Fill these in, then set `hidden: false` to publish it.
    id: 'arasfirma',
    slug: 'arasfirma',
    title: 'Arasfirma Website',
    shortTitle: 'Arasfirma',
    category: 'Company Website',
    status: '',
    shortDescription: '',
    overview: '',
    thumbnail: null,
    gallery: [],
    liveUrl: '',
    repositoryUrl: '',
    role: [],
    technologies: [],
    responsibilities: [],
    story: [],
    highlight: null,
    theme: 'ink',
    caseStudyPending: true,
    featured: true,
    hidden: true,
  },
]

/** Every project that should appear on the site. */
export const projects = allProjects.filter((project) => !project.hidden)

/** Projects shown as cards on the home page. */
export const featuredProjects = projects.filter((project) => project.featured)

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
