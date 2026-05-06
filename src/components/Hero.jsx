import { useState, useEffect } from "react"

const slides = [
  { image:"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1600&q=80", label:"Football", title:"Forge les Champions de Demain", sub:"Ecole de Foot · U6 à U16" },
  { image:"https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1600&q=80", label:"Basket", title:"Élève Ton Niveau, Rejoins l'Élite", sub:"Ecole de Basket · U12 à U18" },
  { image:"https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1600&q=80", label:"Natation", title:"Nage Vers l'Excellence", sub:"Tous niveaux · Dès 4 ans" },
  { image:"https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1600&q=80", label:"Musique", title:"Exprime Ton Talent Musical", sub:"Piano · Guitare · Chant · Dès 6 ans" },
]

export default function Hero() {
  const [cur, setCur]   = useState(0)
  const [fade, setFade] = useState(false)

  useEffect(() => {
    const t = setInterval(() => goTo((cur + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [cur])

  function goTo(i) {
    if (i === cur) return
    setFade(true)
    setTimeout(() => { setCur(i); setFade(false) }, 350)
  }

  function scrollToContact() {
    const el = document.getElementById("contact")
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 68, behavior:"smooth" })
  }

  const s = slides[cur]

  return (
    <div style={S.wrap}>
      <div style={{ ...S.bg, backgroundImage:`url(${s.image})`, opacity: fade ? 0 : 1, transition:"opacity 0.35s ease" }} />
      <div style={S.overlay} />
      <div style={S.stripe} />

      <div style={S.content}>
        <span style={S.badge}>{s.label}</span>
        <h1 style={{ ...S.title, opacity: fade ? 0 : 1, transform: fade ? "translateY(12px)" : "translateY(0)", transition:"all 0.35s ease" }}>
          {s.title}
        </h1>
        <p style={{ ...S.sub, opacity: fade ? 0 : 1, transition:"opacity 0.35s ease 0.05s" }}>{s.sub}</p>
        <div style={S.btnRow}>
           <button onClick={scrollToContact} style={S.btnPrimary}>Nous Rejoindre</button> 
          <button onClick={() => { const el=document.getElementById("spentana"); if(el) window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-68,behavior:"smooth"}) }} style={S.btnSecondary}>Découvrir →</button>
        </div>
      </div>

      <div style={S.dots}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{ ...S.dot, background: i===cur ? "#fff" : "rgba(255,255,255,0.3)", width: i===cur ? "28px" : "8px" }} />
        ))}
      </div>

      <button style={{ ...S.arrow, left:"20px" }} onClick={() => goTo((cur-1+slides.length)%slides.length)}>‹</button>
      <button style={{ ...S.arrow, right:"20px" }} onClick={() => goTo((cur+1)%slides.length)}>›</button>

      <div style={S.statsBar}>
        {[{n:"4+",l:"Activités"},{n:"500+",l:"Membres"},{n:"10+",l:"Années"},{n:"Alasora",l:"By-Pass"}].map((s,i) => (
          <div key={i} style={S.stat}>
            <span style={S.statN}>{s.n}</span>
            <span style={S.statL}>{s.l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const S = {
  wrap: { position:"relative", height:"100vh", minHeight:"600px", overflow:"hidden", display:"flex", alignItems:"center" },
  bg: { position:"absolute", inset:0, backgroundSize:"cover", backgroundPosition:"center" },
  overlay: { position:"absolute", inset:0, background:"linear-gradient(90deg,rgba(10,30,80,0.92) 0%,rgba(10,30,80,0.6) 55%,rgba(10,30,80,0.15) 100%)" },
  stripe: { position:"absolute", left:0, top:0, bottom:0, width:"5px", background:"#3B82F6", zIndex:2 },
  content: { position:"relative", zIndex:2, maxWidth:"640px", padding:"0 60px" },
  badge: { display:"inline-block", background:"#3B82F6", color:"#fff", fontSize:"11px", fontFamily:"'Arial',sans-serif", fontWeight:"700", letterSpacing:"3px", textTransform:"uppercase", padding:"6px 14px", borderRadius:"2px", marginBottom:"20px" },
  title: { fontSize:"clamp(2rem,5vw,3.6rem)", fontWeight:"700", color:"#fff", lineHeight:1.1, marginBottom:"14px", fontFamily:"'Georgia',serif" },
  sub: { fontSize:"1rem", color:"rgba(255,255,255,0.72)", marginBottom:"32px", fontFamily:"'Arial',sans-serif", letterSpacing:"0.4px" },
  btnRow: { display:"flex", gap:"14px", flexWrap:"wrap" },
  btnPrimary: { background:"#3B82F6", color:"#fff", border:"none", cursor:"pointer", padding:"13px 28px", borderRadius:"4px", fontWeight:"700", fontSize:"14px", fontFamily:"'Arial',sans-serif" },
  btnSecondary: { background:"transparent", color:"#fff", border:"1.5px solid rgba(255,255,255,0.45)", cursor:"pointer", padding:"13px 28px", borderRadius:"4px", fontWeight:"600", fontSize:"14px", fontFamily:"'Arial',sans-serif" },
  dots: { position:"absolute", bottom:"88px", left:"60px", display:"flex", gap:"8px", alignItems:"center", zIndex:2 },
  dot: { height:"8px", borderRadius:"4px", border:"none", cursor:"pointer", padding:0, transition:"all 0.3s ease" },
  arrow: { position:"absolute", top:"50%", transform:"translateY(-50%)", background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.2)", color:"#fff", width:"46px", height:"46px", borderRadius:"50%", fontSize:"26px", cursor:"pointer", zIndex:2, display:"flex", alignItems:"center", justifyContent:"center" },
  statsBar: { position:"absolute", bottom:0, left:0, right:0, background:"rgba(10,30,80,0.93)", borderTop:"1px solid rgba(59,130,246,0.25)", display:"flex", justifyContent:"center", zIndex:2 },
  stat: { display:"flex", flexDirection:"column", alignItems:"center", padding:"16px 44px", borderRight:"1px solid rgba(255,255,255,0.08)" },
  statN: { fontSize:"1.4rem", fontWeight:"700", color:"#3B82F6", fontFamily:"'Georgia',serif" },
  statL: { fontSize:"10px", color:"rgba(255,255,255,0.55)", fontFamily:"'Arial',sans-serif", letterSpacing:"1.5px", textTransform:"uppercase", marginTop:"2px" },
}
