import { useEffect, useRef, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

import { navLinks } from '../../../data/navigation'
import { person } from '../../../data/profile'
import { useActiveSection } from '../../../hooks/useActiveSection'
import ArrowIcon from '../../common/ArrowIcon'
import Button from '../../common/Button/Button'
import './Navbar.css'

const SECTION_IDS = navLinks.map((link) => link.id)
const SCROLLED_OFFSET = 24

// Must match the breakpoint where the menu button appears in Navbar.css.
const MOBILE_MENU_QUERY = '(max-width: 1020px)'

export default function Navbar({ page }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuToggleRef = useRef(null)
  const activeSectionId = useActiveSection(SECTION_IDS, page)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > SCROLLED_OFFSET)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // While the full-screen mobile menu is open, lock page scrolling and make the
  // page behind it inert so keyboard and screen-reader focus stays in the menu.
  useEffect(() => {
    const background = [document.getElementById('main'), document.querySelector('.footer')]

    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    background.forEach((element) => {
      if (element) element.inert = isMenuOpen
    })
  }, [isMenuOpen])

  // Close the mobile menu if the window is widened to the desktop layout.
  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_MENU_QUERY)

    function handleBreakpointChange(event) {
      if (!event.matches) setIsMenuOpen(false)
    }

    mobileQuery.addEventListener('change', handleBreakpointChange)
    return () => mobileQuery.removeEventListener('change', handleBreakpointChange)
  }, [])

  function closeMenu() {
    setIsMenuOpen(false)
  }

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen)
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape' && isMenuOpen) {
      setIsMenuOpen(false)
      menuToggleRef.current.focus()
    }
  }

  const headerClassName = [
    'site-header',
    isScrolled && 'is-scrolled',
    // Project pages open on a dark header, so the logo needs light colours.
    page === 'work' && !isScrolled && 'is-on-dark',
    isMenuOpen && 'is-open',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClassName} onKeyDown={handleKeyDown}>
      <nav className="shell nav" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu}>
          <span className="monogram" aria-hidden="true">
            {person.initials}
          </span>
          <span>{person.name}</span>
        </a>

        <ul id="nav-links" className="nav-links">
          {navLinks.map((link, index) => {
            const isActive = page === 'home' && activeSectionId === link.id

            return (
              <li key={link.id} style={{ '--i': index }}>
                <a
                  href={`#${link.id}`}
                  className={isActive ? 'is-active' : ''}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  <span className="nav-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {link.label}
                </a>
              </li>
            )
          })}

          {/* Contact is a separate button on desktop, so it only appears in the mobile menu. */}
          <li className="nav-mobile-only" style={{ '--i': navLinks.length }}>
            <a href="#contact" onClick={closeMenu}>
              <span className="nav-num" aria-hidden="true">
                0{navLinks.length + 1}
              </span>
              Contact
            </a>
          </li>
        </ul>

        <Button
          className="nav-cta"
          href="#contact"
          onClick={closeMenu}
          icon={<ArrowIcon size={16} />}
        >
          Let’s talk
        </Button>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-controls="nav-links"
          aria-expanded={isMenuOpen}
          onClick={toggleMenu}
        >
          {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
      </nav>
    </header>
  )
}
