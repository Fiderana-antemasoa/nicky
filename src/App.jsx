import { useEffect } from "react"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import SectionSpentana from "./sections/SectionSpentana"
import SectionEvenements from "./sections/SectionEvenements"
import SectionLoisir from "./sections/SectionLoisir"
import SectionLocalisation from "./sections/SectionLocalisation"
import SectionInfrastructure from "./sections/SectionInfrastructure"
import "./App.css"
import Boutonizer from "./components/Boutonizer"
import "./components/Boutonizer.css"
import ScrollTop from "./components/ScrollTop"


function App() {
  useEffect(() => {
    const cursor = document.getElementById("ball-cursor")

    const moveCursor = (e) => {
      if (!cursor) return
      cursor.style.left = `${e.clientX}px`
      cursor.style.top = `${e.clientY}px`
    }

    const checkHover = (e) => {
     if (e.target.closest(".cursor-logo-zone")) {
        document.body.classList.add("cursor-logo-active")
      } else {
        document.body.classList.remove("cursor-logo-active")
      }
    }

    window.addEventListener("mousemove", moveCursor)
    document.addEventListener("mouseover", checkHover)

    return () => {
      window.removeEventListener("mousemove", moveCursor)
      document.removeEventListener("mouseover", checkHover)
    }
  }, [])

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#F8FAFF" }}>
      <Navbar />

      <div style={{ paddingTop: "68px" }}>
        <section id="accueil">
          <Hero />
        </section>

       <SectionInfrastructure />


        <section id="spentana">
          <SectionSpentana />
        </section>

        <section id="evenements">
          <SectionEvenements />
        </section>

        <section id="galerie">
          <SectionLoisir />
        </section>

       <section id="contact-section">
  <SectionLocalisation />
</section>
        <Boutonizer />
      </div>

        <ScrollTop />

      <Footer />

      <img src="/images/logo.png" id="ball-cursor" alt="" />
    </div>
  )
}

export default App