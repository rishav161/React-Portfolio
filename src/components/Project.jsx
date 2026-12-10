import { useMemo, useState } from 'react'
import projects from './data/projects.json'
import { FaGithub, FaExternalLinkAlt, FaSearch } from 'react-icons/fa'

const filters = ['All', 'React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL']
const matches = (tech, filter) => tech.toLowerCase().replace(/\.js/g, '').split(' ')[0] === filter.toLowerCase().replace(/\.js/g, '')

export default function Project() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const results = useMemo(() => projects.filter(project =>
    (filter === 'All' || project.technologies.some(tech => matches(tech, filter))) &&
    `${project.title} ${project.description} ${project.technologies.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [query, filter])
  return <section className="proj portfolio-projects" id="project">
    <div className="container">
      <div className="section-header"><p className="eyebrow">SELECTED WORK</p><h2>Built to solve real problems.</h2><p>Explore the products, experiments, and interfaces I’ve worked on.</p></div>
      <div className="project-tools"><label className="project-search"><FaSearch aria-hidden="true" /><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects or technologies…" value={query} onChange={event => setQuery(event.target.value)} /></label><div className="filter-chips" aria-label="Filter by technology">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
      <p className="project-count" role="status">Showing {results.length} of {projects.length} projects</p>
      <div className="projects-grid">{results.map(project => <article className="project-card" key={project.key}>
        <div className="image-container"><img src={project.imageSrc.startsWith('http') ? project.imageSrc : `/assets/Images/${project.imageSrc}`} alt={project.title} loading="lazy" onError={event => { event.currentTarget.onerror = null; event.currentTarget.src = '/assets/Images/hero/code.webp' }} /></div>
        <div className="content"><p className="project-category">{project.key === 8 ? 'FEATURED · SAAS PRODUCT' : project.technologies.some(tech => /node|prisma/i.test(tech)) ? 'FULL-STACK APPLICATION' : 'FRONTEND & INTERACTION'}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
          <details className="project-details"><summary>Explore technical details</summary><h4>Technology stack</h4><div className="project-tech">{project.technologies.map(tech => <span className="tech-tag" key={tech}>{tech}</span>)}</div><p>{project.technicalNote || 'Explore the source code for implementation details and the project structure.'}</p></details>
          <div className="buttons"><a className="btn btn-outline" href={project.source} target="_blank" rel="noreferrer"><FaGithub /> Source code<span className="sr-only"> for {project.title}</span></a>{project.demo && project.demo !== project.source && <a className="btn btn-primary" href={project.demo} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Live demo<span className="sr-only"> of {project.title}</span></a>}</div>
        </div>
      </article>)}</div>
      {!results.length && <div className="empty-projects"><h3>No matching projects</h3><p>Try a different keyword or technology.</p><button className="btn btn-outline" onClick={() => { setQuery(''); setFilter('All') }}>Reset filters</button></div>}
      <div className="more-projects"><a className="btn btn-outline" href="https://github.com/rishav161" target="_blank" rel="noreferrer"><FaGithub /> More on GitHub</a></div>
    </div>
  </section>
}
