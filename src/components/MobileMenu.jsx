import { useState } from 'react'

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const links = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <div className="mobile-nav">
      <button
        className="mobile-toggle"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
      >
        <span aria-hidden="true">{open ? '?' : '?'}</span>
      </button>

      {open && (
        <div className="mobile-panel" id="mobile-nav-panel">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
              <span aria-hidden="true">&rarr;</span>
            </a>
          ))}
          <a className="mobile-panel-cta" href="#contact" onClick={() => setOpen(false)}>
            Start a project <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      )}
    </div>
  )
}

export default MobileMenu
