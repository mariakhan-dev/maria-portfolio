import { useEffect, useState } from 'react'

function MobileMenu() {
  const [open, setOpen] = useState(false)
  const links = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  useEffect(() => {
    if (!open) return undefined

    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open])

  return (
    <div className="mobile-nav">
      <button
        className="mobile-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
      >
        <span aria-hidden="true">{open ? '×' : '☰'}</span>
      </button>

      {open && (
        <nav className="mobile-panel" id="mobile-nav-panel" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>
              {label}
              <span aria-hidden="true">&rarr;</span>
            </a>
          ))}
          <a className="mobile-panel-cta" href="#contact" onClick={() => setOpen(false)}>
            Contact me <span aria-hidden="true">&rarr;</span>
          </a>
        </nav>
      )}
    </div>
  )
}

export default MobileMenu
