import { useEffect, useRef, useState } from "react"

const activities = [
  {
    title: "École de Foot",
    image: "/images/foot.jpg",
    label: "SPENTANA ACADEMY",
    desc: "Garçons et filles de 4 à 18 ans. Catégories U6 à U16.",
    price: "50.000 Ar/mois",
    details: ["Encadrement qualifié", "U6 à U16", "Garçons & filles"],
  },
  {
    title: "École de Basket",
    image: "/images/basket.jpg",
    label: "SPENTANA ACADEMY",
    desc: "Garçons et filles de 10 à 18 ans. Catégories U12 à U18.",
    price: "50.000 Ar/mois",
    details: ["Terrain homologué", "U12 à U18", "Matchs & tournois"],
  },
  {
    title: "École de Natation",
    image: "/images/natation.jpg",
    label: "SPENTANA ACADEMY",
    desc: "Tous niveaux, dès 4 ans. Mercredi et Samedi à 13h.",
    price: "50.000 Ar/mois",
    details: ["Dès 4 ans", "Mer. & Sam. 13h", "Tous niveaux"],
  },
  {
    title: "Cours de Musique",
    image: "/images/musique.jpg",
    label: "SPENTANA ACADEMY",
    desc: "Piano, Guitare, Chant. Dès 6 ans. Samedi à 08h30.",
    price: "50.000 Ar/mois",
    details: ["Piano · Guitare · Chant", "Dès 6 ans", "Sam. 08h30"],
  },
]

const taninketsaBlocks = [
  {
    label: "CONCEPT",
    title: "Un internat sportif d’élite",
    image: "/images/vie.jpeg",
    desc: "Taninketsa Academy est un centre de formation résidentiel où les jeunes talents vivent, étudient et s’entraînent dans un environnement pensé pour l’excellence.",
    details: ["Internat complet", "Vie sur place", "Suivi quotidien"],
  },
  {
    label: "SCOLARITÉ",
    title: "L’école intégrée au projet sportif",
    image: "/images/ecole.jpeg",
    desc: "Les joueurs bénéficient d’un accompagnement scolaire sur site afin de progresser sportivement sans négliger leur avenir académique.",
    details: ["Cours sur site", "Matières générales", "Encadrement éducatif"],
  },
  {
    label: "HÉBERGEMENT",
    title: "Un cadre de vie structuré",
    image: "/images/dortoire.jpeg",
    desc: "Les pensionnaires évoluent dans un cadre sécurisé, organisé et propice à la discipline, au repos et au développement personnel.",
    details: ["Dortoir", "Restauration", "Discipline"],
  },
  {
    label: "FOOTBALL",
    title: "Formation intensive et professionnelle",
    image: "/images/terrain.jpeg",
    desc: "Le programme sportif est conçu pour développer la technique, la vision de jeu, la condition physique et la mentalité des futurs footballeurs.",
    details: ["Entraînements intensifs", "Coachs qualifiés", "Sélection élite"],
  },
]

function useInView(threshold = 0.2) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      { threshold }
    )

    if (ref.current) obs.observe(ref.current)

    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}

function ActivityRow({ item, index }) {
  const [ref, visible] = useInView(0.2)
  const isEven = index % 2 === 0

  return (
    <div
      ref={ref}
      className={`sp-row ${visible ? "sp-row--visible" : ""} ${
        isEven ? "sp-row--normal" : "sp-row--reverse"
      }`}
    >
      <div className="sp-row-img-wrap">
        <img src={item.image} alt={item.title} className="sp-row-img" />
        <div className="sp-row-img-overlay" />
      </div>

      <div className="sp-row-text">
        <span className="sp-row-label">{item.label}</span>
        <h3 className="sp-row-title">{item.title}</h3>
        <div className="sp-row-line" />
        <p className="sp-row-desc">{item.desc}</p>

        <div className="sp-row-tags">
          {item.details.map((d, i) => (
            <span key={i} className="sp-row-tag">{d}</span>
          ))}
        </div>

        {item.price && (
          <div className="sp-row-dossier">
            <span className="sp-row-dossier-label">DOSSIER REQUIS</span>
            <span className="sp-row-dossier-text">
              4 photos · Copie naissance · Certificat résidence
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

function TaninketsaBlock({ item, index }) {
  const [ref, visible] = useInView(0.25)
  const reverse = index % 2 !== 0

  return (
    <div
      ref={ref}
      className={`tnk-lux-row ${visible ? "tnk-lux-row--visible" : ""} ${
        reverse ? "tnk-lux-row--reverse" : ""
      }`}
    >
      <div className="tnk-lux-image-wrap">
        <img src={item.image} alt={item.title} className="tnk-lux-image" />
        <div className="tnk-lux-image-overlay" />
      </div>

      <div className="tnk-lux-text">
        <span className="tnk-lux-label">{item.label}</span>
        <h3>{item.title}</h3>
        <div className="tnk-lux-line" />
        <p>{item.desc}</p>

        <div className="tnk-lux-tags">
          {item.details.map((detail, i) => (
            <span key={i}>{detail}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SectionSpentana() {
  const [headerRef, headerVisible] = useInView(0.3)
  const [tnkHeaderRef, tnkHeaderVisible] = useInView(0.25)

  return (
    <div>
      <section className="sp-section sp-section--light">
        <div
          ref={headerRef}
          className={`sp-header ${headerVisible ? "sp-header--visible" : ""}`}
        >
          <span className="sp-eyebrow">COMPLEXE SPORTIF</span>
          <h2 className="sp-section-title">
            Spentana <em>Academy</em>
          </h2>
          <div className="sp-section-line" />
          <p className="sp-section-sub">
            Un cadre professionnel dédié au développement sportif et artistique
            des jeunes talents. Encadrement qualifié, infrastructures modernes.
          </p>
        </div>

        <div className="sp-rows">
          {activities.map((a, i) => (
            <ActivityRow key={i} item={a} index={i} />
          ))}
        </div>
      </section>

      <section className="tnk-lux-section">
        <div
          ref={tnkHeaderRef}
          className={`tnk-lux-header ${
            tnkHeaderVisible ? "tnk-lux-header--visible" : ""
          }`}
        >
          <span className="tnk-lux-eyebrow">TANINKETSA ACADEMY</span>
          <h2>
            Luxury training.
            <br />
            <em>Dark discipline.</em>
          </h2>
          <p>
            Un centre résidentiel premium où le football, l’école et la vie
            quotidienne sont réunis dans un seul environnement.
          </p>
        </div>

        <div className="tnk-lux-rows">
          {taninketsaBlocks.map((item, index) => (
            <TaninketsaBlock key={index} item={item} index={index} />
          ))}
        </div>
      </section>
    </div>
  )
}