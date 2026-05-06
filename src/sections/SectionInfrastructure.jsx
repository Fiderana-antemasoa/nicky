import { useEffect, useRef, useState } from "react"

const slides = [
  {
    id: "foot7",
    type: "multi",
    images: [
      "/images/foot7-1.jpg",
      "/images/foot7-2.jpg",
      "/images/foot7-3.jpg",
    ],
    cardTitle: "Trois terrains foot à 7 modernes pour les entraînements, matchs et tournois.",
    label: "INFRASTRUCTURE SPORTIVE",
    title: "3 terrains foot à 7",
    paragraphs: [
      "Spentana Academy dispose de trois terrains de football à 7 modernes, conçus pour les entraînements, les matchs et les tournois.",
      "Ces terrains offrent un cadre confortable, sécurisé et adapté aux jeunes joueurs comme aux adultes.",
      "L'espace permet de travailler la technique, la vitesse, le collectif et l'intensité du jeu dans de bonnes conditions.",
    ],
  },
  {
    id: "foot9",
    type: "single",
    images: ["/images/foot9.jpg"],
    cardTitle: "Un terrain foot à 9 pour les matchs structurés et les séances tactiques.",
    label: "INFRASTRUCTURE SPORTIVE",
    title: "1 terrain foot à 9",
    paragraphs: [
      "Spentana Academy dispose également d'un terrain de football à 9, idéal pour les matchs plus structurés et les séances tactiques.",
      "Ce terrain offre plus d'espace de jeu, permettant aux équipes de travailler la circulation du ballon, le placement et les transitions.",
      "Il convient parfaitement aux entraînements avancés, aux rencontres amicales et aux jeunes joueurs en phase de progression.",
    ],
  },
  {
    id: "basket",
    type: "double",
    images: [
      "/images/basket-1.jpg",
      "/images/basket-2.jpg",
    ],
    cardTitle: "Deux terrains de basketball modernes pour les entraînements et compétitions.",
    label: "INFRASTRUCTURE SPORTIVE",
    title: "2 terrains de basketball",
    paragraphs: [
      "Spentana Academy propose deux terrains de basketball de qualité, adaptés aux jeunes joueurs et aux entraînements collectifs.",
      "Ces espaces permettent de développer la technique individuelle, le jeu d'équipe et la compétitivité dans un cadre sécurisé.",
      "Idéals pour les séances d'entraînement, les matchs amicaux et les tournois inter-équipes.",
    ],
  },
  {
    id: "piscine",
    type: "single",
    images: ["/images/piscine.jpg"],
    cardTitle: "Une piscine moderne pour la natation sportive et la récupération.",
    label: "INFRASTRUCTURE SPORTIVE",
    title: "1 piscine",
    paragraphs: [
      "La piscine de Spentana Academy offre un espace aquatique moderne, idéal pour la natation sportive et les activités de récupération.",
      "Elle permet aux athlètes de travailler l'endurance, la souplesse et la récupération musculaire après les entraînements.",
      "Ouverte à tous les membres de l'académie, elle complète parfaitement le programme d'entraînement global.",
    ],
  },
  {
    id: "salle-fete",
    type: "double",
    images: [
      "/images/salle-fete-1.jpg",
      "/images/salle-fete-2.jpg",
    ],
    cardTitle: "Deux grandes salles de fête pour vos événements et célébrations.",
    label: "INFRASTRUCTURE ÉVÉNEMENTIELLE",
    title: "2 grandes salles de fête",
    paragraphs: [
      "Spentana Academy met à disposition deux grandes salles de fête entièrement équipées pour accueillir vos événements.",
      "Capacité importante, décoration soignée et équipements modernes pour faire de chaque célébration un moment inoubliable.",
      "Disponibles à la location pour des mariages, anniversaires, galas sportifs et tout autre événement festif.",
    ],
  },
  {
    id: "conference",
    type: "single",
    images: ["/images/conference.jpg"],
    cardTitle: "Une salle de conférence équipée pour vos réunions et séminaires professionnels.",
    label: "INFRASTRUCTURE ÉVÉNEMENTIELLE",
    title: "1 salle de conférence",
    paragraphs: [
      "La salle de conférence de Spentana Academy est équipée pour accueillir réunions, séminaires et présentations professionnelles.",
      "Équipements audiovisuels, connexion internet haut débit et configuration modulable pour s'adapter à tous vos besoins.",
      "Un cadre professionnel et calme, idéal pour les réunions d'équipe, les formations et les événements institutionnels.",
    ],
  },
  {
    id: "petanque",
    type: "double",
    images: [
      "/images/petanque-1.jpg",
      "/images/petanque-2.jpg",
    ],
    cardTitle: "Deux terrains de pétanque pour la détente et la convivialité.",
    label: "INFRASTRUCTURE SPORTIVE",
    title: "2 terrains de pétanque",
    paragraphs: [
      "Spentana Academy dispose de deux terrains de pétanque aménagés pour les membres et leurs familles.",
      "Ces espaces conviviaux permettent de pratiquer la pétanque dans un cadre agréable, favorisant la détente et les échanges.",
      "Ouverts à tous les niveaux, ils accueillent aussi bien les débutants que les joueurs confirmés.",
    ],
  },
]

