import logoImg from '../assets/logo.png'

/**
 * Crewflow logo = CF robot image + brand name, clickable (goes to #top).
 *
 * Props (all optional, so <Logo /> works everywhere):
 *  - size:          image size in px (default 40)
 *  - showText:      show the "Crewflow" word next to the image (default true)
 *  - light:         white text (for dark backgrounds)
 *  - className:     extra classes for the link wrapper
 *  - textClassName: extra classes for the text
 */
export default function Logo({
  size = 40,
  showText = true,
  light = false,
  className = '',
  textClassName = '',
  ...rest
}) {
  return (
    <a
      href="#top"
      aria-label="Crewflow home"
      className={`flex items-center gap-2 ${className}`}
      {...rest}
    >
      <img
        src={logoImg}
        alt="Crewflow logo"
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className="shrink-0 rounded-xl object-contain"
        draggable="false"
      />
      {showText && (
        <span
          className={`text-lg font-extrabold leading-[1.05] tracking-tight sm:text-2xl ${
            light ? 'text-white' : 'text-brand-dark'
          } ${textClassName}`}
        >
          Crewflow
        </span>
      )}
    </a>
  )
}

export { Logo }