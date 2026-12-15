import { toolIcons } from '../../../data/tools'
import './TechIcon.css'

/**
 * Brand icon for a tool or technology, on a white tile. Renders nothing when
 * `name` has no entry in `toolIcons` (src/data/tools.js). Decorative: the
 * tool's name should always appear as text next to it.
 *
 * size  'sm' (24px tile) or 'md' (40px tile)
 */
export default function TechIcon({ name, size = 'md' }) {
  const entry = toolIcons[name]

  if (!entry) return null

  const Icon = entry.icon

  return (
    <span className={`tech-icon tech-icon--${size}`} aria-hidden="true">
      <Icon style={{ color: entry.color }} />
    </span>
  )
}
