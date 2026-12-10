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

const navigation = [
  ["home", "Home"],
  ["experience", "Experience"],
  ["project", "Projects"],
  ["skills", "Skills"],
  ["playground", "Playground"],
  ["contact", "Contact"],
];
const products = [
  {
    name: "Role-based access across organizations",
    tag: "RBAC & TENANT ISOLATION",
    problem:
      "Different teams and roles needed access to the right modules and records without exposing another organization's data.",
    text: "Worked on role-based permissions, tenant-aware access checks and email/SMS module authorization, connecting backend enforcement with the available product workflows.",
    tools: ["Node.js", "Express", "TypeScript", "RBAC", "PostgreSQL", "Prisma"],
  },
  {
    name: "Bulk email campaigns & background processing",
    tag: "QUEUES & CAMPAIGN DELIVERY",
    problem:
      "Bulk campaign tasks needed background execution, delivery tracking and recovery when a send failed.",
    text: "Worked on email campaign processing with Redis-backed BullMQ queues and workers, including retry handling and per-recipient engagement tracking. Also contributed to campaign credit deductions and email/SMS backend workflows.",
    tools: ["Node.js", "TypeScript", "BullMQ", "Redis", "Nodemailer", "Prisma"],
  },
  {
    name: "Relational data & campaign state",
    tag: "DATABASES & PRODUCT INTEGRITY",
    problem:
      "Campaign edits, access rules, subscriptions and credit usage needed consistent records across connected product features.",
    text: "Used Prisma and SQL-backed data models in campaign and recruitment APIs. Worked on campaign updates before review, credit-deduction workflows and subscription-based access so backend state supports the user journey.",
    tools: ["Prisma", "PostgreSQL", "Node.js", "TypeScript", "REST APIs"],
  },
  {
    name: "Lead management & outreach workflows",
    tag: "WORKFLOWS & ACCESS CONTROL",
    problem:
      "Teams needed to move from saved leads to planned outreach while controlling access to each organization's data.",
    text: "Built lead and campaign workflows, tenant-aware permissions and reporting. Connected saved audiences and forecasting with approval and recovery safeguards.",
    tools: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
  },
  {
    name: "Recruitment & candidate workflows",
    tag: "RECRUITMENT & PLATFORM FEATURES",
    problem:
      "Hiring journeys needed to handle résumés, assessments and jobs across multiple locations, alongside subscription-based access.",
    text: "Contributed résumé uploads, subscription-based access, college exports, assessments and multi-location job support, alongside mentor and integration workflows.",
    tools: ["React", "Node.js", "Express", "Prisma", "PostgreSQL"],
  },
  {
    name: "Campaign setup & engagement automation",
    tag: "ONBOARDING & AUTOMATION",
    problem:
      "Organizations needed to get from account setup to campaign creation and follow-up across social, email and SMS.",
    text: "Developed onboarding and organization setup, social campaign editing and automated engagement workflows. Extended backend support for email and SMS campaigns.",
    tools: ["React", "Node.js", "Express", "Prisma", "PostgreSQL"],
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
  const systemReduced = useReducedMotion();
  const [motionOverride, setMotionOverride] = useState(null);
  const reduced = !(motionOverride ?? !systemReduced);
  const timelineRef = useRef(null);
  const { scrollYProgress: experienceProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 40%"],
  });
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
    <PortfolioMotion.Provider
      value={{ enabled: !reduced, toggle: () => setMotionOverride(reduced) }}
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
                onClick={() => setMotionOverride(reduced)}
              >
                {reduced ? <FiPlay /> : <FiPause />}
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
                    "Redis",
                    "BullMQ",
                  ].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </aside>
              <div className="product-experience" ref={timelineRef}>
                <motion.div
                  className="experience-progress-track"
                  aria-hidden="true"
                  style={{ scaleY: reduced ? 1 : experienceProgress }}
                />
                {products.map((p, i) => (
                  <motion.article
                    className="experience-product"
                    key={p.name}
                    {...reveal}
                    whileHover={reduced ? undefined : { x: 5 }}
                    transition={{
                      duration: 0.4,
                      delay: reduced ? 0 : (i % 3) * 0.06,
                    }}
                  >
                    <span className="timeline-point" />
                    <p className="small-label">{p.tag}</p>
                    <h3>{p.name}</h3>
                    <dl className="experience-story">
                      <div>
                        <dt>What I built</dt>
                        <dd>{p.text}</dd>
                      </div>
                      <div>
                        <dt>The problem it addressed</dt>
                        <dd>{p.problem}</dd>
                      </div>
                    </dl>
                    <p className="experience-tools-label">Technologies used</p>
                    <div className="tags">
                      {p.tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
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
                  ],
                },
              ].map(({ Icon, title, text, tools }) => (
                <motion.article
                  className="skill-card"
                  key={title}
                  {...reveal}
                  whileHover={reduced ? undefined : { y: -6 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                >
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
            <StackFlow />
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
          <Playground />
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
