import { useState, useEffect } from "react"

const links = [
  { id: "accueil",    label: "Accueil" },
  { id: "spentana",   label: "Spentana" },
  { id: "evenements", label: "Événements" },
  { id: "galerie",    label: "Galerie" },
  { id: "contact",    label: "Contact" },
]

export default function Navbar() {
  const [active, setActive]     = useState("accueil")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = links.map(l => document.getElementById(l.id))
      const current = sections.findLast(s => s && s.getBoundingClientRect().top <= 100)
      if (current) setActive(current.id)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function scrollTo(id) {
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 68
    window.scrollTo({ top, behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <nav style={{ ...S.nav, boxShadow: scrolled ? "0 2px 24px rgba(10,30,80,0.18)" : "none" }}>
      <div style={S.inner}>
        <button onClick={() => scrollTo("accueil")} style={S.logo}>
          <span style={S.logoS}>S</span>PENTANA
          <span style={S.logoAcademy}>ACADEMY</span>
        </button>

        <div style={S.links}>
          {links.map(l => (
            <button key={l.id} onClick={() => scrollTo(l.id)}
              style={{ ...S.link, ...(active === l.id ? S.linkActive : {}) }}>
              {l.label}
              {active === l.id && <span style={S.dot} />}
            </button>
          ))}
        </div>

        <button onClick={() => scrollTo("contact")} style={S.cta}>
          Nous rejoindre
        </button>

        <button style={S.burger} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span style={{ ...S.bl, transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ ...S.bl, opacity: menuOpen ? 0 : 1 }} />
          <span style={{ ...S.bl, transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </div>

      <div style={{ ...S.mobile, maxHeight: menuOpen ? "400px" : "0" }}>
        {links.map(l => (
          <button key={l.id} onClick={() => scrollTo(l.id)} style={S.mLink}>{l.label}</button>
        ))}
        <button onClick={() => scrollTo("contact")} style={S.mCta}>Nous rejoindre</button>
      </div>
    </nav>
  )
}

const S = {
  nav: { position:"fixed", top:0, left:0, right:0, zIndex:1000, background:"rgba(10,30,80,0.97)", backdropFilter:"blur(14px)", borderBottom:"1px solid rgba(59,130,246,0.2)", transition:"box-shadow 0.3s" },
  inner: { maxWidth:"1100px", margin:"0 auto", padding:"0 24px", height:"68px", display:"flex", alignItems:"center", justifyContent:"space-between", gap:"16px" },
  logo: { background:"none", border:"none", cursor:"pointer", color:"#fff", fontSize:"17px", fontWeight:"900", fontFamily:"'Georgia', serif", letterSpacing:"2px", display:"flex", alignItems:"baseline", gap:"6px", padding:0 },
  logoS: { color:"#3B82F6", fontSize:"22px" },
  logoAcademy: { fontSize:"9px", letterSpacing:"4px", color:"rgba(255,255,255,0.45)", fontFamily:"'Arial', sans-serif", fontWeight:"400", alignSelf:"center" },
  links: { display:"flex", gap:"2px", alignItems:"center", flex:1, justifyContent:"center" },
  link: { position:"relative", background:"none", border:"none", cursor:"pointer", color:"rgba(255,255,255,0.65)", fontSize:"13px", fontWeight:"500", fontFamily:"'Arial', sans-serif", letterSpacing:"0.4px", padding:"8px 14px", borderRadius:"4px", transition:"color 0.2s, background 0.2s" },
  linkActive: { color:"#fff", background:"rgba(59,130,246,0.14)" },
  dot: { position:"absolute", bottom:"4px", left:"50%", transform:"translateX(-50%)", width:"4px", height:"4px", background:"#3B82F6", borderRadius:"50%", display:"block" },
  cta: { background:"#3B82F6", color:"#fff", border:"none", cursor:"pointer", fontSize:"13px", fontWeight:"700", fontFamily:"'Arial', sans-serif", padding:"9px 20px", borderRadius:"4px", whiteSpace:"nowrap" },
  burger: { display:"none", flexDirection:"column", justifyContent:"center", background:"none", border:"none", cursor:"pointer", padding:"8px", gap:"5px" },
  bl: { display:"block", width:"22px", height:"2px", background:"#fff", borderRadius:"2px", transition:"transform 0.25s, opacity 0.25s" },
  mobile: { overflow:"hidden", transition:"max-height 0.35s ease", display:"flex", flexDirection:"column", borderTop:"1px solid rgba(255,255,255,0.07)" },
  mLink: { background:"none", border:"none", borderBottom:"1px solid rgba(255,255,255,0.06)", color:"rgba(255,255,255,0.8)", fontSize:"15px", fontFamily:"'Arial', sans-serif", padding:"14px 24px", textAlign:"left", cursor:"pointer" },
  mCta: { background:"#3B82F6", color:"#fff", border:"none", cursor:"pointer", fontSize:"15px", fontWeight:"700", fontFamily:"'Arial', sans-serif", padding:"16px 24px", textAlign:"center", margin:"12px 16px 16px", borderRadius:"4px" },
}
