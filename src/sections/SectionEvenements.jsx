// SectionEvenements.jsx
const events = [
  { date:"15 Mai 2026", title:"Tournoi Inter-Académies", lieu:"Terrain Spentana, Alasora", categorie:"Football" },
  { date:"22 Mai 2026", title:"Gala de Fin d'Année", lieu:"Salle Taninketsa, Spentana", categorie:"Musique" },
  { date:"07 Juin 2026", title:"Compétition de Natation U12", lieu:"Piscine Spentana, Alasora", categorie:"Natation" },
  { date:"21 Juin 2026", title:"Championnat de Basket U16", lieu:"Terrain Spentana, Alasora", categorie:"Basket" },
  { date:"05 Juil 2026", title:"Journée Portes Ouvertes", lieu:"Complexe Spentana, Alasora", categorie:"Général" },
  { date:"19 Juil 2026", title:"Stage Intensif Vacances", lieu:"Complexe Spentana, Alasora", categorie:"Multi-sports" },
]

export default function SectionEvenements() {
  return (
    <div className="events-section">
      <div className="events-inner">
        {/* HEADER */}
        <div className="events-header">
          <span className="events-eyebrow">PROCHAINEMENT</span>
          <h2 className="events-title">
            Événements <em>à Venir</em>
          </h2>
          <div className="events-line" />
          <p className="events-sub">
            Ne manquez aucun de nos événements sportifs, culturels et portes ouvertes
          </p>
        </div>

        {/* GRILLE DES CARTES */}
        <div className="events-grid">
          {events.map((e, i) => (
            <div key={i} className="event-card">
              <div className="event-card-accent" />
              
              <div className="event-date-wrapper">
                <div className="event-date-badge">
                  <span className="event-date-day">{e.date.split(" ")[0]}</span>
                  <span className="event-date-mois">{e.date.split(" ")[1]}</span>
                  <span className="event-date-year">{e.date.split(" ")[2]}</span>
                </div>
              </div>

              <div className="event-card-content">
                <span className="event-categorie">{e.categorie}</span>
                <h3 className="event-card-title">{e.title}</h3>
                <div className="event-lieu">
                  <span>📍</span>
                  <span>{e.lieu}</span>
                </div>
              </div>

              <button className="event-card-btn">
                Détails
                <span>→</span>
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="events-cta">
          <div className="events-cta-left">
            <span className="events-cta-icon">🎯</span>
            <div>
              <p className="events-cta-text">Vous souhaitez organiser un événement dans nos locaux ?</p>
              <p className="events-cta-subtext">Nos espaces sont disponibles à la location</p>
            </div>
          </div>
          <button 
            className="events-cta-btn"
            onClick={() => { 
              const el = document.getElementById("contact"); 
              if(el) window.scrollTo({
                top: el.getBoundingClientRect().top + window.scrollY - 68, 
                behavior: "smooth"
              }) 
            }}
          >
            Contactez-nous
          </button>
        </div>
      </div>
    </div>
  )
}