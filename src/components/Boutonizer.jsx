import { useState } from "react"

export default function Boutonizer() {
  const [open, setOpen] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [showInscription, setShowInscription] = useState(false)
  const [formData, setFormData] = useState({ nom: "", email: "", sport: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setShowInscription(false)
      setFormData({ nom: "", email: "", sport: "" })
    }, 2500)
  }

  const buttons = [
    {
      id: "mail",
      label: "Nous écrire",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      ),
      action: () => { window.location.href = "mailto:contact@spentana-academy.com" },
      delay: "0.08s",
    },
    {
      id: "inscription",
      label: "S'inscrire",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <line x1="19" y1="8" x2="19" y2="14"/>
          <line x1="22" y1="11" x2="16" y2="11"/>
        </svg>
      ),
      action: () => { setShowInscription(true); setOpen(false) },
      delay: "0.16s",
    },
    {
      id: "help",
      label: "Aide",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
          <line x1="12" y1="17" x2="12.01" y2="17"/>
        </svg>
      ),
      action: () => { setShowHelp(true); setOpen(false) },
      delay: "0.24s",
    },
  ]

  return (
    <>
      {/* ── SPEED DIAL ── */}
      <div className="btz-wrapper">
        {/* Boutons du dial */}
        {buttons.map((btn) => (
          <div
            key={btn.id}
            className={`btz-item ${open ? "btz-item--visible" : ""}`}
            style={{ transitionDelay: open ? btn.delay : "0s" }}
          >
            <span className="btz-item-label">{btn.label}</span>
            <button className="btz-btn" onClick={btn.action} aria-label={btn.label}>
              {btn.icon}
            </button>
          </div>
        ))}

        {/* Bouton principal */}
        <button
          className={`btz-main ${open ? "btz-main--open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu rapide"
        >
          <span className="btz-main-icon">
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>
              </svg>
            )}
          </span>
          {!open && <span className="btz-main-ring" />}
        </button>
      </div>

      {/* ── BACKDROP commun ── */}
      {(showHelp || showInscription) && (
        <div
          className="btz-backdrop"
          onClick={() => { setShowHelp(false); setShowInscription(false) }}
        />
      )}

      {/* ── POPUP AIDE ── */}
      {showHelp && (
        <div className="btz-popup">
          <button className="btz-popup-close" onClick={() => setShowHelp(false)}>✕</button>
          <div className="btz-popup-icon">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
          </div>
          <h3 className="btz-popup-title">Besoin d'aide ?</h3>
          <p className="btz-popup-text">
            Notre équipe est disponible du <strong>lundi au samedi</strong>, de 8h à 18h.
          </p>
          <div className="btz-help-links">
            <a href="tel:+261000000000" className="btz-help-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Appeler
            </a>
            <a href="mailto:contact@spentana-academy.com" className="btz-help-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
              Envoyer un mail
            </a>
          </div>
        </div>
      )}

      {/* ── POPUP INSCRIPTION ── */}
      {showInscription && (
        <div className="btz-popup btz-popup--form">
          <button className="btz-popup-close" onClick={() => setShowInscription(false)}>✕</button>
          {!sent ? (
            <>
              <div className="btz-popup-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <line x1="19" y1="8" x2="19" y2="14"/>
                  <line x1="22" y1="11" x2="16" y2="11"/>
                </svg>
              </div>
              <h3 className="btz-popup-title">Rejoindre l'académie</h3>
              <p className="btz-popup-text">Remplis ce formulaire et on te recontacte rapidement.</p>
              <form className="btz-form" onSubmit={handleSubmit}>
                <div className="btz-field">
                  <label>Nom complet</label>
                  <input
                    type="text"
                    placeholder="Ex : Jean Dupont"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    required
                  />
                </div>
                <div className="btz-field">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="ton@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="btz-field">
                  <label>Sport</label>
                  <select
                    value={formData.sport}
                    onChange={(e) => setFormData({ ...formData, sport: e.target.value })}
                    required
                  >
                    <option value="">Choisir un sport</option>
                    <option value="foot7">Football à 7</option>
                    <option value="foot9">Football à 9</option>
                    <option value="basket">Basketball</option>
                    <option value="natation">Natation</option>
                    <option value="petanque">Pétanque</option>
                  </select>
                </div>
                <button type="submit" className="btz-submit">Envoyer ma demande</button>
              </form>
            </>
          ) : (
            <div className="btz-success">
              <div className="btz-success-icon">✓</div>
              <h3>Demande envoyée !</h3>
              <p>On revient vers toi très bientôt.</p>
            </div>
          )}
        </div>
      )}
    </>
  )
}