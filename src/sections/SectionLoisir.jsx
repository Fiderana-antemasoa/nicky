import { useEffect, useRef, useState } from "react"

const loisirs = [
  {
    title: "Zumba",
    image: "/images/zumba.jpg",
    desc: "Des séances dynamiques pour bouger, transpirer et garder la forme dans une ambiance festive.",
    tag: "Énergie",
  },
  {
    title: "Pétanque",
    image: "/images/petanque-1.jpg",
    desc: "Un espace convivial pour jouer, se détendre et partager de bons moments entre amis.",
    tag: "Convivialité",
  },
  {
    title: "Piscine",
    image: "/images/piscine.jpg",
    desc: "Un cadre agréable pour la détente, l’apprentissage et les moments de loisir en famille.",
    tag: "Détente",
  },
]

function useInView(threshold = 0.25) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold }
    )

    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}

export default function SectionGalerie() {
  const [headRef, headVisible] = useInView(0.25)

  return (
    <section className="loisirs-section">
      <div
        ref={headRef}
        className={`loisirs-head ${headVisible ? "loisirs-head--visible" : ""}`}
      >
        <span className="loisirs-eyebrow">LOISIRS</span>
        <h2>Des espaces pour se détendre</h2>
        <div className="loisirs-line" />
        <p>
          Zumba, pétanque et piscine : découvrez les activités de loisirs
          proposées par Spentana Academy dans un cadre moderne et convivial.
        </p>
      </div>

      <div className="loisirs-stage">
        {loisirs.map((item, index) => (
          <LoisirCard key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}

function LoisirCard({ item, index }) {
  const [ref, visible] = useInView(0.25)

  return (
    <article
      ref={ref}
      className={`loisir-card loisir-card-${index + 1} ${
        visible ? "loisir-card--visible" : ""
      }`}
    >
      <img src={item.image} alt={item.title} className="loisir-img" />

      <div className="loisir-overlay" />

      <div className="loisir-content">
        <span>{item.tag}</span>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
    </article>
  )
}