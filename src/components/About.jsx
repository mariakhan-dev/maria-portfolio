function About() {
  return (
    <section id="about" className="about-section section-shell">
      <div className="section-kicker"><span>01 / About</span><i /></div>

      <div className="about-grid">
        <div className="about-visual">
          <div className="about-photo">
            <img src="/images/about-workspace.svg" alt="Illustration of a developer workspace with code on a laptop" loading="lazy" />
          </div>
          <div className="about-caption">
            <span>Behind the code</span>
            <b>Ideas into software</b>
          </div>
          <div className="about-deco" aria-hidden="true">M<span>k</span></div>
        </div>

        <div className="about-copy">
          <p className="section-label">Hello</p>
          <h2>Clear thinking.<br /><em>Solid builds.</em></h2>
          <p className="about-lead">
            I turn ideas into maintainable software — simple on the surface, strong underneath.
          </p>
          <p>
            I work across frontend, backend, databases and integrations. My projects include web
            platforms, an Android-connected attendance system and an offline-first Windows clinic app.
          </p>

          <div className="about-values">
            <div className="about-value"><b>Focus</b><span>Useful products, clean interfaces, dependable workflows.</span></div>
            <div className="about-value"><b>Stack</b><span>React, Laravel, PHP, Tauri, Rust and SQLite.</span></div>
            <div className="about-value"><b>Approach</b><span>Build carefully, test the real flow, keep things maintainable.</span></div>
          </div>

          <a className="text-link" href="#contact">
            Let&apos;s talk <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
