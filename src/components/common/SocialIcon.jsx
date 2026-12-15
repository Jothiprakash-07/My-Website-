import { FaBehance, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

// Keys are the `icon` values used in src/data/socialLinks.js.
const ICONS = {
  linkedin: FaLinkedin,
  behance: FaBehance,
  github: FaGithub,
  instagram: FaInstagram,
}

/** Brand icon for a social profile. Decorative; label the surrounding link instead. */
export default function SocialIcon({ name }) {
  const Icon = ICONS[name]

  if (!Icon) return null

  return <Icon aria-hidden="true" />
}
