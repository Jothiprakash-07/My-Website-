import { marqueeItems } from '../../../data/skills'
import './Marquee.css'

/** Endless scrolling strip of skills. The list is rendered twice for a seamless loop. */
export default function Marquee() {
  const items = marqueeItems.map((word) => (
    <li key={word}>
      {word}
      <span aria-hidden="true">✦</span>
    </li>
  ))

  return (
    <div id="marquee" className="marquee" aria-label="Skills overview">
      <div className="marquee-track">
        <ul>{items}</ul>
        <ul aria-hidden="true">{items}</ul>
      </div>
    </div>
  )
}
