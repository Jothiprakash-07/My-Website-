import { assetPath } from '../../../utils/assetPath'
import './ProjectMockup.css'

const CHART_BAR_HEIGHTS = [42, 68, 54, 80, 62, 92, 74]

/** Address shown in the fake browser bar. Never throws on a malformed URL. */
function getDisplayHost(project) {
  if (!project.liveUrl) return `${project.slug}.design`

  try {
    return new URL(project.liveUrl).host
  } catch {
    return project.liveUrl
  }
}

/**
 * Browser-window frame around a project screenshot. Shows an abstract
 * dashboard illustration when the project has no screenshot yet.
 */
export default function ProjectMockup({ project, eager = false }) {
  return (
    <div className="mockup">
      <div className="mockup-bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <p>{getDisplayHost(project)}</p>
      </div>

      <div className="mockup-screen">
        {project.thumbnail ? (
          <img
            src={assetPath(project.thumbnail)}
            alt={`${project.title} — ${project.category}`}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        ) : (
          <DashboardIllustration />
        )}
      </div>
    </div>
  )
}

function DashboardIllustration() {
  return (
    <div className="dash-art" role="img" aria-label="Illustrative dashboard layout">
      <div className="dash-side">
        {[0, 1, 2, 3, 4].map((index) => (
          <span key={index} className={index === 1 ? 'on' : ''} />
        ))}
      </div>

      <div className="dash-main">
        <div className="dash-kpis">
          {[0, 1, 2].map((index) => (
            <div key={index}>
              <span />
              <b />
            </div>
          ))}
        </div>

        <div className="dash-row">
          <div className="dash-chart">
            {CHART_BAR_HEIGHTS.map((height, index) => (
              <i key={index} style={{ height: `${height}%`, '--i': index }} />
            ))}
          </div>
          <div className="dash-donut" />
        </div>

        <div className="dash-table">
          {[0, 1, 2].map((index) => (
            <div key={index}>
              <span />
              <span />
              <em />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