export default function SectionInfrastructure() {
  const [activeIndex, setActiveIndex] = useState(0)
  const slideRefs = useRef([])

  useEffect(() => {
    const observers = slides.map((_, i) => {
      const ref = slideRefs.current[i]
      if (!ref) return null

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveIndex(i)
          }
        },
        { threshold: 0.5 }
      )
      obs.observe(ref)
      return obs
    })

    return () => observers.forEach((obs) => obs?.disconnect())
  }, [])

  const active = slides[activeIndex]

  return (
    <section
      id="foot7"
      style={{
        background: "linear-gradient(180deg, #020617, #071633)",
        padding: "100px 20px 0",
      }}
    >
      {/* TITRE DE SECTION */}
      <div className="infra-section-header">
        <span className="infra-section-tag">SPENTANA</span>
        <h1 className="infra-section-title">
          Nos <em>Infrastructures</em>
        </h1>
        <div className="infra-section-underline" />
        <p className="infra-section-sub">
          Des installations modernes et polyvalentes, conçues pour le sport, l'événementiel et le bien-être.
        </p>
      </div>

      <div className="infra-wrapper">

        {/* COLONNE GAUCHE — défile */}
        <div className="infra-left">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              id={slide.id}
              ref={(el) => (slideRefs.current[i] = el)}
              className={`infra-slide-${slide.type} cursor-logo-zone`}
            >
              {/* Titre flottant — présent sur TOUS les types */}
              <div className="infra-card-overlay">
                <p className="infra-card-title">{slide.cardTitle}</p>
                <span className="infra-card-arrow">→</span>
              </div>

              {/* Photos type multi (foot7 — 3 photos) */}
              {slide.type === "multi" && slide.images.map((src, j) => (
                <img
                  key={j}
                  src={src}
                  alt=""
                  className={`foot7-photo foot7-photo-${j + 1}`}
                />
              ))}

              {/* Photo type single — avec ken burns */}
              {slide.type === "single" && (
                <>
                  <img
                    src={slide.images[0]}
                    alt=""
                    className="infra-single-img"
                  />
                  <div className="infra-single-gradient" />
                </>
              )}

              {/* Photos type double (2 photos avec hover) */}
              {slide.type === "double" && slide.images.map((src, j) => (
                <img
                  key={j}
                  src={src}
                  alt=""
                  className={`infra-double-photo infra-double-photo-${j + 1}`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* COLONNE DROITE — sticky */}
        <div className="infra-right">
          <div className="infra-text" key={active.id}>
            <span className="infra-label infra-anim infra-anim-1">{active.label}</span>
            <h2 className="infra-anim infra-anim-2">{active.title}</h2>
            <div className="infra-line infra-anim infra-anim-3" />
            {active.paragraphs.map((p, i) => (
              <p key={i} className={`infra-anim infra-anim-${i + 4}`}>{p}</p>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}