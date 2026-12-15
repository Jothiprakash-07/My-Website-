import { FiCheckCircle, FiCompass, FiGitBranch, FiLayout } from 'react-icons/fi'

import { processSteps } from '../../../data/process'
import { formatIndex } from '../../../utils/formatIndex'
import Section from '../../common/Section'
import './Process.css'

// One icon per step, in the same order as `processSteps`.
const STEP_ICONS = [FiCompass, FiGitBranch, FiLayout, FiCheckCircle]

export default function Process() {
  return (
    <Section
      id="process"
      label="My design process"
      title={
        <>
          How I design <span className="accent">&amp;</span> build
        </>
      }
      intro="Four stages, from the first conversation to a reviewed, responsive build."
    >
      <ol className="process">
        {processSteps.map((step, index) => {
          const Icon = STEP_ICONS[index % STEP_ICONS.length]

          return (
            <li
              key={step.title}
              className="process-step"
              data-reveal
              style={{ '--d': `${index * 0.08}s` }}
            >
              <div className="process-head">
                <span className="process-num">{formatIndex(index)}</span>
                <Icon aria-hidden="true" />
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              <span className="process-bar" aria-hidden="true" />
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
