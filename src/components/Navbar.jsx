import { useEffect, useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import ThemeToggle from './ThemeToggle'
const items = [['home', 'Home'], ['experience', 'Experience'], ['skills', 'Skills'], ['project', 'Projects'], ['certifications', 'Certifications'], ['coding-profiles', 'Coding'], ['contact', 'Contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id) }), { rootMargin: '-15% 0px -65% 0px' })
    items.forEach(([id]) => { const element = document.getElementById(id); if (element) observer.observe(element) })
    const close = () => { if (window.innerWidth > 768) setOpen(false) }
    window.addEventListener('resize', close)
    return () => { observer.disconnect(); window.removeEventListener('resize', close) }
  }, [])
  useEffect(() => {
    if (!open) return
    const escape = event => { if (event.key === 'Escape') { setOpen(false); document.getElementById('menu-toggle')?.focus() } }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [open])
  return <nav className="nav_bar scrolled" aria-label="Main navigation"><div className="container nav-container"><a className="nav-brand" href="#home" onClick={() => setOpen(false)}>Rishav.dev<span className="brand-dot">.</span></a><div className={`nav-menu ${open ? 'active' : ''}`} id="main-navigation">{items.map(([id, label]) => <a key={id} href={`#${id}`} className={`nav_items ${active === id ? 'active' : ''}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}</div><div className="nav-controls"><ThemeToggle /><button id="menu-toggle" className="nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <FaTimes /> : <FaBars />}</button></div></div></nav>
}
