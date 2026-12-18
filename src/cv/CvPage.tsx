import { useEffect, useState } from 'react'
import { cv } from './cvData'
import './CvPage.css'

const LEVEL_COLORS = ['#9b9b9b', '#c02942', '#d95b43', '#fecc23', '#467a3c', '#4e8ddb', '#7652c9', '#c252c9', '#542437', '#997c52']

function initials(text: string) {
  return text
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export default function CvPage() {
  const level = new Date().getFullYear() - cv.startYear
  const levelColor = LEVEL_COLORS[level % 10]
  const totalSkills = cv.stack.reduce((n, g) => n + g.skills.length, 0)
  const totalAchievements = cv.jobs.reduce((n, j) => n + j.achievements.length, 0)
  const [openJob, setOpenJob] = useState<number | null>(0)
  const [showMore, setShowMore] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = (e: React.MouseEvent) => {
    e.preventDefault()
    setContactOpen(true)
  }

  useEffect(() => {
    const prev = document.title
    document.title = `${cv.alias} :: Perfil`
    return () => {
      document.title = prev
    }
  }, [])

  return (
    <div className="sp-page">
      <nav className="sp-topbar">
        <div className="sp-topbar-inner">
          <a href="/" className="sp-brand">
            <span className="sp-brand-mark">EP</span>
            <span>PORTAFOLIO</span>
          </a>
          <div className="sp-nav-links">
            <a href="/" className="active">CV</a>
            <a href="#contacto" onClick={openContact}>CONTACTO</a>
          </div>
        </div>
      </nav>

      <div className="sp-bg">
        <div className="sp-container">
          {/* ===== Header ===== */}
          <header className="sp-header">
            <div className="sp-avatar-wrap">
              <div className="sp-avatar-frame" />
              <div className="sp-avatar">{initials(cv.alias)}</div>
            </div>

            <div className="sp-header-info">
              <h1 className="sp-persona">{cv.alias}</h1>
              <div className="sp-realname">
                <span>{cv.name}</span>
                <span className="sp-flag" aria-label="Argentina" title="Argentina">
                  <i /><i /><i />
                </span>
                <span className="sp-muted">{cv.location}</span>
              </div>
              <p className="sp-summary">
                <strong>{cv.title}</strong>
                <br />
                {cv.headline}
              </p>
              <button className="sp-link-btn" onClick={() => setShowMore((v) => !v)}>
                {showMore ? 'Ocultar información' : 'Ver más información'}
              </button>
              {showMore && (
                <ul className="sp-more">
                  <li><span>Email</span><a href={`mailto:${cv.email}`}>{cv.email}</a></li>
                  <li><span>Teléfono</span><a href={`tel:${cv.phone.replace(/\D/g, '')}`}>{cv.phone}</a></li>
                  <li><span>Ubicación</span>{cv.location}</li>
                </ul>
              )}
            </div>

            <aside className="sp-header-right">
              <div className="sp-level-row">
                <span className="sp-level-label">Nivel</span>
                <span className="sp-level" style={{ borderColor: levelColor }} title={`${level} años de experiencia`}>
                  {level}
                </span>
              </div>
              <div className="sp-featured-badge">
                <div className="sp-badge-icon">
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path d="M24 6 42 15v2L24 26 6 17v-2z" fill="#66c0f4" />
                    <path d="M12 21v9c0 4 6 8 12 8s12-4 12-8v-9l-12 6z" fill="#3a8fc9" />
                    <path d="M40 17v13" stroke="#c6d4df" strokeWidth="2" />
                    <circle cx="40" cy="31" r="2" fill="#c6d4df" />
                  </svg>
                </div>
                <div>
                  <div className="sp-badge-name">Técnico Superior</div>
                  <div className="sp-muted sp-small">{level * 100} XP</div>
                </div>
              </div>
              <div className="sp-header-actions">
                <a className="sp-btn sp-btn-green" href="#contacto" onClick={openContact}>Contactar</a>
                <a className="sp-btn" href={cv.pdf} download>Descargar CV</a>
              </div>
            </aside>
          </header>

          {/* ===== Body ===== */}
          <div className="sp-body">
            <main className="sp-main">
              {/* Info box */}
              <section className="sp-showcase">
                <h2 className="sp-showcase-title">Perfil profesional</h2>
                <div className="sp-showcase-content sp-infobox">
                  {cv.profile.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>

              {/* Achievement showcase -> stack */}
              <section className="sp-showcase">
                <h2 className="sp-showcase-title">Stack técnico — Vitrina de logros</h2>
                <div className="sp-showcase-content">
                  <div className="sp-stat-row">
                    <div><strong>{totalSkills}</strong><span>Tecnologías</span></div>
                    <div><strong>{cv.stack.length}</strong><span>Áreas</span></div>
                    <div><strong>100%</strong><span>Compromiso</span></div>
                  </div>
                  {cv.stack.map((group) => (
                    <div key={group.name} className="sp-skill-group">
                      <div className="sp-skill-group-name">{group.name}</div>
                      <div className="sp-skill-icons">
                        {group.skills.map((s) => (
                          <div key={s.label} className="sp-ach" tabIndex={0}>
                            <span className="sp-ach-icon">{s.short}</span>
                            <span className="sp-tooltip">{s.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Badge showcase -> education */}
              <section className="sp-showcase">
                <h2 className="sp-showcase-title">Formación académica — Vitrina de insignias</h2>
                <div className="sp-showcase-content sp-edu">
                  <div className="sp-edu-badge">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <polygon points="32,4 58,18 58,46 32,60 6,46 6,18" fill="#1f3c58" stroke="#66c0f4" strokeWidth="2" />
                      <text x="32" y="40" textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">189</text>
                    </svg>
                  </div>
                  <div>
                    <div className="sp-edu-title">{cv.education.title}</div>
                    <div className="sp-muted">{cv.education.institution}</div>
                    <div className="sp-rarity">Insignia obtenida · Título de nivel superior</div>
                  </div>
                </div>
              </section>

              {/* Recent activity -> experience */}
              <section className="sp-showcase">
                <h2 className="sp-showcase-title sp-title-split">
                  <span>Experiencia laboral</span>
                  <span className="sp-muted sp-small">{level} años en total</span>
                </h2>
                <div className="sp-showcase-content sp-activity">
                  {cv.jobs.map((job, i) => {
                    const open = openJob === i
                    return (
                      <article key={job.company} className="sp-game">
                        <div className="sp-game-row">
                          <div
                            className="sp-capsule"
                            style={{ background: `linear-gradient(135deg, ${job.colors[0]}, ${job.colors[1]})` }}
                          >
                            <span>{job.company}</span>
                          </div>
                          <div className="sp-game-info">
                            <div className="sp-game-name">
                              {job.company}
                              {job.note && <span className="sp-muted"> ({job.note})</span>}
                            </div>
                            <div className="sp-game-role">{job.role}</div>
                          </div>
                          <div className="sp-game-hours">
                            <div>{job.years} {job.years === 1 ? 'año' : 'años'} en registro</div>
                            <div className="sp-muted">{job.period}</div>
                          </div>
                        </div>
                        <button className="sp-ach-bar" onClick={() => setOpenJob(open ? null : i)} aria-expanded={open}>
                          <span>Progreso de logros</span>
                          <span className="sp-muted">
                            {job.achievements.length} de {job.achievements.length}
                          </span>
                          <span className="sp-progress"><i /></span>
                          <span className="sp-chevron">{open ? '▲' : '▼'}</span>
                        </button>
                        {open && (
                          <ul className="sp-ach-list">
                            {job.achievements.map((a, k) => (
                              <li key={k}>
                                <span className="sp-ach-check" aria-hidden="true">✓</span>
                                <span>{a}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    )
                  })}
                </div>
              </section>
            </main>

            {/* ===== Right column ===== */}
            <aside className="sp-side">
              <div className="sp-status">
                <div className="sp-status-title">Disponible</div>
                <div className="sp-muted sp-small">Abierto a nuevas oportunidades</div>
              </div>

              <div className="sp-side-links">
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <span>Tecnologías</span><span className="sp-count">{totalSkills}</span>
                </a>
                <div className="sp-mini-badges">
                  {cv.stack.slice(0, 6).map((g) => (
                    <span key={g.name} title={g.name}>{g.skills[0].short}</span>
                  ))}
                </div>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <span>Empresas</span><span className="sp-count">{cv.jobs.length}</span>
                </a>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <span>Logros</span><span className="sp-count">{totalAchievements}</span>
                </a>
                <a href={cv.pdf} download>
                  <span>Descargar CV</span><span className="sp-count">PDF</span>
                </a>
              </div>

              <div className="sp-side-block">
                <div className="sp-side-title">
                  <span>Idiomas</span><span className="sp-count">{cv.languages.length}</span>
                </div>
                {cv.languages.map((l) => (
                  <div key={l.name} className={`sp-friend sp-${l.status}`}>
                    <span className="sp-friend-avatar">{l.name.slice(0, 2).toUpperCase()}</span>
                    <span>
                      <span className="sp-friend-name">{l.name}</span>
                      <span className="sp-friend-status">{l.level}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="sp-side-block">
                <div className="sp-side-title"><span>Contacto</span></div>
                <div className="sp-contact">
                  <a href={`mailto:${cv.email}`}>✉ {cv.email}</a>
                  <a href={`tel:${cv.phone.replace(/\D/g, '')}`}>☎ {cv.phone}</a>
                  <span>⌖ {cv.location}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  )
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const [copied, setCopied] = useState(false)
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cv.email)}`
  const whatsapp = `https://wa.me/${cv.whatsapp}`

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(cv.email)
    } catch {
      const el = document.createElement('textarea')
      el.value = cv.email
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      el.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="sp-modal-backdrop" onClick={onClose}>
      <div className="sp-modal" role="dialog" aria-modal="true" aria-labelledby="sp-modal-title" onClick={(e) => e.stopPropagation()}>
        <div className="sp-modal-head">
          <h2 id="sp-modal-title">Contactar a {cv.alias}</h2>
          <button className="sp-modal-close" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>
        <div className="sp-modal-body">
          <a className="sp-contact-opt" href={gmail} target="_blank" rel="noreferrer">
            <span className="sp-contact-ico">✉</span>
            <span><strong>Enviar email por Gmail</strong><small>{cv.email}</small></span>
          </a>
          <a className="sp-contact-opt" href={`mailto:${cv.email}`}>
            <span className="sp-contact-ico">@</span>
            <span><strong>Abrir mi app de correo</strong><small>Outlook, Mail, etc.</small></span>
          </a>
          <a className="sp-contact-opt" href={whatsapp} target="_blank" rel="noreferrer">
            <span className="sp-contact-ico sp-ico-green">☏</span>
            <span><strong>WhatsApp</strong><small>{cv.phone}</small></span>
          </a>
          <button className="sp-contact-opt" onClick={copyEmail}>
            <span className="sp-contact-ico">⧉</span>
            <span><strong>{copied ? '¡Email copiado!' : 'Copiar email'}</strong><small>{cv.email}</small></span>
          </button>
        </div>
      </div>
    </div>
  )
}
