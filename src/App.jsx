import { useEffect, useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Experience from "./components/Experience"
import Skill from "./components/Skill"
import Projects from "./components/Project"
import Certifications from "./components/Certifications"
import CodingProfiles from "./components/CodingProfiles"
import Contact from "./components/Contact"
import MusicPlayer from "./components/MusicPlayer"
import MouseFollower from "./components/MouseFollower"
import Aos from "aos"
import "aos/dist/aos.css"

function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {

    Aos.init({
      duration: 1000,
      once: true,
      offset: 50,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
    })

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentProgress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0
      setScrollProgress(currentProgress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)

    }
  }, [])
  
  return (
    <ThemeProvider>
      {/* Ambient Backdrop Orbs */}
      <div className="backdrop-orbs-container">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-2"></div>
        <div className="bg-blob blob-3"></div>
      </div>

      {/* Mouse Follower Animation - Blue dots that follow mouse across all sections */}
      <MouseFollower />
      
      {/* Scroll Progress Bar */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>
      
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Home />
        <Experience />
        <Skill />
        <Projects />
        <Certifications />
        <CodingProfiles />
        <Contact />
      </main>
      
      <footer className="portfolio-footer"><div className="container"><span>© {new Date().getFullYear()} Rishav Jaiswal</span><span>Built with React · <a href="#contact">Let’s build something useful ↗</a></span></div></footer>
      {/* Back to Top Button */}
      {scrollProgress > 20 && (
        <button 
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          ↑
        </button>
      )}

      {/* Music Player */}
      <MusicPlayer />
    </ThemeProvider>
  )
}

export default App
