export default function SectionContact() {
  return (
    <section id="localisation" className="map-section">
      
      <div className="map-head">
        <span className="map-eyebrow">LOCALISATION</span>
        <h2>Où nous trouver ?</h2>
        <div className="map-line" />
        <p>
          Retrouvez facilement Spentana Academy à Alasora grâce à la carte ci-dessous.
        </p>
      </div>

      <div className="map-container">
        <iframe
          title="Spentana Academy"
          src="https://www.google.com/maps?q=Spentana%20Academy%20Alasora&output=embed"
          loading="lazy"
        />
      </div>

    </section>
  )
}