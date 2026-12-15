import { FiArrowUpRight } from 'react-icons/fi'

import { formatIndex } from '../../../utils/formatIndex'
import { getProjectUrl } from '../../../utils/projectUrl'
import ArrowIcon from '../ArrowIcon'
import Button from '../Button/Button'
import ProjectMockup from '../ProjectMockup/ProjectMockup'

/**
 * Large project card used in the stacked "Featured projects" list.
 * Shows a "Live website" button only when the project has a `liveUrl`.
 * Styles live in src/components/sections/Projects/Projects.css.
 */
export default function ProjectCard({ project, index, total }) {
  const projectUrl = getProjectUrl(project)

  return (
    <li className={`stack-card theme-${project.theme}`} style={{ '--n': index }}>
      <article className="stack-inner">
        <div className="stack-copy">
          <div className="stack-meta">
            <span>
              {formatIndex(index)} / {String(total).padStart(2, '0')}
            </span>
            <span>{project.category}</span>
          </div>

          {project.status && <p className="stack-status">{project.status}</p>}

          <h3 className="stack-title">{project.shortTitle}</h3>
          <p className="stack-blurb">{project.shortDescription}</p>

          <ul className="stack-tags">
            {project.technologies.map((technology) => (
              <li key={technology} className="chip on-dark">
                {technology}
              </li>
            ))}
          </ul>

          {project.highlight && (
            <p className="stack-stat">
              <b>{project.highlight.value}</b>
              <span>{project.highlight.label}</span>
            </p>
          )}

          <div className="stack-actions">
            <Button variant="light" href={projectUrl} icon={<ArrowIcon />}>
              View project
            </Button>

            {project.liveUrl && (
              <Button variant="outline" onDark href={project.liveUrl} external>
                Live website <FiArrowUpRight aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>

        {/* Duplicate link for mouse users; hidden from keyboard and screen readers. */}
        <a className="stack-visual" href={projectUrl} tabIndex={-1} aria-hidden="true">
          <ProjectMockup project={project} />
        </a>
      </article>
    </li>
  )
}
