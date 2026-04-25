const photos = [
  { src:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&q=80", label:"Football", span:2 },
  { src:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80", label:"Basket", span:1 },
  { src:"https://images.unsplash.com/photo-1530549387789-4c1017266635?w=800&q=80", label:"Natation", span:1 },
  { src:"https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=80", label:"Musique", span:1 },
  { src:"https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80", label:"Entraînement", span:2 },
  { src:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80", label:"Événements", span:1 },
]

export default function SectionGalerie() {
  return (
    <div style={S.wrap}>
      <div style={S.inner}>
        <div style={S.head}>
          <span style={S.eyebrow}>GALERIE</span>
          <h2 style={{ ...S.title, color:"#fff" }}>Notre Complexe en Images</h2>
          <div style={S.line} />
          <p style={{ ...S.sub, color:"rgba(255,255,255,0.6)" }}>Découvrez l'ambiance et les installations du complexe sportif Spentana Academy à Alasora.</p>
        </div>

        <div style={S.grid}>
          {photos.map((p, i) => (
            <div key={i} style={{ ...S.photoWrap, gridColumn:`span ${p.span}` }}>
              <img src={p.src} alt={p.label} style={S.photo} loading="lazy" />
              <div style={S.photoOverlay}>
                <span style={S.photoLabel}>{p.label}</span>
              </div>
            </div>
          ))}
        </div>

        <p style={S.note}>
          📸 Suivez-nous sur Facebook pour voir toutes nos photos et vidéos
        </p>
      </div>
    </div>
  )
}

const S = {
  wrap:  { background:"#0D1B3E", padding:"80px 20px" },
  inner: { maxWidth:"1100px", margin:"0 auto" },
  head:  { textAlign:"center", marginBottom:"52px" },
  eyebrow: { fontSize:"11px", fontWeight:"700", letterSpacing:"3px", color:"#3B82F6", display:"block", marginBottom:"12px", fontFamily:"'Arial',sans-serif" },
  title: { fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:"700", fontFamily:"'Georgia',serif", marginBottom:"14px" },
  line:  { width:"44px", height:"3px", background:"#3B82F6", margin:"0 auto 20px", borderRadius:"2px" },
  sub:   { fontSize:"15px", maxWidth:"520px", margin:"0 auto", lineHeight:1.75 },
  grid:  { display:"grid", gridTemplateColumns:"repeat(3,1fr)", gridAutoRows:"240px", gap:"12px", marginBottom:"32px" },
  photoWrap: { position:"relative", overflow:"hidden", borderRadius:"6px", cursor:"pointer" },
  photo: { width:"100%", height:"100%", objectFit:"cover", display:"block", transition:"transform 0.4s ease" },
  photoOverlay: { position:"absolute", inset:0, background:"linear-gradient(to top,rgba(10,30,80,0.85) 0%,transparent 60%)", display:"flex", alignItems:"flex-end", padding:"16px", opacity:0.9 },
  photoLabel: { color:"#fff", fontSize:"13px", fontWeight:"700", fontFamily:"'Arial',sans-serif", letterSpacing:"1px", textTransform:"uppercase" },
  note: { textAlign:"center", color:"rgba(255,255,255,0.45)", fontSize:"13px", fontFamily:"'Arial',sans-serif" },
}
