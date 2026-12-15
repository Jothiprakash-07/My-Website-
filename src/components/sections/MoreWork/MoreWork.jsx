import { moreWork } from '../../../data/moreWork'
import { getSocialLink } from '../../../data/socialLinks'
import { assetPath } from '../../../utils/assetPath'
import ArrowIcon from '../../common/ArrowIcon'
import Button from '../../common/Button/Button'
import './MoreWork.css'

/** Smaller design projects shown in a grid below the featured projects. */
export default function MoreWork() {
  const behance = getSocialLink('Behance')

  return (
    <section id="more-work" className="section more" aria-labelledby="more-title">
      <div className="shell">
        <div className="more-head" data-reveal>
          <h2 id="more-title">More work</h2>
          {behance && (
            <Button variant="outline" href={behance.url} external>
              See all on Behance <ArrowIcon />
            </Button>
          )}
        </div>

        <ul className="more-grid">
          {moreWork.map((work, index) => (
            <li
              key={work.title}
              className="more-card"
              data-reveal
              style={{ '--d': `${index * 0.08}s` }}
            >
              <div className="more-img">
                {work.image ? (
                  <img
                    src={assetPath(work.image)}
                    alt={`${work.title} design`}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <TaskListPlaceholder />
                )}
              </div>
              <p className="label">{work.category}</p>
              <h3>{work.title}</h3>
              <p>{work.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** Simple task-list illustration for work that has no screenshot. */
function TaskListPlaceholder() {
  return (
    <div className="more-placeholder" aria-hidden="true">
      <span>Tasks</span>
      <i />
      <i />
      <i />
    </div>
  )
}
