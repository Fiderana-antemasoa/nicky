import { useState, useEffect } from "react"

const links = [
  { id: "accueil", label: "Accueil" },
  { id: "spentana", label: "Spentana" },
  { id: "evenements", label: "Événements" },
  { id: "galerie", label: "Loisirs" },
  { id: "contact", label: "Contact" },
  { id: "localisation", label: "Localisation" },
]

export default function Navbar() {
  const [active, setActive] = useState("accueil")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const sections = links.map(l => document.getElementById(l.id))
      const current = sections.findLast(
        s => s && s.getBoundingClientRect().top <= 100
      )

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
    <nav
      style={{
        ...S.nav,
        boxShadow: scrolled
          ? "0 2px 24px rgba(10,30,80,0.18)"
          : "none",
      }}
    >
      <div style={S.inner}>
        
        {/* ✅ LOGO IMAGE */}
        <button onClick={() => scrollTo("accueil")} style={S.logo}>
          <img
            src="/images/logo.png"
            alt="Spentana Academy"
            style={S.logoImg}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          />
        </button>

        {/* NAV LINKS */}
        <div style={S.links}>
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => scrollTo(l.id)}
              style={{
                ...S.link,
                ...(active === l.id ? S.linkActive : {}),
              }}
            >
              {l.label}
              {active === l.id && <span style={S.dot} />}
            </button>
          ))}
        </div>

        {/* BURGER MENU */}
        <button
          style={S.burger}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
        >
          <span
            style={{
              ...S.bl,
              transform: menuOpen
                ? "rotate(45deg) translate(5px,5px)"
                : "none",
            }}
          />
          <span style={{ ...S.bl, opacity: menuOpen ? 0 : 1 }} />
          <span
            style={{
              ...S.bl,
              transform: menuOpen
                ? "rotate(-45deg) translate(5px,-5px)"
                : "none",
            }}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div style={{ ...S.mobile, maxHeight: menuOpen ? "400px" : "0" }}>
        {links.map((l) => (
          <button
            key={l.id}
            onClick={() => scrollTo(l.id)}
            style={S.mLink}
          >
            {l.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

const S = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background:
      "linear-gradient(to bottom, rgba(10,25,70,0.98), rgba(10,25,70,0.85))",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    borderBottom: "1px solid rgba(255,255,255,0.25)",
    transition: "box-shadow 0.3s",
  },

  inner: {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 24px",
    height: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    background: "none",
    border: "none",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
  },

  logoImg: {
    height: "58px",
    width: "auto",
    objectFit: "contain",
    transition: "transform 0.3s ease",
  },

  links: {
    display: "flex",
    gap: "2px",
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },

  link: {
    position: "relative",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "rgba(255,255,255,0.65)",
    fontSize: "13px",
    fontWeight: "500",
    fontFamily: "'Arial', sans-serif",
    padding: "8px 14px",
    borderRadius: "4px",
  },

  linkActive: {
    color: "#fff",
    background: "rgba(59,130,246,0.14)",
  },

  dot: {
    position: "absolute",
    bottom: "4px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "4px",
    height: "4px",
    background: "#3B82F6",
    borderRadius: "50%",
  },

  burger: {
    display: "none",
    flexDirection: "column",
    gap: "5px",
    background: "none",
    border: "none",
    cursor: "pointer",
  },

  bl: {
    width: "22px",
    height: "2px",
    background: "#fff",
  },

  mobile: {
    overflow: "hidden",
    transition: "max-height 0.35s ease",
    display: "flex",
    flexDirection: "column",
  },

  mLink: {
    background: "none",
    border: "none",
    color: "#fff",
    padding: "14px 24px",
    textAlign: "left",
    cursor: "pointer",
  },
}