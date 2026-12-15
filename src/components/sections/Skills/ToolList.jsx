import { designTools } from '../../../data/tools'
import TechIcon from '../../common/TechIcon/TechIcon'
import './ToolList.css'

/** Row of design tool logos shown under the skill cards. */
export default function ToolList() {
  return (
    <div className="tools-wrap" data-reveal>
      <p className="label on-dark">Design tools</p>

      <ul className="tools" aria-label="Design tools">
        {designTools.map((name) => (
          <li key={name}>
            <TechIcon name={name} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}
