import './Skills.css'

function Skills() {
  const groups = [
    {
      n: '01',
      title: 'Frontend',
      text: 'Building responsive user interfaces.',
      tags: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      n: '02',
      title: 'Backend & data',
      text: 'Developing application logic, APIs and databases.',
      tags: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Database Design'],
    },
    {
      n: '03',
      title: 'Desktop & systems',
      text: 'Developing desktop applications and local data workflows.',
      tags: ['Tauri', 'Rust', 'SQLite', 'Offline-first', 'Local backups'],
    },
    {
      n: '04',
      title: 'AI & integrations',
      text: 'Integrating AI services and third-party platforms.',
      tags: ['Groq AI', 'Stripe', 'Cloudinary', 'Kotlin / Android', 'GPS & QR'],
    },
  ]

  return (
    <section id="skills" className="skills-section section-shell">
      <div className="section-kicker"><span>02 / Skills</span><i /></div>

      <div className="skills-heading">
        <div>
          <p className="section-label">Technical skills</p>
          <h2>Tools I use<br /><em>to build software.</em></h2>
        </div>
        <p>Frontend, backend and application development.</p>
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
        Currently expanding my skills in AI and deep learning.
      </div>
    </section>
  )
}

export default Skills
