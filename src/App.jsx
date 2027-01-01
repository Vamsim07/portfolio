
import './App.css'

import Footer from './Components/Footer'
import Navbar from './Components/Navbar'

import About from './Pages/About'
import Hero from './Pages/Hero'
import Projects from './Pages/Projects'
import Contact from './Pages/Contact'
import Skills from './Pages/Skills'
import Experience from './Pages/Experience'

function App() {
  return (
    <>
      <Navbar />

      <main className="pt-16">
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <section id="skills">
          <Skills />
        </section>

        <section id="projects">
          <Projects />
        </section>

        <section id="experience">
          <Experience />
        </section>

        <section id="contact">
          <Contact />
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App
