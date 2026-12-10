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
  FiPlay,
  FiPause,
  FiLayers,
  FiDatabase,
} from "react-icons/fi";
import projects from "./components/data/projects.json";
import certificates from "./components/data/certifications.json";
import resume from "./pdf/Rishav_Jaiswal_Resume.pdf";
import Contact from "./components/Contact";
import DeveloperScene from "./components/DeveloperScene";
import PortfolioChat from "./components/PortfolioChat";
import Playground from "./components/Playground";
import ProjectExplorer from "./components/ProjectExplorer";
import { PortfolioMotion } from "./components/PortfolioMotion";
import StackFlow from "./components/StackFlow";
import SectionSketch from "./components/SectionSketch";

const navigation = [
  ["home", "Home"],
  ["experience", "Experience"],
  ["project", "Projects"],
  ["skills", "Skills"],
  ["playground", "Playground"],
  ["contact", "Contact"],
];
const experiencePoints = [
  "Built role-based permissions and tenant-aware access checks with Node.js, Express and Prisma so teams could access the right modules while keeping organization data separate.",
  "Worked on bulk email delivery using Redis, BullMQ and Node.js workers to process campaigns in the background, handle failed-send retries and track recipient engagement.",
  "Developed campaign updates, subscription access and credit-deduction workflows with Prisma and PostgreSQL to keep related product records consistent.",
  "Worked on résumé uploads using AWS S3 and the AWS SDK, including signed upload URLs and upload-limit fixes, to support controlled access to candidate documents.",
  "Integrated OpenAI-powered assessment question generation and refined prompts to support AI-assisted assessments, with API calls and configuration handled in the Node.js backend.",
  "Built assessment, college-export and multi-location job features with React, TypeScript and Node.js to connect candidate evaluation, reporting and recruitment workflows.",
  "Connected saved audiences, outreach planning and forecasting with React and Node.js, adding approval and recovery safeguards to keep planning changes tied to authorized decisions.",
  "Developed organization onboarding and social engagement workflows, and contributed to Zoho webhook integration, using Node.js and REST APIs to connect signup, campaign tasks and external services.",
];
const categoryFor = (p) =>
  [8, 1, 5].includes(p.key)
    ? "Full stack"
    : [4, 7].includes(p.key)
      ? "Interactive"
      : "Frontend";
const email = "rishavjaiswal864@gmail.com";

