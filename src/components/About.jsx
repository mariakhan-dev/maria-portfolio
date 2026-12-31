function About() {
  return (
    <section id="about" className="about-section section-shell">
      <div className="section-kicker"><span>01 / About</span><i /></div>

      <div className="about-grid">
        <div className="about-visual">
          <div className="about-photo">
            <img src="/images/about-workspace.webp" alt="Maria Khan" loading="lazy" />
          </div>
          <div className="about-caption">
            <span>Software Developer</span>
            <b>Maria Khan</b>
          </div>
          <div className="about-deco" aria-hidden="true">M<span>k</span></div>
        </div>

        <div className="about-copy">
          <p className="section-label">About me</p>
          <h2>Practical solutions.<br /><em>Reliable software.</em></h2>
          <p className="about-lead">
            I am a computer science student focused on full-stack development.
          </p>
          <p>
            I work with frontend and backend technologies, databases and API integrations. My projects include web applications, an Android attendance system and an offline-first Windows clinic application.
          </p>

          <div className="about-values">
            <div className="about-value"><b>Interests</b><span>Web applications and desktop software.</span></div>
            <div className="about-value"><b>Technologies</b><span>React, Laravel, PHP, Tauri, Rust and SQL.</span></div>
            <div className="about-value"><b>Work style</b><span>Clear requirements, careful implementation and testing.</span></div>
          </div>

          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
