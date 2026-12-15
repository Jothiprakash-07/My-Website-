import { FiDownload, FiExternalLink } from 'react-icons/fi'

import { education, languages } from '../../../data/education'
import { currentRole, experience } from '../../../data/experience'
import { person } from '../../../data/profile'
import { resume } from '../../../data/resume'
import { coreSkills } from '../../../data/skills'
import Button from '../../common/Button/Button'
import Section from '../../common/Section'
import './Resume.css'

export default function Resume() {
  const latestJob = currentRole
  const pageLabel = resume.pageCount === 1 ? '1 page' : `${resume.pageCount} pages`

  return (
    <Section
      id="resume"
      label="Résumé"
      title={
        <>
          The short <span className="accent">version</span>
        </>
      }
      intro="Experience, education, and tools in one document."
    >
      <div className="resume-grid">
        <article className="resume-doc" data-reveal>
          <ResumePreview />

          <div className="resume-actions">
            <Button
              variant="blue"
              href={resume.url}
              download={resume.downloadName}
              icon={<FiDownload aria-hidden="true" />}
            >
              Download CV
            </Button>
            <Button variant="outline" href={resume.url} external>
              View in browser <FiExternalLink aria-hidden="true" />
            </Button>
          </div>

          <p className="resume-note">PDF · {pageLabel}</p>
        </article>

        <div className="resume-side">
          {latestJob && (
            <div className="resume-block" data-reveal>
              <p className="label">{latestJob.current ? 'Now' : 'Most recent'}</p>
              <h3>{latestJob.role}</h3>
              <p>
                {latestJob.company} · {latestJob.period}
              </p>
            </div>
          )}

          {education.length > 0 && (
            <div className="resume-block" data-reveal>
              <p className="label">Education</p>
              {education.map((item) => (
                <div key={item.degree} className="resume-edu">
                  <h3>{item.degree}</h3>
                  <p>
                    {item.school} · {item.period}
                  </p>
                </div>
              ))}
            </div>
          )}

          {languages.length > 0 && (
            <div className="resume-block" data-reveal>
              <p className="label">Languages</p>
              <p>{languages.join(' · ')}</p>
            </div>
          )}

          <div className="resume-block" data-reveal>
            <p className="label">Core skills</p>
            <ul className="resume-chips">
              {coreSkills.map((skill) => (
                <li key={skill} className="chip">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}

/** Decorative sketch of a résumé page. Hidden from screen readers. */
function ResumePreview() {
  return (
    <div className="resume-paper" aria-hidden="true">
      <b>{person.name}</b>
      <i>{person.resumeHeadline}</i>
      <span />
      <span />
      <span className="short" />
      <em>Experience</em>
      {experience.map((job) => (
        <span key={job.company} className="row" />
      ))}
      <em>Projects</em>
      <span />
      <span className="short" />
    </div>
  )
}
