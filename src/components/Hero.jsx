function Hero() {
  const tech = ['React', 'Laravel', 'PHP', 'Tauri', 'Rust', 'MySQL']

  return (
    <section id="top" className="hero-section">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-gridlines" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-eyebrow">
            <span className="hero-eyebrow-line" aria-hidden="true" />
            Full-stack developer / Pakistan
          </p>

          <h1>
            Clean software,
            <br />
            <em>real impact</em><span className="hero-period">.</span>
          </h1>

          <p className="hero-intro">
            I build web apps, desktop tools and connected systems with clear interfaces,
            reliable backend logic and practical workflows.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              See my work <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="button-secondary" href="#contact">
              Contact me <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div className="hero-tech">
            <span>Stack</span>
            <div>
              {tech.map((item) => (
                <b key={item}>{item}</b>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="hero-image-frame">
            <div className="hero-image-wash" aria-hidden="true" />
            <img src="/images/maria-developer.webp" alt="Portrait of Maria Khan" loading="eager" fetchPriority="high" />
            <div className="hero-frame-badge">
              <span className="hero-frame-badge-dot" aria-hidden="true" />
              Available for freelance work
            </div>
          </div>

          <div className="hero-note note-top">
            <span className="note-icon" aria-hidden="true">&#10022;</span>
            <span>Thoughtful design<br /><strong>Reliable development</strong></span>
          </div>
          <div className="hero-note note-bottom">
            <span className="code-symbol" aria-hidden="true">&lt;/&gt;</span>
            <span><strong>From idea to launch</strong><br />Full-stack development</span>
          </div>
        </div>
      </div>

      <div className="hero-bottomline">
        <span>Independent developer</span>
        <span>Based in Pakistan &mdash; working worldwide</span>
        <span>Scroll to explore &darr;</span>
      </div>
    </section>
  )
}

export default Hero
