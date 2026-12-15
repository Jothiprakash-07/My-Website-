import { FiArrowLeft, FiArrowUpRight, FiGithub } from 'react-icons/fi'

import ArrowIcon from '../../components/common/ArrowIcon'
import Button from '../../components/common/Button/Button'
import ProjectMockup from '../../components/common/ProjectMockup/ProjectMockup'
import TechIcon from '../../components/common/TechIcon/TechIcon'
import { contact } from '../../data/profile'
import { projects } from '../../data/projects'
import { assetPath } from '../../utils/assetPath'
import { formatIndex } from '../../utils/formatIndex'
import { getProjectUrl } from '../../utils/projectUrl'
import './ProjectDetailsPage.css'

/** Case-study page for a single project, rendered at #/work/<slug>. */
export default function ProjectDetailsPage({ slug }) {
  const index = projects.findIndex((project) => project.slug === slug)

  if (index === -1) {
    return <ProjectNotFound />
  }

  const project = projects[index]
  const nextProject = projects[(index + 1) % projects.length]
  const details = [
    { term: 'Type', value: project.category },
    project.role.length > 0 && { term: 'Role', value: project.role.join(', ') },
    project.status && { term: 'Status', value: project.status },
  ].filter(Boolean)
  const askAboutUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
    `${project.title} case study`,
  )}`

  return (
    <article className={`cs theme-${project.theme}`} aria-labelledby="cs-title">
      <header className="cs-hero">
        <div className="shell">
          <a className="cs-back" href="#projects">
            <FiArrowLeft aria-hidden="true" /> All work
          </a>
          <p className="label on-dark">{formatIndex(index)} — Case study</p>
          <h1 id="cs-title">{project.title}</h1>
          <p className="cs-kind">{project.category}</p>

          <div className="cs-meta">
            <dl>
              {details.map((detail) => (
                <div key={detail.term}>
                  <dt>{detail.term}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>

            {(project.liveUrl || project.repositoryUrl) && (
              <div className="cs-links">
                {project.liveUrl && (
                  <Button
                    variant="light"
                    href={project.liveUrl}
                    external
                    icon={<FiArrowUpRight aria-hidden="true" />}
                  >
                    Visit live site
                  </Button>
                )}
                {project.repositoryUrl && (
                  <Button variant="outline" onDark href={project.repositoryUrl} external>
                    <FiGithub aria-hidden="true" /> View code
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="shell cs-cover">
        <ProjectMockup project={project} eager />
      </div>

      <div className="shell cs-body">
        {project.overview && (
          <section className="cs-row" data-reveal>
            <h2>Overview</h2>
            <p className="cs-lead">{project.overview}</p>
          </section>
        )}

        {project.responsibilities.length > 0 && (
          <section className="cs-row" data-reveal>
            <h2>Role &amp; responsibilities</h2>
            <ol className="cs-scope">
              {project.responsibilities.map((item, itemIndex) => (
                <li key={item}>
                  <span>{formatIndex(itemIndex)}</span>
                  {item}
                </li>
              ))}
            </ol>
          </section>
        )}

        {project.story.map((section) => (
          <section key={section.heading} className="cs-row" data-reveal>
            <h2>{section.heading}</h2>
            <p className="cs-lead">{section.body}</p>
          </section>
        ))}

        {project.technologies.length > 0 && (
          <section className="cs-row" data-reveal>
            <h2>Tools &amp; technologies</h2>
            <ul className="cs-tech">
              {project.technologies.map((technology) => (
                <li key={technology} className="chip">
                  <TechIcon name={technology} size="sm" />
                  {technology}
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.gallery.length > 0 && (
          <section
            className={`cs-gallery${project.gallery.length > 1 ? ' cs-gallery--grid' : ''}`}
            data-reveal
            aria-label="Project gallery"
          >
            {project.gallery.map((image) => (
              <figure key={image.src}>
                <img src={assetPath(image.src)} alt={image.alt} loading="lazy" decoding="async" />
                <figcaption>{image.alt}</figcaption>
              </figure>
            ))}
          </section>
        )}

        {project.caseStudyPending && (
          <aside className="cs-pending" data-reveal>
            <p className="label">In progress</p>
            <p>
              The full case study — research, flows, and key screens — is being written up. Want a
              walkthrough in the meantime?
            </p>
            <Button href={askAboutUrl} icon={<ArrowIcon />}>
              Ask me about it
            </Button>
          </aside>
        )}

        <nav className="cs-footer-nav" aria-label="Project navigation">
          <Button variant="link" href="#projects">
            <FiArrowLeft aria-hidden="true" /> Back to all projects
          </Button>
        </nav>
      </div>

      {nextProject !== project && (
        <a className="cs-next" href={getProjectUrl(nextProject)}>
          <span className="shell">
            <span className="label">Next project</span>
            <span className="cs-next-title">
              {nextProject.shortTitle} <ArrowIcon size={48} />
            </span>
          </span>
        </a>
      )}
    </article>
  )
}

function ProjectNotFound() {
  return (
    <section className="shell cs-missing">
      <h1>Project not found</h1>
      <Button href="#projects" icon={<ArrowIcon />}>
        Back to work
      </Button>
    </section>
  )
}
