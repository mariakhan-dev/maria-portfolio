import { useEffect, useRef, useState } from 'react'

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const previousBodyOverflow = useRef('')

  const projects = [
    {
      id: 'eaglenest',
      number: '01',
      label: 'Desktop Product',
      kind: 'Windows Desktop App',
      title: 'EagleNest Clinic',
      subtitle: 'Offline-First Clinic Management System',
      description:
        'Offline clinic software for patients, appointments, queue, billing, reports and backups.',
      showcase: '/projects/eaglenest/showcase/eaglenest-main.webp',
      wideShowcase: '/projects/eaglenest/showcase/eaglenest-vision.webp',
      downloadUrl: 'https://github.com/mariakhan-dev/eaglenest-clinic/releases/download/v0.1.0/EagleNest-Clinic-Setup-v0.1.0.exe',
      githubUrl: 'https://github.com/mariakhan-dev/eaglenest-clinic',
      stack: ['Tauri', 'React', 'TypeScript', 'Rust', 'SQLite'],
      highlights: ['Offline-First', 'Local Backups', 'Billing & Reports', 'Windows Installer'],
      systems: [
        {
          number: '01',
          name: 'Clinic Operations',
          type: 'Daily Workflow',
          showcase: '/projects/eaglenest/screens/dashboard.webp',
          description:
            'A clear dashboard and workflow for day-to-day clinic activity, reminders, and queue visibility.',
          features: ['Dashboard overview', 'Queue visibility', 'Follow-up reminders', 'Fast local workflow', 'Offline-ready', 'Simple navigation'],
          screenshots: [
            { image: '/projects/eaglenest/screens/dashboard.webp', label: 'Dashboard' },
            { image: '/projects/eaglenest/screens/reminders.webp', label: 'Reminders & Queue' },
            { image: '/projects/eaglenest/screens/template.webp', label: 'Message Template' },
          ],
        },
        {
          number: '02',
          name: 'Billing & Records',
          type: 'Practice Management',
          showcase: '/projects/eaglenest/screens/billing.webp',
          description:
            'Billing, reports, and settings designed for practical clinic use with local data and printable records.',
          features: ['Billing', 'Reports', 'Printable records', 'Settings', 'Local SQLite data', 'Backup-ready'],
          screenshots: [
            { image: '/projects/eaglenest/screens/billing.webp', label: 'Billing' },
            { image: '/projects/eaglenest/screens/reports.webp', label: 'Reports' },
            { image: '/projects/eaglenest/screens/settings.webp', label: 'Settings & Print' },
          ],
        },
      ],
    },
    {
      id: 'attendance',
      number: '02',
      label: 'Featured System',
      kind: 'Web + Android',
      title: 'Smart Attendance System',
      subtitle: 'QR + GPS Attendance Platform',
      description:
        'QR and GPS attendance across admin, teacher and student apps.',
      showcase: '/projects/attendance/showcase/attendance-main.webp',
      liveUrl: 'https://smart-attendance.lovestoblog.com/',
      demoUrl: 'https://drive.google.com/file/d/1rZ4lSEaxiRHvSFmVdjo_xEitpVOwvspP/view?usp=drive_link',
      stack: ['PHP', 'MySQL', 'Kotlin', 'Android', 'QR', 'GPS'],
      highlights: ['3 Connected Systems', 'QR Attendance', 'GPS Validation', 'Real-Time Monitoring'],
      systems: [
        {
          number: '01',
          name: 'Admin Portal',
          type: 'Web Administration',
          showcase: '/projects/attendance/admin/admin-showcase.webp',
          description:
            'Centralized management for students, teachers, classes, subjects, and academic assignments.',
          features: ['Dashboard', 'Student management', 'Teacher management', 'Classes & subjects', 'Academic assignments', 'System settings'],
          screenshots: [
            { image: '/projects/attendance/admin/dashboard.webp', label: 'Dashboard' },
            { image: '/projects/attendance/admin/manage-teachers.webp', label: 'Teacher Management' },
          ],
        },
        {
          number: '02',
          name: 'Teacher Portal',
          type: 'Attendance Management',
          showcase: '/projects/attendance/teacher/teacher-showcase.webp',
          description:
            'Teachers can create attendance sessions, display QR codes, monitor attendance, and review session history.',
          features: ['Attendance sessions', 'Dynamic QR', 'Live monitoring', 'Attendance history', 'Session management', 'Light & dark theme'],
          screenshots: [
            { image: '/projects/attendance/teacher/dashboard.webp', label: 'Teacher Dashboard' },
            { image: '/projects/attendance/teacher/qr-session.webp', label: 'Live QR Session' },
            { image: '/projects/attendance/teacher/attendance-history.webp', label: 'Attendance History' },
            { image: '/projects/attendance/teacher/settings-dark.webp', label: 'Dark Theme' },
          ],
        },
        {
          number: '03',
          name: 'Student Android App',
          type: 'Native Kotlin App',
          showcase: '/projects/attendance/student/student-showcase.webp',
          description:
            'Students scan classroom QR codes, validate their location, and access attendance information from their phones.',
          features: ['QR scanning', 'GPS validation', 'Attendance history', 'Student profile', 'Academic information', 'Native Android experience'],
          screenshots: [
            { image: '/projects/attendance/student/splash.webp', label: 'Student Portal' },
            { image: '/projects/attendance/student/scan.webp', label: 'QR Scanner' },
            { image: '/projects/attendance/student/history.webp', label: 'Attendance History' },
            { image: '/projects/attendance/student/profile.webp', label: 'Profile' },
          ],
        },
      ],
    },
    {
      id: 'novacart',
      number: '03',
      label: 'AI Commerce Project',
      kind: 'Full-Stack Web App',
      title: 'NovaCart AI',
      subtitle: 'Full-Stack AI E-Commerce Platform',
      description:
        'AI-powered storefront with admin, inventory, Stripe checkout and smart search.',
      showcase: '/projects/novacart/showcase/novacart-main.webp',
      liveUrl: 'https://novacart-ai.alwaysdata.net/',
      demoUrl: 'https://drive.google.com/file/d/12aUIAlXDyVmilgQRupfjxPoGVEMduBeG/view?usp=drive_link',
      githubUrl: 'https://github.com/mariakhan-dev/novacart-ai',
      stack: ['Laravel', 'PHP', 'PostgreSQL', 'Stripe', 'Groq AI', 'Cloudinary'],
      highlights: ['Customer Storefront', 'Admin Dashboard', 'AI Assistant', 'Stripe Checkout'],
      systems: [
        {
          number: '01',
          name: 'Customer Storefront',
          type: 'Shopping Experience',
          showcase: '/projects/novacart/customer/customer-showcase.webp',
          description:
            'Product discovery, favorites, cart, checkout, and AI-assisted recommendations in a polished customer experience.',
          features: ['Modern storefront', 'Product discovery', 'Smart search', 'Favorites & cart', 'AI shopping assistant', 'Stripe checkout'],
          screenshots: [
            { image: '/projects/novacart/customer/home.webp', label: 'Home Page' },
            { image: '/projects/novacart/customer/products.webp', label: 'Products' },
            { image: '/projects/novacart/customer/ai-assistant.webp', label: 'AI Assistant' },
            { image: '/projects/novacart/customer/product-details.webp', label: 'Product Details' },
          ],
        },
        {
          number: '02',
          name: 'Admin Dashboard',
          type: 'Store Management',
          showcase: '/projects/novacart/admin/admin-showcase.webp',
          description:
            'A focused back-office workspace for products, categories, inventory, orders, and store operations.',
          features: ['Admin dashboard', 'Product management', 'Category management', 'Stock control', 'Order management', 'Store analytics'],
          screenshots: [{ image: '/projects/novacart/admin/dashboard.webp', label: 'Admin Dashboard' }],
        },
      ],
    },
  ]

  const openProject = (project) => setSelectedProject(project)
  const closeProject = () => setSelectedProject(null)
  const openImage = (image, label) => setSelectedImage({ image, label })
  const closeImage = () => setSelectedImage(null)

  useEffect(() => {
    const modalIsOpen = Boolean(selectedProject || selectedImage)

    if (modalIsOpen) {
      if (document.body.style.overflow !== 'hidden') {
        previousBodyOverflow.current = document.body.style.overflow
      }
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = previousBodyOverflow.current
    }
  }, [selectedProject, selectedImage])

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        if (selectedImage) closeImage()
        else if (selectedProject) closeProject()
      }
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [selectedImage, selectedProject])

  return (
    <>
      <section id="projects" className="section-shell projects-section">
        <div className="section-kicker"><span>03 / Selected work</span><i /></div>

        <div className="projects-heading">
          <div>
            <p className="section-label">Projects</p>
            <h2>Real products.<br /><em>Built to work.</em></h2>
          </div>
          <p>
            Web, mobile and desktop systems built end to end.
          </p>
        </div>

        <div className="project-card-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <button
                onClick={() => openImage(project.showcase, `${project.title} overview`)}
                className="project-card-image"
                aria-label={`Open ${project.title} preview`}
              >
                <img src={project.showcase} alt={`${project.title} showcase`} loading="lazy" decoding="async" />
                <span className="project-image-index">{project.number} / {project.kind}</span>
                <span className="project-image-zoom">View preview <span aria-hidden="true">&rarr;</span></span>
              </button>

              <div className="project-card-body">
                <span className="project-category">{project.subtitle}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-card-actions">
                  <div className="project-card-links">
                    {project.downloadUrl && <a href={project.downloadUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Download (.exe) <span aria-hidden="true">&rarr;</span></a>}
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Live demo <span aria-hidden="true">&rarr;</span></a>}
                    {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>Watch demo <span aria-hidden="true">&rarr;</span></a>}
                    {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>GitHub <span aria-hidden="true">&rarr;</span></a>}
                  </div>
                  <div className="project-card-bottom">
                    <span className="project-stack-preview">{project.stack.slice(0, 3).join(' / ')}</span>
                    <button onClick={() => openProject(project)} className="project-arrow" aria-label={`Explore ${project.title}`}>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}

        </div>

        <p className="projects-note">
          <span className="projects-note-dot" aria-hidden="true" />
          More work in progress.
        </p>
      </section>

      {selectedProject && (
        <div className="project-modal-backdrop" onClick={closeProject} role="dialog" aria-modal="true" aria-label={`${selectedProject.title} case study`}>
          <div className="project-detail-shell" onClick={(event) => event.stopPropagation()}>
            <div className="project-detail-nav">
              <div className="project-detail-nav-inner">
                <div>
                  <p className="project-detail-kicker">Project case study</p>
                  <h3>{selectedProject.title}</h3>
                </div>
                <button onClick={closeProject} className="project-modal-close" aria-label="Close project">
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
            </div>

            <div className="project-detail-content">
              <div className="project-detail-hero">
                <div>
                  <p className="project-detail-sub">{selectedProject.subtitle}</p>
                  <h2>{selectedProject.title}</h2>
                  <p className="project-detail-desc">{selectedProject.description}</p>

                  <div className="project-detail-pills">
                    {selectedProject.highlights.map((item) => <span key={item}>{item}</span>)}
                  </div>

                  <div className="project-detail-actions">
                    {selectedProject.downloadUrl && <a href={selectedProject.downloadUrl} target="_blank" rel="noreferrer" className="button-primary">Download for Windows <span aria-hidden="true">&rarr;</span></a>}
                    {selectedProject.liveUrl && <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer" className="button-primary">Open live demo <span aria-hidden="true">&rarr;</span></a>}
                    {selectedProject.demoUrl && <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" className="button-secondary">Watch demo <span aria-hidden="true">&rarr;</span></a>}
                    {selectedProject.githubUrl && <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer" className="project-text-action">GitHub <span aria-hidden="true">&rarr;</span></a>}
                  </div>
                </div>

                <button className="project-detail-cover" onClick={() => openImage(selectedProject.showcase, `${selectedProject.title} overview`)} aria-label="Open full preview">
                  <img src={selectedProject.showcase} alt={selectedProject.title} loading="lazy" decoding="async" />
                  <span className="project-detail-cover-hint">View full image <span aria-hidden="true">&rarr;</span></span>
                </button>
              </div>

              {selectedProject.wideShowcase && (
                <div className="project-wide-banner">
                  <button onClick={() => openImage(selectedProject.wideShowcase, `${selectedProject.title} overview`)} aria-label="Open full banner">
                    <img src={selectedProject.wideShowcase} alt={selectedProject.title} loading="lazy" decoding="async" />
                    <span>View full image <span aria-hidden="true">&rarr;</span></span>
                  </button>
                </div>
              )}

              <div className="project-detail-systems">
                <div className="project-detail-section-head">
                  <div>
                    <p className="section-label">Inside the project</p>
                    <h3>Product areas &amp; real interfaces</h3>
                  </div>
                  <p>A closer look at the main modules. Click any screenshot to inspect the full interface.</p>
                </div>

                <div className="project-systems-grid">
                  {selectedProject.systems.map((system) => (
                    <article key={system.name} className="project-system-tile">
                      <div className="project-system-tile-visual">
                        <img src={system.showcase} alt={system.name} loading="lazy" decoding="async" />
                        <span>{system.number} / {system.type}</span>
                      </div>
                      <div className="project-system-tile-body">
                        <h4>{system.name}</h4>
                        <p>{system.description}</p>
                        <div className="project-system-feature-list">
                          {system.features.map((feature) => <span key={feature}>{feature}</span>)}
                        </div>
                        <div className="project-system-screens">
                          {system.screenshots.map((screen) => (
                            <button key={screen.image} onClick={() => openImage(screen.image, screen.label)} aria-label={`View ${screen.label}`}>
                              <img src={screen.image} alt={screen.label} loading="lazy" decoding="async" />
                              <span>{screen.label}</span>
                            </button>
                          ))}
                        </div>
                        <button className="project-system-view" onClick={() => openImage(system.showcase, `${system.name} showcase`)}>
                          View interface <span aria-hidden="true">&rarr;</span>
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="project-tech-panel">
                <div>
                  <p className="project-tech-kicker">Technology stack</p>
                  <h3>A focused stack chosen for reliability and maintainability.</h3>
                </div>
                <div className="project-tech-list">
                  {selectedProject.stack.map((technology) => <span key={technology}>{technology}</span>)}
                </div>
              </div>

              <div className="project-detail-footer">
                <button onClick={closeProject} className="button-secondary">
                  <span aria-hidden="true">&larr;</span> Back to projects
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedImage && (
        <div className="lightbox-backdrop" onClick={closeImage} role="dialog" aria-modal="true" aria-label={selectedImage.label}>
          <div className="lightbox" onClick={(event) => event.stopPropagation()}>
            <div className="lightbox-bar">
              <div>
                <p className="project-detail-kicker">Full preview</p>
                <p className="lightbox-title">{selectedImage.label}</p>
              </div>
              <button onClick={closeImage} className="project-modal-close" aria-label="Close image">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <div className="lightbox-body">
              <img src={selectedImage.image} alt={selectedImage.label} decoding="async" />
            </div>
            <p className="lightbox-hint">Click outside or press Esc to close</p>
          </div>
        </div>
      )}
    </>
  )
}

export default Projects
