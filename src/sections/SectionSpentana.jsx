const activities = [
  { icon:"⚽", title:"Ecole de Foot", desc:"Garçons et filles de 4 à 18 ans. Catégories U6 à U16.", price:"50.000 Ar/mois" },
  { icon:"🏀", title:"Ecole de Basket", desc:"Garçons et filles de 10 à 18 ans. Catégories U12 à U18.", price:"50.000 Ar/mois" },
  { icon:"🏊", title:"Ecole de Natation", desc:"Tous niveaux, dès 4 ans. Mercredi et Samedi à 13h.", price:"50.000 Ar/mois" },
  { icon:"🎵", title:"Cours de Musique", desc:"Piano, Guitare, Chant. Dès 6 ans. Samedi à 08h30.", price:"50.000 Ar/mois" },
]

const taninketsa = [
  { icon:"🎪", title:"Salle Événementielle", desc:"Espace modulable pour tous vos événements privés et professionnels." },
  { icon:"🎯", title:"Pétanque", desc:"Terrains de pétanque disponibles pour les loisirs et compétitions amicales." },
  { icon:"💃", title:"Zumba", desc:"Cours de Zumba animés pour adultes, tous les niveaux bienvenus." },
  { icon:"🏟️", title:"Terrain Multi-Sports", desc:"Espace polyvalent pour différentes disciplines sportives en plein air." },
]

