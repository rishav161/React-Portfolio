import resume from '../pdf/Rishav_Jaiswal_Resume.pdf'
import { FaArrowRight, FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Home() {
  return <section className="portfolio-hero" id="home">
    <div className="container hero-layout">
      <div>
        <p className="eyebrow">RISHAV JAISWAL · FULL-STACK DEVELOPER</p>
        <h1>Thoughtful interfaces.<br /><span>Reliable systems.</span></h1>
        <p className="hero-summary">I build web applications from the interface to the database. My work spans multi-tenant SaaS, campaign automation, and real-time collaboration.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#project">Explore my work <FaArrowRight /></a>
          <a className="btn btn-outline" href={resume} download="Rishav_Jaiswal_Resume.pdf"><FaDownload /> Resume</a>
        </div>
        <div className="hero-meta"><span>Bhubaneswar, India</span><span>React · Node.js · TypeScript</span></div>
        <div className="hero-links"><a href="https://github.com/rishav161" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><a href="https://www.linkedin.com/in/rishav-jaiswal-55141824a/" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a><a href="#contact">Let’s talk ↗</a></div>
      </div>
      <aside className="work-note" aria-label="Current work focus">
        <div className="note-heading"><span className="status-dot" /> BUILDING AT ISHVARA TECH</div>
        <h2>From an idea to a working product.</h2>
        <p>Full-stack development across interfaces, APIs, authentication, and data.</p>
        <div className="focus-row"><span>01</span><div><h3>Multi-tenant SaaS</h3><p>Role-based access and workspace-aware experiences.</p></div></div>
        <div className="focus-row"><span>02</span><div><h3>Automation & analytics</h3><p>Campaign workflows, lead management, and reporting.</p></div></div>
        <div className="focus-row"><span>03</span><div><h3>End-to-end delivery</h3><p>React interfaces backed by Node.js and relational databases.</p></div></div>
        <a href="#experience">Explore my experience <FaArrowRight /></a>
      </aside>
    </div>
  </section>
}
