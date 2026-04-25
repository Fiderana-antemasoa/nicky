const events = [
  { date:"15 Mai 2026", title:"Tournoi Inter-Académies de Foot", lieu:"Terrain Spentana, Alasora", categorie:"Football", color:"#1D4ED8" },
  { date:"22 Mai 2026", title:"Gala de Fin d'Année Musique", lieu:"Salle Taninketsa, Spentana", categorie:"Musique", color:"#0891B2" },
  { date:"07 Juin 2026", title:"Compétition de Natation U12", lieu:"Piscine Spentana, Alasora", categorie:"Natation", color:"#0D9488" },
  { date:"21 Juin 2026", title:"Championnat de Basket U16", lieu:"Terrain Spentana, Alasora", categorie:"Basket", color:"#7C3AED" },
  { date:"05 Juil 2026", title:"Journée Portes Ouvertes", lieu:"Complexe Spentana, Alasora", categorie:"Général", color:"#DC2626" },
  { date:"19 Juil 2026", title:"Stage Intensif Vacances", lieu:"Complexe Spentana, Alasora", categorie:"Multi-sports", color:"#D97706" },
]

export default function SectionEvenements() {
  return (
    <div style={S.wrap}>
      <div style={S.inner}>
        <div style={S.head}>
          <span style={S.eyebrow}>AGENDA</span>
          <h2 style={S.title}>Événements à Venir</h2>
          <div style={S.line} />
          <p style={S.sub}>Retrouvez tous les événements sportifs, culturels et portes ouvertes du complexe Spentana Academy.</p>
        </div>

        <div style={S.grid}>
          {events.map((e, i) => (
            <div key={i} style={S.card}>
              <div style={S.cardLeft}>
                <div style={{ ...S.dateBadge, background: e.color + "18", borderColor: e.color + "40" }}>
                  <span style={{ ...S.dateDay, color: e.color }}>{e.date.split(" ")[0]}</span>
                  <span style={{ ...S.dateMois, color: e.color }}>{e.date.split(" ")[1]}</span>
                  <span style={{ ...S.dateYear, color: e.color + "99" }}>{e.date.split(" ")[2]}</span>
                </div>
              </div>
              <div style={S.cardRight}>
                <span style={{ ...S.categorie, background: e.color + "15", color: e.color }}>{e.categorie}</span>
                <h3 style={S.cardTitle}>{e.title}</h3>
                <div style={S.lieu}><span>📍</span><span>{e.lieu}</span></div>
              </div>
              <div style={{ ...S.cardAccent, background: e.color }} />
            </div>
          ))}
        </div>

        {/* CTA inscription événement */}
        <div style={S.cta}>
          <p style={S.ctaText}>Vous souhaitez organiser un événement dans nos locaux ?</p>
          <button onClick={() => { const el = document.getElementById("contact"); if(el) window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 68, behavior:"smooth"}) }} style={S.ctaBtn}>
            Contactez-nous
          </button>
        </div>
      </div>
    </div>
  )
}

const S = {
  wrap:  { background:"#fff", padding:"80px 20px" },
  inner: { maxWidth:"1100px", margin:"0 auto" },
  head:  { textAlign:"center", marginBottom:"52px" },
  eyebrow: { fontSize:"11px", fontWeight:"700", letterSpacing:"3px", color:"#3B82F6", display:"block", marginBottom:"12px", fontFamily:"'Arial',sans-serif" },
  title: { fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif", marginBottom:"14px" },
  line:  { width:"44px", height:"3px", background:"#3B82F6", margin:"0 auto 20px", borderRadius:"2px" },
  sub:   { fontSize:"15px", color:"#64748B", maxWidth:"520px", margin:"0 auto", lineHeight:1.75 },
  grid:  { display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))", gap:"16px", marginBottom:"48px" },
  card:  { position:"relative", display:"flex", gap:"20px", background:"#F8FAFF", borderRadius:"8px", padding:"24px", border:"1px solid #E8EEF8", overflow:"hidden" },
  cardLeft: { flexShrink:0 },
  dateBadge: { display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", width:"64px", height:"72px", borderRadius:"6px", border:"1.5px solid", padding:"8px 4px" },
  dateDay:  { fontSize:"1.5rem", fontWeight:"700", fontFamily:"'Georgia',serif", lineHeight:1 },
  dateMois: { fontSize:"11px", fontWeight:"700", fontFamily:"'Arial',sans-serif", letterSpacing:"1px", textTransform:"uppercase" },
  dateYear: { fontSize:"10px", fontFamily:"'Arial',sans-serif" },
  cardRight:  { flex:1 },
  categorie:  { fontSize:"10px", fontWeight:"700", letterSpacing:"1.5px", textTransform:"uppercase", padding:"3px 10px", borderRadius:"3px", fontFamily:"'Arial',sans-serif", display:"inline-block", marginBottom:"8px" },
  cardTitle:  { fontSize:"15px", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif", marginBottom:"10px", lineHeight:1.3 },
  lieu:       { display:"flex", alignItems:"center", gap:"6px", fontSize:"12px", color:"#94A3B8", fontFamily:"'Arial',sans-serif" },
  cardAccent: { position:"absolute", left:0, top:0, bottom:0, width:"3px" },
  cta:    { textAlign:"center", background:"#F1F5FF", borderRadius:"8px", padding:"32px", border:"1px solid #DBEAFE" },
  ctaText: { fontSize:"15px", color:"#475569", marginBottom:"20px", fontFamily:"'Arial',sans-serif" },
  ctaBtn:  { background:"#1D4ED8", color:"#fff", border:"none", cursor:"pointer", padding:"12px 28px", borderRadius:"4px", fontSize:"14px", fontWeight:"700", fontFamily:"'Arial',sans-serif" },
}
