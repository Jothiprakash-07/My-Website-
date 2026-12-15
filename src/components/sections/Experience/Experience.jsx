import { experience } from '../../../data/experience'
import { formatIndex } from '../../../utils/formatIndex'
import Section from '../../common/Section'
import './Experience.css'

export default function Experience() {
  return (
    <Section
      id="experience"
      label="Experience"
      dark
      title={
        <>
          Where I’ve <span className="accent">worked</span>
        </>
      }
      intro="Design roles across digital learning, web agencies, and training — each one sharpening how I take ideas from brief to interface."
    >
      <ol className="xp">
        {experience.map((job, index) => (
          <li
            key={job.company}
            className="xp-item"
            data-reveal
            style={{ '--d': `${index * 0.06}s` }}
          >
            <span className="xp-idx">{formatIndex(index)}</span>

            <div className="xp-main">
              <h3>{job.role}</h3>
              <p className="xp-company">
                {job.company}
                {job.location && <span className="xp-location"> · {job.location}</span>}
              </p>
              {job.current && <p className="xp-current">Current role</p>}
            </div>

            <ul className="xp-desc">
              {job.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <p className="xp-date">{job.period}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
