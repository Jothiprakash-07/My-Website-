/**
 * Shared button. Renders a link when `href` is given, otherwise a <button>.
 * Use a link (`href`) for navigation and a button (`onClick`) for actions.
 *
 * Props
 *   variant   'primary'  dark pill (default)
 *             'light'    white pill, for dark or coloured backgrounds
 *             'blue'     blue pill, for the main download action
 *             'outline'  transparent pill with a border ('ghost' also works)
 *             'link'     plain text link with an underline on hover
 *             'icon'     round icon-only button; pass an `aria-label`
 *   onDark    Adjusts outline, link and icon variants for dark backgrounds.
 *   icon      Icon shown in the round badge at the end of a pill button.
 *   href      Link target. Use with `external` to open in a new tab,
 *             or with `download` to download the file (`true`, or a file
 *             name to save it as).
 *   disabled  Greys the button out and blocks clicks.
 *   loading   Marks the button busy and blocks clicks.
 *
 * Any other props (onClick, aria-*, type…) are passed to the element.
 */
const VARIANT_CLASSES = {
  primary: '',
  light: 'light',
  blue: 'blue',
  outline: 'ghost',
  ghost: 'ghost',
  link: 'link',
  icon: 'icon',
}

export default function Button({
  children,
  variant = 'primary',
  onDark = false,
  icon = null,
  href,
  external = false,
  download = false,
  disabled = false,
  loading = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const isInactive = disabled || loading
  const classNames = ['btn', VARIANT_CLASSES[variant], onDark && 'on-dark', className]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {children}
      {icon && (
        <>
          {' '}
          <span className="btn-dot">{icon}</span>
        </>
      )}
    </>
  )

  if (href && !isInactive) {
    const linkProps = {
      ...(external && { target: '_blank', rel: 'noreferrer' }),
      ...(download && { download }),
    }

    return (
      <a className={classNames} href={href} {...linkProps} {...rest}>
        {content}
      </a>
    )
  }

  if (href) {
    // A disabled link has no href, so it cannot be followed or focused.
    return (
      <a className={classNames} aria-disabled="true" aria-busy={loading || undefined} {...rest}>
        {content}
      </a>
    )
  }

  return (
    <button
      className={classNames}
      type={type}
      disabled={isInactive}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  )
}
