// Social profiles shown in the hero card and the contact section.
// `icon` must match a key in src/components/common/SocialIcon.jsx.
// `showInHero: false` keeps a link in the footer only.

export const socialLinks = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/jothi-prakash-s-2b1488302/',
    icon: 'linkedin',
    showInHero: true,
  },
  {
    name: 'Behance',
    url: 'https://www.behance.net/jothi07',
    icon: 'behance',
    showInHero: true,
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Jothiprakash-07',
    icon: 'github',
    showInHero: true,
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/crazy_jo_designs/',
    icon: 'instagram',
    showInHero: true,
  },
]

export function getSocialLink(name) {
  return socialLinks.find((link) => link.name === name)
}
