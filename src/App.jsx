import './App.css'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import About from './Pages/About'
import Hero from './Pages/Hero'
import Projects from './Pages/Projects'

function App() {
 
  return (
    <>
    <Navbar />
      <Hero />
      <About />
      <Projects />
      <Footer />
    </>
  )
}

export default App