export default function SectionSpentana() {
  return (
    <div>
      {/* Spentana Academy */}
      <div style={S.block}>
        <div style={S.inner}>
          <div style={S.head}>
            <span style={S.eyebrow}>COMPLEXE SPORTIF</span>
            <h2 style={S.title}>Spentana Academy</h2>
            <div style={S.line} />
            <p style={S.sub}>Un cadre professionnel dédié au développement sportif et artistique des jeunes talents. Encadrement qualifié, infrastructures modernes.</p>
          </div>
          <div style={S.grid}>
            {activities.map((a, i) => (
              <div key={i} style={S.card}>
                <div style={S.cardTop}>
                  <span style={S.icon}>{a.icon}</span>
                  <span style={S.price}>{a.price}</span>
                </div>
                <h3 style={S.cardTitle}>{a.title}</h3>
                <p style={S.cardDesc}>{a.desc}</p>
                <div style={S.sep} />
                <span style={S.dossierLabel}>DOSSIER</span>
                <span style={S.dossierText}>4 photos · Copie naissance · Certificat résidence</span>
              </div>
            ))}
          </div>
          <div style={S.infoBox}>
            <div style={S.infoAccent} />
            <div style={S.infoContent}>
              <span style={S.infoLabel}>Droits d'inscription</span>
              <span style={S.infoAmount}>30.000 Ar</span>
              <span style={S.infoNote}>Pour toutes les disciplines · Paiement unique à l'inscription</span>
            </div>
          </div>
        </div>
      </div>

      {/* Taninketsa Academy */}
      <div style={S.blockDark}>
        <div style={S.inner}>
          <div style={S.head}>
            <span style={{ ...S.eyebrow, color:"#93C5FD" }}>ESPACE LOISIRS & ÉVÉNEMENTS</span>
            <h2 style={{ ...S.title, color:"#fff" }}>Taninketsa Academy</h2>
            <div style={S.line} />
            <p style={{ ...S.sub, color:"rgba(255,255,255,0.62)" }}>Un espace de détente et de convivialité, ouvert à tous pour des activités de loisirs et l'organisation d'événements.</p>
          </div>
          <div style={S.grid}>
            {taninketsa.map((a, i) => (
              <div key={i} style={S.cardDark}>
                <span style={S.iconDark}>{a.icon}</span>
                <h3 style={S.cardTitleDark}>{a.title}</h3>
                <p style={S.cardDescDark}>{a.desc}</p>
              </div>
            ))}
          </div>
          <div style={S.locGrid}>
            {[["📍","By-Pass Alasora, en face du Domaine"],["🚌","Arrêt Bus : Domaine Alasora"],["🅿️","Parking sécurisé disponible"],["📞","+261 38 06 003 53"]].map(([ic,txt],i)=>(
              <div key={i} style={S.locItem}><span>{ic}</span><span>{txt}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const S = {
  block:     { background:"#F8FAFF", padding:"80px 20px" },
  blockDark: { background:"#0A1E50", padding:"80px 20px" },
  inner:     { maxWidth:"1100px", margin:"0 auto" },
  head:      { textAlign:"center", marginBottom:"52px" },
  eyebrow:   { fontSize:"11px", fontWeight:"700", letterSpacing:"3px", color:"#3B82F6", display:"block", marginBottom:"12px", fontFamily:"'Arial',sans-serif" },
  title:     { fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:"700", color:"#0A1E50", fontFamily:"'Georgia',serif", marginBottom:"14px" },
  line:      { width:"44px", height:"3px", background:"#3B82F6", margin:"0 auto 20px", borderRadius:"2px" },
  sub:       { fontSize:"15px", color:"#64748B", maxWidth:"560px", margin:"0 auto", lineHeight:1.75 },
  grid:      { display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))", gap:"20px", marginBottom:"32px" },
  card:      { background:"#fff", borderRadius:"8px", padding:"28px 24px", boxShadow:"0 2px 16px rgba(10,30,80,0.07)", border:"1px solid #E8EEF8" },
  cardTop:   { display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"14px" },
  icon:      { fontSize:"1.8rem" },
  price:     { fontSize:"11px", fontWeight:"700", color:"#3B82F6", background:"#EFF6FF", padding:"4px 10px", borderRadius:"4px", fontFamily:"'Arial',sans-serif" },
  cardTitle: { fontSize:"1rem", fontWeight:"700", color:"#0A1E50", marginBottom:"8px", fontFamily:"'Georgia',serif" },
  cardDesc:  { fontSize:"13px", color:"#64748B", lineHeight:1.6, marginBottom:"16px" },
  sep:       { height:"1px", background:"#E8EEF8", marginBottom:"14px" },
  dossierLabel: { fontSize:"10px", fontWeight:"700", color:"#3B82F6", letterSpacing:"1.5px", display:"block", marginBottom:"4px", fontFamily:"'Arial',sans-serif" },
  dossierText:  { fontSize:"12px", color:"#94A3B8", fontFamily:"'Arial',sans-serif" },
  infoBox:     { display:"flex", background:"#fff", borderRadius:"8px", border:"1px solid #E8EEF8", overflow:"hidden", boxShadow:"0 2px 12px rgba(10,30,80,0.06)" },
  infoAccent:  { width:"5px", background:"#3B82F6", flexShrink:0 },
  infoContent: { padding:"22px 28px", display:"flex", alignItems:"center", gap:"24px", flexWrap:"wrap" },
  infoLabel:   { fontSize:"11px", fontWeight:"700", color:"#94A3B8", letterSpacing:"2px", textTransform:"uppercase", fontFamily:"'Arial',sans-serif" },
  infoAmount:  { fontSize:"1.7rem", fontWeight:"700", color:"#1D4ED8", fontFamily:"'Georgia',serif" },
  infoNote:    { fontSize:"13px", color:"#94A3B8", fontFamily:"'Arial',sans-serif" },
  cardDark:      { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(59,130,246,0.15)", borderRadius:"8px", padding:"28px 24px" },
  iconDark:      { fontSize:"1.8rem", display:"block", marginBottom:"14px" },
  cardTitleDark: { fontSize:"1rem", fontWeight:"700", color:"#fff", marginBottom:"8px", fontFamily:"'Georgia',serif" },
  cardDescDark:  { fontSize:"13px", color:"rgba(255,255,255,0.55)", lineHeight:1.6 },
  locGrid:   { display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:"14px", background:"rgba(255,255,255,0.04)", borderRadius:"8px", padding:"22px", border:"1px solid rgba(59,130,246,0.12)" },
  locItem:   { display:"flex", alignItems:"center", gap:"12px", color:"rgba(255,255,255,0.7)", fontSize:"14px", fontFamily:"'Arial',sans-serif" },
}
