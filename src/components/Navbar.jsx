import MobileMenu from './MobileMenu'

function Navbar() {
  const links = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Contact', '#contact'],
  ]

  return (
    <nav className="site-nav">
      <div className="site-nav-inner">
        <a href="#top" className="brand-mark" aria-label="Maria Khan home">
          <span className="brand-monogram">M</span>
          <span>
            Maria Khan<span className="brand-dot">.</span>
          </span>
        </a>

        <div className="desktop-links">
          {links.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </div>

        <div className="nav-actions">
          <a href="https://github.com/mariakhan-dev" className="nav-ghost" target="_blank" rel="noreferrer">GitHub</a>
          <a href="#contact" className="nav-cta">Let&apos;s talk <span aria-hidden="true">&rarr;</span></a>
        </div>

        <MobileMenu />
      </div>
    </nav>
  )
}

export default Navbar
