import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioMotion } from "./PortfolioMotion";
import { FiRotateCcw, FiCode } from "react-icons/fi";
import SectionSketch from "./SectionSketch";

export default function Playground() {
  const { enabled } = useContext(PortfolioMotion);
  const [radius, setRadius] = useState(20);
  const [color, setColor] = useState("#2455e6");
  const [layout, setLayout] = useState("stacked");
  const [code, setCode] = useState(false);
  const [saved, setSaved] = useState(false);
  const reset = () => {
    setRadius(20);
    setColor("#2455e6");
    setLayout("stacked");
    setCode(false);
    setSaved(false);
  };
  return (
    <section id="playground" className="section shell playground-section">
      <motion.div
        className="section-heading"
        initial={enabled ? { opacity: 0, y: 30 } : false}
        animate={!enabled ? { opacity: 1, y: 0 } : undefined}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="eyebrow">LESS SCROLLING. MORE TINKERING.</p>
          <h2>
            A tiny <span>playground.</span>
          </h2>
          <SectionSketch kind="skills" />
        </div>
        <p>
          A few controls, one component. Change the details and see how a little
          design decision changes the whole feel.
        </p>
      </motion.div>
      <motion.div
        className="playground-panel"
        initial={enabled ? { opacity: 0, y: 36 } : false}
        animate={!enabled ? { opacity: 1, y: 0 } : undefined}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.65 }}
      >
        <div className="playground-controls">
          <span className="small-label">MAKE IT YOURS</span>
          <fieldset>
            <legend>Accent color</legend>
            <div className="color-options">
              {[
                ["Blue", "#2455e6"],
                ["Teal", "#087f79"],
                ["Plum", "#8450b4"],
              ].map(([name, value]) => (
                <button
                  key={value}
                  style={{ background: value }}
                  aria-label={name}
                  aria-pressed={color === value}
                  onClick={() => setColor(value)}
                >
                  {color === value ? "✓" : ""}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="radius-label" htmlFor="card-radius">
            Corner radius <output>{radius}px</output>
          </label>
          <input
            id="card-radius"
            type="range"
            min="0"
            max="36"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
          <fieldset>
            <legend>Layout</legend>
            <div className="segmented">
              {["stacked", "horizontal"].map((value) => (
                <button
                  key={value}
                  aria-pressed={layout === value}
                  onClick={() => setLayout(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
          <button className="text-control" onClick={reset}>
            <FiRotateCcw /> Reset
          </button>
        </div>
        <div className="playground-stage" style={{ "--play-color": color }}>
          <motion.div
            layout={enabled}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className={`demo-card ${layout}`}
            style={{ borderRadius: radius }}
          >
            <div className="demo-art" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <motion.div layout={enabled} className="demo-card-content">
              <span className="small-label">AN IDEA IN MOTION</span>
              <h3>Make room for curiosity.</h3>
              <p>Good interfaces invite you to explore.</p>
              <motion.button
                whileTap={enabled ? { scale: 0.92 } : undefined}
                animate={
                  enabled && saved ? { scale: [1, 1.06, 1] } : { scale: 1 }
                }
                onClick={() => setSaved(!saved)}
                aria-pressed={saved}
              >
                {saved ? "Saved to your ideas ✓" : "Save this idea ↗"}
              </motion.button>
            </motion.div>
          </motion.div>
          <span className="playground-live" role="status">
            {saved
              ? "Idea saved for this visit."
              : "Live preview · go ahead, change something"}
          </span>
        </div>
      </motion.div>
      <button
        className="text-control code-toggle"
        aria-expanded={code}
        onClick={() => setCode(!code)}
      >
        <FiCode /> {code ? "Hide" : "View"} the CSS
      </button>
      <AnimatePresence>
        {code && (
          <motion.pre
            initial={enabled ? { opacity: 0, height: 0 } : false}
            animate={{ opacity: 1, height: "auto" }}
            exit={enabled ? { opacity: 0, height: 0 } : undefined}
            className="playground-code"
          >
            <code>{`.card {\n  border-radius: ${radius}px;\n  --accent: ${color};\n  display: flex;\n  flex-direction: ${layout === "stacked" ? "column" : "row"};\n}`}</code>
          </motion.pre>
        )}
      </AnimatePresence>
    </section>
  );
}
