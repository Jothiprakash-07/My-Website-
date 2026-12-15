import { FiCode, FiCpu, FiDatabase, FiPenTool } from 'react-icons/fi'

import { skillGroups } from '../../../data/skills'
import Section from '../../common/Section'
import TechIcon from '../../common/TechIcon/TechIcon'
import ToolList from './ToolList'
import './Skills.css'

// Keys are the `icon` values used in src/data/skills.js.
const GROUP_ICONS = {
  design: FiPenTool,
  frontend: FiCode,
  backend: FiDatabase,
  workflow: FiCpu,
}

export default function Skills() {
  return (
    <Section
      id="skills"
      label="Skills & tools"
      dark
      title={
        <>
          Design <span className="serif-i">meets</span> <span className="accent">code</span>
        </>
      }
      intro="A toolkit that covers the whole path — from research and wireframes to components, content management, and launch."
    >
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = GROUP_ICONS[group.icon] ?? FiCode

          return (
            <article
              key={group.title}
              className="skill-card"
              data-reveal
              style={{ '--d': `${index * 0.07}s` }}
            >
              <div className="skill-top">
                <span className="skill-icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="skill-count">{String(group.items.length).padStart(2, '0')}</span>
              </div>

              <h3>{group.title}</h3>

              <ul>
                {group.items.map((item) => (
                  <li key={item}>
                    <TechIcon name={item} size="sm" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>

      <ToolList />
    </Section>
  )
}
