import { useContext, useRef, useState } from "react";
import { FiX, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import { PortfolioMotion } from "./PortfolioMotion";
import projects from "./data/projects.json";

export default function ProjectExplorer() {
  const { enabled } = useContext(PortfolioMotion);
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState("Overview");
  const p = projects[index];
  const pictured = projects.filter((p) => !p.imageSrc.startsWith("http"));
  function open(project) {
    setIndex(projects.findIndex((p) => p.key === project.key));
    setTab("Overview");
    dialog.current.showModal();
  }
  return (
    <div className="project-explorer shell">
      <div className="explorer-heading">
        <div>
          <span className="eyebrow">FROM MY WORKBENCH</span>
          <h2>A few ideas, brought to life.</h2>
        </div>
        <a href="#project">All projects ↗</a>
      </div>
      <div className="preview-rail">
        {pictured.map((project, i) => (
          <motion.button
            initial={enabled ? { opacity: 0, y: 24 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            animate={!enabled ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            whileTap={enabled ? { scale: 0.97 } : undefined}
            key={project.key}
            className="preview-tile"
            onClick={() => open(project)}
          >
            <div className="preview-window">
              <span className="window-chrome">
                <i />
                <i />
                <i />
              </span>
              <img
                src={`/assets/Images/${project.imageSrc}`}
                alt={`${project.title} screenshot`}
                loading="lazy"
              />
            </div>
            <span>
              {project.title.split(" - ")[0]} <FiArrowUpRight />
            </span>
          </motion.button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="project-modal"
        aria-labelledby="project-modal-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="project-modal-header">
          <span className="small-label">PROJECT NOTEBOOK</span>
          <button
            className="icon-button"
            aria-label="Close project notebook"
            onClick={() => dialog.current.close()}
          >
            <FiX />
          </button>
        </div>
        <h2 id="project-modal-title">{p.title}</h2>
        <div
          className="segmented"
          role="group"
          aria-label="Project information"
        >
          {["Overview", "Screenshot", "Tools"].map((label) => (
            <button
              key={label}
              aria-pressed={tab === label}
              onClick={() => setTab(label)}
            >
              {label}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            className="project-modal-content"
            initial={enabled ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={enabled ? { opacity: 0, y: -5 } : undefined}
            transition={{ duration: 0.16 }}
          >
            {tab === "Overview" && (
              <>
                <h3>What it solves</h3>
                <p>{p.description}</p>
                <h3>How it comes together</h3>
                <p>
                  The implementation combines{" "}
                  {p.technologies.slice(0, 4).join(", ")}. Explore the source
                  for the implementation, or open the live app to try the
                  workflow.
                </p>
              </>
            )}
            {tab === "Screenshot" && (
              <img
                src={`/assets/Images/${p.imageSrc}`}
                alt={`${p.title} application screenshot`}
              />
            )}
            {tab === "Tools" && (
              <div className="tags">
                {p.technologies.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="project-links">
          <a href={p.source} target="_blank" rel="noreferrer">
            <FiGithub /> Source code
          </a>
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer">
              Try the app <FiArrowUpRight />
            </a>
          )}
        </div>
      </dialog>
    </div>
  );
}
