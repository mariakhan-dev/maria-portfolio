function Skills() {
  const groups = [
    {
      n: '01',
      title: 'Frontend',
      text: 'Interfaces that feel clear, responsive, and polished on every screen.',
      tags: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      n: '02',
      title: 'Backend & data',
      text: 'Application logic, APIs, authentication, and structured data you can trust.',
      tags: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Database Design'],
    },
    {
      n: '03',
      title: 'Desktop & systems',
      text: 'Practical software beyond the browser, built for real workflows.',
      tags: ['Tauri', 'Rust', 'SQLite', 'Offline-first', 'Local backups'],
    },
    {
      n: '04',
      title: 'AI & integrations',
      text: 'Useful product features powered by the right services and APIs.',
      tags: ['Groq AI', 'Stripe', 'Cloudinary', 'Kotlin / Android', 'GPS & QR'],
    },
  ]

  return (
    <section id="skills" className="skills-section section-shell">
      <div className="section-kicker"><span>02 / What I bring</span><i /></div>

      <div className="skills-heading">
        <div>
          <p className="section-label">Skills &amp; capabilities</p>
          <h2>A versatile stack.<br /><em>One clear purpose.</em></h2>
        </div>
        <p>From the first screen to the database behind it.</p>
      </div>

      <div className="skill-grid">
        {groups.map((group) => (
          <article className="skill-card" key={group.n}>
            <div className="skill-card-top">
              <span>{group.n}</span>
              <span className="skill-card-rule" aria-hidden="true" />
            </div>
            <h3>{group.title}</h3>
            <p>{group.text}</p>
            <div className="skill-tags">
              {group.tags.map((tag) => <span key={tag}>{tag}</span>)}
            </div>
          </article>
        ))}
      </div>

      <div className="skills-footnote">
        <span className="skills-footnote-dot" aria-hidden="true" />
        Always learning. Always building.
      </div>
    </section>
  )
}

export default Skills
