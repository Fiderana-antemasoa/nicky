export default function Footer() {
  function scrollTo(id) {
    const el = document.getElementById(id)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 68, behavior:"smooth" })
  }

  return (
    <footer id="contact" style={S.footer}>
      <div style={S.topBar}>
        <div style={S.inner}>
          <div style={S.topGrid}>
            <div style={S.col}>
              <div style={S.logo}><span style={S.logoS}>S</span>PENTANA<span style={S.logoAcademy}>ACADEMY</span></div>
              <p style={S.desc}>Complexe sportif et artistique dédié à l'épanouissement des jeunes talents de Madagascar.</p>
              <div style={S.social}>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" style={S.socialBtn}>f</a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" style={S.socialBtn}>ig</a>
              </div>
            </div>
            <div style={S.col}>
              <h4 style={S.colTitle}>Navigation</h4>
              {[["accueil","Accueil"],["spentana","Spentana"],["evenements","Événements"],["galerie","Galerie"],["contact","Contact"]].map(([id,label])=>(
                <button key={id} onClick={() => scrollTo(id)} style={S.footLink}>{label}</button>
              ))}
            </div>
            <div style={S.col}>
              <h4 style={S.colTitle}>Activités</h4>
              {["⚽ Ecole de Foot","🏀 Ecole de Basket","🏊 Ecole de Natation","🎵 Cours de Musique","🎪 Taninketsa"].map((a,i)=>(
                <div key={i} style={S.footText}>{a}</div>
              ))}
            </div>
            <div style={S.col}>
              <h4 style={S.colTitle}>Contact</h4>
              <div style={S.footText}>📞 +261 38 06 003 53</div>
              <div style={S.footText}>📧 spentanaofficiel@gmail.com</div>
              <div style={S.footText}>📍 By-Pass Alasora</div>
              <div style={S.footText}>🕐 Lun – Sam · 08h – 18h</div>
           {/* <button onClick={() => scrollTo("contact")} style={S.ctaBtn}>Nous rejoindre →</button> */}
            </div>
          </div>
        </div>
      </div>
      <div style={S.bottomBar}>
        <div style={{...S.inner,...S.bottomInner}}>
          <span style={S.copy}>© 2026 Spentana Academy · Tous droits réservés</span>
          <span style={S.made}>By-Pass Alasora, Madagascar</span>
        </div>
      </div>
    </footer>
  )
}

const S = {
  footer: { background:"#060F2E" },
  topBar: { padding:"64px 20px 48px" },
  inner:  { maxWidth:"1100px", margin:"0 auto" },
  topGrid: { display:"grid", gridTemplateColumns:"1.8fr 1fr 1fr 1.4fr", gap:"40px" },
  col:    { display:"flex", flexDirection:"column" },
  logo:   { color:"#fff", fontSize:"16px", fontWeight:"900", fontFamily:"'Georgia',serif", letterSpacing:"2px", display:"flex", alignItems:"baseline", gap:"6px", marginBottom:"14px" },
  logoS:  { color:"#3B82F6", fontSize:"20px" },
  logoAcademy: { fontSize:"8px", letterSpacing:"4px", color:"rgba(255,255,255,0.35)", fontFamily:"'Arial',sans-serif", fontWeight:"400", alignSelf:"center" },
  desc:   { fontSize:"13px", color:"rgba(255,255,255,0.5)", lineHeight:1.75, marginBottom:"20px", fontFamily:"'Arial',sans-serif" },
  social: { display:"flex", gap:"10px" },
  socialBtn: { display:"flex", alignItems:"center", justifyContent:"center", width:"34px", height:"34px", borderRadius:"4px", background:"rgba(59,130,246,0.15)", border:"1px solid rgba(59,130,246,0.25)", color:"#93C5FD", fontSize:"13px", fontWeight:"700", textDecoration:"none", fontFamily:"'Arial',sans-serif" },
  colTitle: { fontSize:"10px", fontWeight:"700", letterSpacing:"2.5px", color:"#3B82F6", textTransform:"uppercase", fontFamily:"'Arial',sans-serif", marginBottom:"16px" },
  footLink: { background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.55)", fontSize:"13px", fontFamily:"'Arial',sans-serif", textAlign:"left", padding:"4px 0", marginBottom:"4px" },
  footText: { color:"rgba(255,255,255,0.5)", fontSize:"13px", fontFamily:"'Arial',sans-serif", padding:"4px 0", marginBottom:"4px" },
  ctaBtn: { marginTop:"16px", background:"#3B82F6", color:"#fff", border:"none", cursor:"pointer", padding:"10px 18px", borderRadius:"4px", fontSize:"12px", fontWeight:"700", fontFamily:"'Arial',sans-serif" },
  bottomBar: { borderTop:"1px solid rgba(255,255,255,0.07)", padding:"18px 20px" },
  bottomInner: { display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"8px" },
  copy: { fontSize:"12px", color:"rgba(255,255,255,0.3)", fontFamily:"'Arial',sans-serif" },
  made: { fontSize:"12px", color:"rgba(255,255,255,0.25)", fontFamily:"'Arial',sans-serif" },
}
