import { useState } from 'react'
import { FiArrowUp, FiCheck, FiCopy, FiPhone } from 'react-icons/fi'

import { contact, person } from '../../../data/profile'
import { socialLinks } from '../../../data/socialLinks'
import ArrowIcon from '../../common/ArrowIcon'
import Button from '../../common/Button/Button'
import './Footer.css'

const COPIED_MESSAGE_DURATION = 2000

export default function Footer() {
  const [isCopied, setIsCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), COPIED_MESSAGE_DURATION)
    } catch {
      // Clipboard is unavailable (e.g. insecure context): open the mail client instead.
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <footer className="footer">
      <section id="contact" className="shell contact" aria-labelledby="contact-title">
        <p className="label on-dark" data-reveal>
          Contact
        </p>
        <h2 id="contact-title" className="contact-title" data-reveal>
          Have a project <span className="contact-outline">in mind?</span>
          <br />
          Let’s <span className="accent">talk.</span>
        </h2>

        <div className="contact-row" data-reveal>
          <a className="contact-email" href={`mailto:${contact.email}`}>
            {contact.email} <ArrowIcon size={28} />
          </a>

          <div className="contact-actions">
            <Button variant="outline" onDark onClick={copyEmail}>
              {isCopied ? (
                <>
                  <FiCheck aria-hidden="true" /> Copied
                </>
              ) : (
                <>
                  <FiCopy aria-hidden="true" /> Copy email
                </>
              )}
            </Button>

            <Button variant="outline" onDark href={contact.phoneHref}>
              <FiPhone aria-hidden="true" /> {contact.phone}
            </Button>
          </div>

          {/* Announces the result of "Copy email" to screen readers. */}
          <p className="sr-only" role="status">
            {isCopied ? 'Email address copied to clipboard' : ''}
          </p>
        </div>

        <ul className="contact-socials" aria-label="Social profiles">
          {socialLinks.map((link, index) => (
            <li key={link.name} data-reveal style={{ '--d': `${index * 0.05}s` }}>
              <a href={link.url} target="_blank" rel="noreferrer">
                <span>{link.name}</span>
                <ArrowIcon />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="shell footer-bar">
        <p>
          © {new Date().getFullYear()} {person.name}. Designed & built with React.
        </p>
        <a href="#home">
          Back to top <FiArrowUp aria-hidden="true" />
        </a>
      </div>

      <p className="footer-giant" aria-hidden="true">
        {person.name}
      </p>
    </footer>
  )
}
