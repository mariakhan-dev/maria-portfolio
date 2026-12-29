function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#top" className="brand-mark">
            <span className="brand-monogram">M</span>
            <span>Maria Khan<span className="brand-dot">.</span></span>
          </a>
          <p>Software development<br />and practical solutions.</p>
          <div className="footer-social">
            <a href="https://github.com/mariakhan-dev" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
            <a href="mailto:marokhan671@gmail.com" aria-label="Email">@</a>
          </div>
        </div>

        <div className="footer-nav">
          <span className="footer-nav-label">Navigation</span>
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="footer-cta">
          <span className="footer-nav-label">Contact</span>
          <p>For enquiries and opportunities.</p>
          <a className="footer-mail" href="mailto:marokhan671@gmail.com">marokhan671@gmail.com</a>
        </div>

        <a className="back-top" href="#top" aria-label="Back to top">
          <span aria-hidden="true">&uarr;</span>
        </a>
      </div>

      <div className="footer-bottom">
        <span>&copy; {year} Maria Khan. All rights reserved.</span>
        <span>Designed &amp; developed by Maria Khan</span>
      </div>
    </footer>
  )
}

export default Footer