export default function App() {
  const systemReduced = useReducedMotion();
  const [motionOverride, setMotionOverride] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-motion");
      return saved === "on" ? true : saved === "off" ? false : null;
    } catch {
      return null;
    }
  });
  const reduced = !(motionOverride ?? !systemReduced);
  const toggleMotion = () => {
    setMotionOverride(reduced);
    try {
      localStorage.setItem("portfolio-motion", reduced ? "on" : "off");
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
  };
  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "off" : "on";
  }, [reduced]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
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
    ? { initial: false, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 32 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: false, amount: 0.2 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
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
    <PortfolioMotion.Provider
      value={{ enabled: !reduced, toggle: toggleMotion }}
    >
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>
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
                className="icon-button motion-toggle"
                aria-label={
                  reduced ? "Enable page animations" : "Pause page animations"
                }
                aria-pressed={!reduced}
                title={
                  reduced ? "Enable page animations" : "Pause page animations"
                }
                onClick={toggleMotion}
              >
                {reduced ? <FiPlay /> : <FiPause />}
                <span>{reduced ? "Motion off" : "Motion on"}</span>
              </button>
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
          <section id="home" className="modern-hero shell original-hero">
            <motion.div className="modern-intro" {...reveal}>
              <p className="hero-role">FULL-STACK DEVELOPER</p>
              <p className="hello-line">Hey, I’m</p>
              <h1>
                Rishav Jaiswal<span>.</span>
              </h1>
              <h2>
                A little curiosity.
                <br />A lot of building.
              </h2>
              <p className="modern-bio">
                I turn ideas into interfaces you can use and systems you can
                rely on. Full-stack developer at{" "}
                <a href="#experience">Ishvara Tech</a>, always making something
                on the side.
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
              <button
                className="hero-ask"
                onClick={() =>
                  window.dispatchEvent(new Event("open-portfolio-chat"))
                }
              >
                Curious about my work? <strong>Ask my portfolio ↗</strong>
              </button>
            </motion.div>
            <DeveloperScene />
          </section>
          <ProjectExplorer />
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
                  Experience<span>.</span>
                </h2>
                <SectionSketch kind="systems" />
              </div>
              <p>
                From recruitment workflows to campaign automation, I work across
                the interface, API, and data layer to bring product features
                together.
              </p>
            </motion.div>
            <div className="experience-summary">
              <div className="experience-role-line">
                <div>
                  <p className="role-badge">CURRENT ROLE</p>
                  <h3>
                    Full-stack Developer <span>at Ishvara Tech</span>
                  </h3>
                </div>
                <p>
                  Apr 2025 — Present
                  <br />
                  <span>Bhubaneswar, India</span>
                </p>
              </div>
              <ol
                className="experience-achievements"
                aria-label="Professional contributions"
              >
                {experiencePoints.map((point, i) => (
                  <motion.li
                    key={point}
                    initial={reduced ? false : { opacity: 0, x: -24 }}
                    animate={reduced ? { opacity: 1, x: 0 } : undefined}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{
                      duration: 0.6,
                      delay: (i % 3) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {point}
                  </motion.li>
                ))}
              </ol>
            </div>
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
                  <SectionSketch kind="projects" />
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
                  {shown.map((p, i) => (
                    <motion.article
                      layout={!reduced}
                      key={p.key}
                      className="project-card"
                      initial={
                        reduced ? false : { opacity: 0, y: 45, scale: 0.96 }
                      }
                      animate={
                        reduced ? { opacity: 1, y: 0, scale: 1 } : undefined
                      }
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 0.12 }}
                      whileHover={reduced ? undefined : { y: -7 }}
                      exit={reduced ? {} : { opacity: 0, scale: 0.97 }}
                      transition={{
                        duration: 0.55,
                        delay: (i % 2) * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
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
                        <span className="visual-category">
                          {categoryFor(p)}
                        </span>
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
                <SectionSketch kind="skills" />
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
                  tools: [
                    "Node.js",
                    "Express",
                    "REST APIs",
                    "Socket.IO",
                    "JWT",
                    "BullMQ",
                    "Redis",
                  ],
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
                    "AWS S3",
                    "OpenAI API",
                  ],
                },
              ].map(({ Icon, title, text, tools }, i) => (
                <motion.article
                  className="skill-card"
                  key={title}
                  {...reveal}
                  whileHover={reduced ? undefined : { y: -6 }}
                  transition={{
                    type: "spring",
                    stiffness: 130,
                    damping: 21,
                    delay: i * 0.12,
                  }}
                >
                  <Icon />
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="tags">
                    {tools.map((t, toolIndex) => (
                      <motion.span
                        key={t}
                        initial={reduced ? false : { opacity: 0, y: 12 }}
                        animate={reduced ? { opacity: 1, y: 0 } : undefined}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: toolIndex * 0.06, duration: 0.35 }}
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
            <StackFlow />
            <motion.div className="learning-row" {...reveal}>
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
            </motion.div>
          </section>
          <Playground />
          <motion.div className="quick-contact shell" {...reveal}>
            <div>
              <FiMail />
              <span>{email}</span>
            </div>
            <button className="button secondary" onClick={copyEmail}>
              {copied === "Email copied" ? <FiCheck /> : <FiCopy />} Copy email
            </button>
            <span role="status">{copied}</span>
          </motion.div>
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
        <PortfolioChat />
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
    </PortfolioMotion.Provider>
  );
}
