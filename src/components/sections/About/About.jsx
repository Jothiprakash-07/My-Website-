import { careerStartYear, currentRole, experience } from '../../../data/experience'
import { designPrinciples } from '../../../data/process'
import { about } from '../../../data/profile'
import { featuredProjects, getProjectBySlug } from '../../../data/projects'
import './About.css'

// Figures are worked out from the data files, so they stay in sync.
const zaronProductCount = getProjectBySlug('zaron')?.highlight?.value

const FACTS = [
  { value: String(experience.length), label: `design roles since ${careerStartYear}` },
  { value: String(featuredProjects.length), label: 'featured projects' },
  zaronProductCount && { value: zaronProductCount, label: 'products in the Zaron catalogue' },
  { value: 'Figma → Code', label: 'design carried into production' },
].filter(Boolean)

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about-top">
          <p className="label" data-reveal>
            About me
          </p>
          <h2 id="about-title" className="about-statement" data-reveal>
            I’m Jothi — a <span className="accent">UI/UX designer</span> who also builds. I take
            products from <span className="about-pill">requirements</span> to
            <span className="about-pill blue">real interfaces</span>.
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-bio" data-reveal>
            {currentRole?.current && <CurrentRole job={currentRole} />}
            <p className="about-lede">{about.summary}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="about-principles">
            {designPrinciples.map((principle, index) => (
              <li key={principle.title} data-reveal style={{ '--d': `${index * 0.08}s` }}>
                <span className="about-num">0{index + 1}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <dl className="about-facts">
          {FACTS.map((fact, index) => (
            <div key={fact.label} data-reveal style={{ '--d': `${index * 0.06}s` }}>
              <dt>{fact.value}</dt>
              <dd>{fact.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** One-line note about the role marked `current` in src/data/experience.js. */
function CurrentRole({ job }) {
  const startDate = job.period.split('–')[0].trim()

  return (
    <p className="about-current">
      Currently <strong>{job.role}</strong> at <strong>{job.company}</strong>
      {job.location && `, ${job.location}`} — since {startDate}
    </p>
  )
}
