import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import SectionSpentana from "./sections/SectionSpentana"
import SectionEvenements from "./sections/SectionEvenements"
import SectionGalerie from "./sections/SectionGalerie"
import SectionContact from "./sections/SectionContact"
import "./App.css"

function App() {
  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#F8FAFF" }}>
      <Navbar />
      <div style={{ paddingTop: "68px" }}>
        <section id="accueil"><Hero /></section>
        <section id="spentana"><SectionSpentana /></section>
        <section id="evenements"><SectionEvenements /></section>
        <section id="galerie"><SectionGalerie /></section>
        <section id="contact"><SectionContact /></section>
      </div>
      <Footer />
    </div>
  )
}

export default App
