import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (event) => setForm({ ...form, [event.target.name]: event.target.value })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setStatus('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `New Portfolio Message from ${form.name}`,
          from_name: 'Maria Portfolio',
          ...form,
        }),
      })
      const data = await response.json()

      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', project: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="contact-section section-shell">
      <div className="section-kicker"><span>04 / Contact</span><i /></div>

      <div className="contact-grid">
        <div className="contact-copy">
          <p className="section-label">Contact</p>
          <h2>Discuss a project<br /><em>or opportunity.</em></h2>
          <p>For project enquiries and professional opportunities, contact me by email or use the form.</p>

          <div className="contact-note">
            <span aria-hidden="true">&#9993;</span>
            <div>
              <b>Email</b>
              <small><a className="inline-mail" href="mailto:marokhan671@gmail.com">marokhan671@gmail.com</a></small>
            </div>
          </div>

          <div className="contact-social">
            <a href="https://github.com/mariakhan-dev" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">&rarr;</span></a>
            <a href="https://github.com/mariakhan-dev?tab=repositories" target="_blank" rel="noreferrer">Repositories <span aria-hidden="true">&rarr;</span></a>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>Enquiry form</span>
            <b>Send a message.</b>
          </div>

          <div className="form-row">
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" autoComplete="name" />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" autoComplete="email" />
            </label>
          </div>

          <label>
            Project type
            <select name="project" value={form.project} onChange={handleChange} required>
              <option value="">Choose one</option>
              <option>Business Website</option>
              <option>Web Application</option>
              <option>Desktop Application</option>
              <option>E-Commerce</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Details
            <textarea name="message" value={form.message} onChange={handleChange} required rows="4" placeholder="Briefly describe your enquiry..." />
          </label>

          <button type="submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send message'} <span aria-hidden="true">&rarr;</span>
          </button>

          {status === 'success' && <p className="form-success" role="status">Thank you. Your message has been sent.</p>}
          {status === 'error' && <p className="form-error" role="alert">Could not send. Please email me directly.</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact
