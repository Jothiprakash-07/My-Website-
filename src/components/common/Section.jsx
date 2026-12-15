/**
 * Standard page section: small label, large heading and an optional intro
 * paragraph, followed by the section content.
 */
export default function Section({
  id,
  label,
  title,
  intro,
  children,
  className = '',
  dark = false,
}) {
  const titleId = `${id}-title`
  const sectionClassName = `section ${dark ? 'is-dark ' : ''}${className}`

  return (
    <section id={id} className={sectionClassName} aria-labelledby={titleId}>
      <div className="shell">
        <header className="section-head">
          <div data-reveal>
            <p className={`label${dark ? ' on-dark' : ''}`}>{label}</p>
            <h2 id={titleId}>{title}</h2>
          </div>

          {intro && (
            <p data-reveal style={{ '--d': '.1s' }}>
              {intro}
            </p>
          )}
        </header>

        {children}
      </div>
    </section>
  )
}
