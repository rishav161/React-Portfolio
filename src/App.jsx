import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiCopy,
  FiCheck,
  FiCode,
  FiCommand,
  FiLayers,
  FiDatabase,
} from "react-icons/fi";
import projects from "./components/data/projects.json";
import certificates from "./components/data/certifications.json";
import resume from "./pdf/Rishav_Jaiswal_Resume.pdf";
import Contact from "./components/Contact";

const navigation = [
  ["home", "Home"],
  ["experience", "Experience"],
  ["project", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];
const products = [
  {
    name: "IRMA Engine",
    tag: "SaaS · Outreach & forecasting",
    text: "Built lead management and campaign workflows, tenant-aware access controls, and reporting. Recent work connects saved audiences, outreach planning, and forecasting with approval and recovery safeguards.",
  },
  {
    name: "Hiremitra",
    tag: "Recruitment · Career platform",
    text: "Worked on subscription-based access, résumé upload workflows, college exports, assessments, and multi-location job support. Contributed to mentor tasks and integration workflows across the platform.",
  },
  {
    name: "Campaign Pulse",
    tag: "Marketing · Campaign automation",
    text: "Developed onboarding and organization setup, social campaign editing, and automated engagement workflows. Extended backend support for email and SMS campaign modules.",
  },
];
const categoryFor = (p) =>
  [8, 1, 5].includes(p.key)
    ? "Full stack"
    : [4, 7].includes(p.key)
      ? "Interactive"
      : "Frontend";
const email = "rishavjaiswal864@gmail.com";

export default function App() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const [previewIndex, setPreviewIndex] = useState(0);
  const previewProjects = [projects[0], projects[6], projects[7]];
  const featured = previewProjects[previewIndex];
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [command, setCommand] = useState("");
  const [copied, setCopied] = useState("");
  const dialog = useRef(null);
  const timer = useRef(null);
  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommand("");
        dialog.current.showModal();
        dialog.current.querySelector("input").focus();
      }
      if (e.key === "Escape") setMenu(false);
    };
    window.addEventListener("keydown", onKey);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { rootMargin: "-20% 0px -60% 0px" },
    );
    navigation.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
      clearTimeout(timer.current);
    };
  }, []);
  const reveal = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.08 },
        transition: { duration: 0.5 },
      };
  const shown = projects.filter(
    (p) =>
      (filter === "All" || categoryFor(p) === filter) &&
      `${p.title} ${p.description} ${p.technologies.join(" ")}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const jump = (id) => {
    dialog.current.close();
    setMenu(false);
    window.location.hash = id;
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied("Email copied");
    } catch {
      setCopied("Use the email link, or select the address to copy it.");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(""), 5000);
  };
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <motion.div
        className="reading-progress"
        style={{ scaleX: reduced ? scrollYProgress : progress }}
      />
      <header className="site-header">
        <div className="shell nav-row">
          <a href="#home" className="brand" aria-label="Rishav home">
            rishav<span>.dev</span>
            <b>*</b>
          </a>
          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={menu ? "navigation open" : "navigation"}
          >
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-button command-trigger"
              aria-label="Open quick navigation (Control or Command K)"
              onClick={() => {
                setCommand("");
                dialog.current.showModal();
                dialog.current.querySelector("input").focus();
              }}
            >
              <FiCommand />
              <kbd>K</kbd>
            </button>
            <button
              className="icon-button mobile-toggle"
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="main-navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex="-1">
        <section id="home" className="modern-hero shell">
          <motion.div className="modern-intro" {...reveal}>
            <p className="hero-role">FULL-STACK DEVELOPER</p>
            <p className="hello-line">Hey there, I’m</p>
            <h1>
              Rishav Jaiswal<span>.</span>
            </h1>
            <h2>
              I build web products,
              <br />
              from interface to API.
            </h2>
            <p className="modern-bio">
              React on the front. Node.js behind the scenes. I bring them
              together to build useful, reliable software. Currently working on
              SaaS products at <a href="#experience">Ishvara Tech.</a>
            </p>
            <div className="button-row">
              <a className="button primary" href="#project">
                View my work
              </a>
              <a className="button secondary" href={resume} download>
                <FiDownload /> Download résumé
              </a>
            </div>
            <div className="hero-socials">
              <a
                href="https://github.com/rishav161"
                target="_blank"
                rel="noreferrer"
              >
                <FiGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/rishav-jaiswal-55141824a/"
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin /> LinkedIn
              </a>
              <a href={`mailto:${email}`}>
                <FiMail /> Email
              </a>
            </div>
            <p className="location-note">Based in Bhubaneswar, India</p>
          </motion.div>
          <motion.div className="project-showcase" {...reveal}>
            <div className="showcase-heading">
              <span className="small-label">A FEW THINGS I’VE BUILT</span>
              <span>Personal projects</span>
            </div>
            <div
              className="showcase-stage"
              id="project-preview"
              role="tabpanel"
              aria-labelledby={`preview-tab-${previewIndex}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={featured.key}
                  initial={reduced ? false : { opacity: 0, x: 18, scale: 0.98 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={reduced ? {} : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="showcase-image">
                    <img
                      src={`/assets/Images/${featured.imageSrc}`}
                      alt={`${featured.title} project preview`}
                      width="640"
                      height="400"
                      fetchPriority="high"
                    />
                  </div>
                  <div className="showcase-caption">
                    <div>
                      <span className="small-label">
                        {categoryFor(featured)}
                      </span>
                      <h3>{featured.title}</h3>
                    </div>
                    <a
                      href={featured.demo || featured.source}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${featured.title}`}
                    >
                      {featured.demo ? "Live demo" : "Source code"}
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div
              className="showcase-tabs"
              role="tablist"
              aria-label="Featured project previews"
            >
              {["KhaoPio", "Pokédex", "UI Builder"].map((label, i) => (
                <button
                  key={label}
                  id={`preview-tab-${i}`}
                  role="tab"
                  aria-selected={previewIndex === i}
                  aria-controls="project-preview"
                  tabIndex={previewIndex === i ? 0 : -1}
                  onClick={() => setPreviewIndex(i)}
                  onKeyDown={(e) => {
                    if (
                      ["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)
                    ) {
                      e.preventDefault();
                      const next =
                        e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? 2
                            : (i + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                      setPreviewIndex(next);
                      document.getElementById(`preview-tab-${next}`).focus();
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="preview-hint">
              Pick a project to take a closer look.
            </p>
          </motion.div>
        </section>
        <div className="stack-strip">
          <div className="shell">
            <span className="small-label">MY EVERYDAY TOOLKIT</span>
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "PostgreSQL",
              "Prisma",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <section id="experience" className="section shell">
          <motion.div className="section-heading" {...reveal}>
            <div>
              <p className="eyebrow">WHERE I’VE BEEN BUILDING</p>
              <h2>
                Built with teams.
                <br />
                <span>Used in the real world.</span>
              </h2>
            </div>
            <p>
              From recruitment workflows to campaign automation, I work across
              the interface, API, and data layer to bring product features
              together.
            </p>
          </motion.div>
          <motion.div className="experience-layout" {...reveal}>
            <aside className="role-summary">
              <span className="role-badge">CURRENT ROLE</span>
              <h3>Fullstack Developer</h3>
              <p className="company">Ishvara Tech</p>
              <p>Apr 2025 — Present</p>
              <p>Bhubaneswar, India</p>
              <div className="tags">
                {[
                  "React",
                  "Node.js",
                  "TypeScript",
                  "PostgreSQL",
                  "Prisma",
                  "MySQL",
                ].map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </aside>
            <div className="product-experience">
              {products.map((p) => (
                <motion.article
                  className="experience-product"
                  key={p.name}
                  {...reveal}
                >
                  <span className="timeline-point" />
                  <p className="small-label">{p.tag}</p>
                  <h3>{p.name}</h3>
                  <p>{p.text}</p>
                </motion.article>
              ))}
            </div>
          </motion.div>
          <details className="earlier-role">
            <summary>
              <span>
                <strong>MERN Stack Intern</strong> · Prep Labs
              </span>
              <span>Aug — Sept 2023</span>
            </summary>
            <p>
              Built full-stack applications with MongoDB, Express, React, and
              Node.js. Implemented REST APIs, connected responsive interfaces,
              and collaborated on testing and deployment using Git and GitHub.
            </p>
          </details>
        </section>
        <section id="project" className="section projects-section">
          <div className="shell">
            <motion.div className="section-heading" {...reveal}>
              <div>
                <p className="eyebrow">BUILT WITH CURIOSITY</p>
                <h2>
                  Selected <span>work.</span>
                </h2>
              </div>
              <p>
                Personal projects and experiments. A closer look at the
                interfaces, workflows, and little details I enjoy building.
              </p>
            </motion.div>
            <div className="project-toolbar">
              <div
                className="filter-list"
                role="group"
                aria-label="Filter projects"
              >
                {["All", "Full stack", "Frontend", "Interactive"].map((c) => (
                  <button
                    key={c}
                    aria-pressed={filter === c}
                    className={filter === c ? "filter active" : "filter"}
                    onClick={() => setFilter(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <label className="search-box">
                <FiSearch />
                <span className="sr-only">Search projects</span>
                <input
                  type="search"
                  placeholder="Search projects or tech…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
            </div>
            <p className="result-count" role="status">
              {shown.length} {shown.length === 1 ? "project" : "projects"}
              {query && ` matching “${query}”`}
            </p>
            <motion.div layout={!reduced} className="project-grid">
              <AnimatePresence mode="popLayout">
                {shown.map((p) => (
                  <motion.article
                    layout={!reduced}
                    key={p.key}
                    className="project-card"
                    initial={reduced ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? {} : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className={`project-visual visual-${p.key}`}>
                      {p.key === 8 && (
                        <span className="featured-label">FEATURED BUILD</span>
                      )}
                      {!p.imageSrc.startsWith("http") ? (
                        <img
                          src={`/assets/Images/${p.imageSrc}`}
                          alt={`${p.title} preview`}
                          loading="lazy"
                          width="640"
                          height="400"
                        />
                      ) : (
                        <div className="project-type-art" aria-hidden="true">
                          <FiCode />
                          <span>{p.title.split(" - ")[0]}</span>
                          <div className="art-grid" />
                        </div>
                      )}
                      <span className="visual-category">{categoryFor(p)}</span>
                    </div>
                    <div className="project-body">
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                      <div className="tags">
                        {p.technologies.slice(0, 4).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                      <details className="project-details">
                        <summary>
                          Explore the stack <span>+</span>
                        </summary>
                        <p>{p.technologies.join(" · ")}</p>
                      </details>
                      <div className="project-links">
                        <a
                          href={p.source}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${p.title} source code`}
                        >
                          <FiGithub /> Source code
                        </a>
                        {p.demo && p.demo !== p.source && (
                          <a
                            href={p.demo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${p.title} live demo`}
                          >
                            Live demo
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
            {!shown.length && (
              <div className="empty-state">
                <FiSearch />
                <h3>No projects found</h3>
                <p>Try another technology or clear your filters.</p>
                <button
                  className="button secondary"
                  onClick={() => {
                    setFilter("All");
                    setQuery("");
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
            <a
              className="all-projects"
              href="https://github.com/rishav161?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              <FiGithub /> More experiments on GitHub
            </a>
          </div>
        </section>
        <section id="skills" className="section shell">
          <motion.div className="section-heading" {...reveal}>
            <div>
              <p className="eyebrow">HOW I BUILD</p>
              <h2>
                Across <span>the stack.</span>
              </h2>
            </div>
            <p>
              A toolkit shaped by hands-on product work, with an eye for the
              details that make software feel good to use.
            </p>
          </motion.div>
          <div className="skill-grid">
            {[
              {
                Icon: FiCode,
                title: "Interfaces",
                text: "Responsive experiences, reusable components, and state that stays in sync.",
                tools: [
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "Zustand",
                ],
              },
              {
                Icon: FiLayers,
                title: "Systems",
                text: "APIs, authentication, role-based permissions, and real-time workflows.",
                tools: ["Node.js", "Express", "REST APIs", "Socket.IO", "JWT"],
              },
              {
                Icon: FiDatabase,
                title: "Data & delivery",
                text: "Data models, integrations, and the tools to get working products out the door.",
                tools: [
                  "PostgreSQL",
                  "MongoDB",
                  "MySQL",
                  "Prisma",
                  "Git",
                  "Postman",
                  "Vercel",
                ],
              },
            ].map(({ Icon, title, text, tools }) => (
              <motion.article className="skill-card" key={title} {...reveal}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="tags">
                  {tools.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
          <div className="learning-row">
            <div>
              <p className="eyebrow">ALWAYS LEARNING</p>
              <h3>Practice meets progress.</h3>
              <p>
                Exploring new ideas through courses, coding challenges, and
                building.
              </p>
              <div className="text-links">
                <a
                  href="https://leetcode.com/u/Rishav16/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LeetCode
                </a>
                <a
                  href="https://www.hackerrank.com/profile/rishavjaiswal864"
                  target="_blank"
                  rel="noreferrer"
                >
                  HackerRank
                </a>
              </div>
            </div>
            <div className="certificates">
              {certificates.map((c) => (
                <a key={c.id} href={c.url} target="_blank" rel="noreferrer">
                  <span className="small-label">
                    {c.issuer} · {c.date}
                  </span>
                  <strong>{c.title}</strong>
                  <span>{c.description}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <div className="quick-contact shell">
          <div>
            <FiMail />
            <span>{email}</span>
          </div>
          <button className="button secondary" onClick={copyEmail}>
            {copied === "Email copied" ? <FiCheck /> : <FiCopy />} Copy email
          </button>
          <span role="status">{copied}</span>
        </div>
        <Contact />
      </main>
      <footer className="shell footer">
        <a href="#home" className="brand">
          rishav<span>.dev</span>
        </a>
        <span>
          Built with React & a lot of curiosity. © {new Date().getFullYear()}
        </span>
        <a href="#home">Back to top</a>
      </footer>
      <dialog
        ref={dialog}
        className="command-dialog"
        aria-labelledby="command-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="command-header">
          <h2 id="command-title">Quick navigation</h2>
          <button
            className="icon-button"
            aria-label="Close quick navigation"
            onClick={() => dialog.current.close()}
          >
            <FiX />
          </button>
        </div>
        <label className="search-box">
          <FiSearch />
          <span className="sr-only">Search pages and projects</span>
          <input
            autoFocus
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            placeholder="Find a section or project…"
          />
        </label>
        <div className="command-results">
          {navigation
            .filter(([, label]) =>
              label.toLowerCase().includes(command.toLowerCase()),
            )
            .map(([id, label]) => (
              <button key={id} onClick={() => jump(id)}>
                <span>{label}</span>
                <span>Section</span>
              </button>
            ))}
          {projects
            .filter((p) =>
              p.title.toLowerCase().includes(command.toLowerCase()),
            )
            .map((p) => (
              <button
                key={p.key}
                onClick={() => {
                  setFilter("All");
                  setQuery(p.title);
                  jump("project");
                }}
              >
                <span>{p.title}</span>
                <span>Project</span>
              </button>
            ))}
          {!navigation.some(([, label]) =>
            label.toLowerCase().includes(command.toLowerCase()),
          ) &&
            !projects.some((p) =>
              p.title.toLowerCase().includes(command.toLowerCase()),
            ) && <p>No matches. Try “Projects” or “KhaoPio”.</p>}
        </div>
        <p className="command-help">
          Tab to navigate · Enter to select · Esc to close
        </p>
      </dialog>
    </MotionConfig>
  );
}
