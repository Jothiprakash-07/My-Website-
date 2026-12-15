import { FiDownload } from 'react-icons/fi'

import { careerStartYear, experience } from '../../../data/experience'
import { contact, hero, person } from '../../../data/profile'
import { resume } from '../../../data/resume'
import { socialLinks } from '../../../data/socialLinks'
import { assetPath } from '../../../utils/assetPath'
import { highlightText } from '../../../utils/highlightText'
import ArrowIcon from '../../common/ArrowIcon'
import Button from '../../common/Button/Button'
import SocialIcon from '../../common/SocialIcon'
import './Hero.css'

const PORTRAIT = {
  src: 'images/profile/portrait.webp',
  width: 604,
  height: 1000,
}

export default function Hero() {
  const heroSocialLinks = socialLinks.filter((link) => link.showInHero)

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="shell hero-stage">
        <h1 id="hero-title" className="hero-name">
          <span className="sr-only">
            {person.name}, {person.titles.join(' and ')}
          </span>
          <span className="hero-line l1" aria-hidden="true">
            <span>{person.firstName}</span>
          </span>
          <span className="hero-line l2" aria-hidden="true">
            <span>{person.lastName}</span>
          </span>
        </h1>

        <figure className="hero-portrait">
          <span className="hero-sun" aria-hidden="true" />
          <svg className="hero-ring" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <path id="ring-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
            </defs>
            <text>
              <textPath href="#ring-path">{hero.ringText.repeat(2)}</textPath>
            </text>
          </svg>
          <img
            src={assetPath(PORTRAIT.src)}
            alt={`Portrait of ${person.name}`}
            width={PORTRAIT.width}
            height={PORTRAIT.height}
            fetchPriority="high"
          />
        </figure>

        <div className="hero-intro">
          <p className="label">{person.titles.join(' · ')}</p>
          <p className="hero-lede">{highlightText(hero.intro)}</p>
          <div className="hero-actions">
            <Button href="#projects" icon={<ArrowIcon />}>
              View my work
            </Button>
            <Button variant="outline" href={`mailto:${contact.email}`}>
              Get in touch
            </Button>
          </div>
        </div>

        <aside className="hero-card" aria-label="Résumé">
          <p className="label">Résumé</p>
          <p className="hero-card-name">{person.name}</p>
          <p className="hero-card-role">
            {person.headline} · {experience.length} roles since {careerStartYear}
          </p>

          <Button
            variant="blue"
            className="hero-card-btn"
            href={resume.url}
            download={resume.downloadName}
            icon={<FiDownload aria-hidden="true" />}
          >
            Download CV
          </Button>

          {person.availability && (
            <p className="hero-status">
              <span aria-hidden="true" /> {person.availability}
            </p>
          )}

          <ul className="hero-socials" aria-label="Social profiles">
            {heroSocialLinks.map((link) => (
              <li key={link.name}>
                <Button variant="icon" href={link.url} external aria-label={link.name}>
                  <SocialIcon name={link.icon} />
                </Button>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
