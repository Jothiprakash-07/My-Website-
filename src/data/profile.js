// Personal details shown across the site (hero, about, résumé, footer).
// Source: public/resume/jothi-prakash-cv.pdf and the existing site copy.

export const person = {
  name: 'Jothi Prakash',
  firstName: 'Jothi',
  lastName: 'Prakash',
  initials: 'JP',
  titles: ['UI/UX Designer', 'AI-Assisted Developer'],

  // Shown on the résumé card in the hero and the résumé preview.
  headline: 'UI/UX designer & AI-assisted developer',
  resumeHeadline: 'UI/UX Designer | AI-Assisted Developer',

  // Optional, e.g. 'Open to full-time roles & freelance'. Hidden when empty.
  availability: '',
}

export const contact = {
  email: 'jothiprakash.jo07@gmail.com',
  phone: '+91 79041 58379',
  phoneHref: 'tel:+917904158379',
}

export const hero = {
  // Wrap a word in *asterisks* to highlight it in blue.
  intro:
    'I turn business requirements into *intuitive* digital experiences — from Figma prototypes to responsive, content-managed websites.',
  ringText: 'UI/UX Designer • AI-Assisted Developer • ',
}

export const about = {
  // Professional summary from the résumé.
  summary:
    'UI/UX Designer with hands-on experience in digital product design, frontend and backend development. Skilled in wireframing, prototyping, design systems and responsive web design. Uses AI-assisted development tools to translate business requirements into intuitive, functional digital products.',
  paragraphs: [
    'I use Figma and modern development technologies — with AI-assisted workflows — to turn ideas into functional digital experiences, and I enjoy making complex information easier to navigate.',
  ],
}
