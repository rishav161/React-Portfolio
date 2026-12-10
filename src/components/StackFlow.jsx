import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { FiArrowRight, FiCheck, FiPlay } from "react-icons/fi";
import { PortfolioMotion } from "./PortfolioMotion";

const steps = [
  ["React", "Submit a task"],
  ["Node.js", "Validate access"],
  ["Redis / BullMQ", "Queue the job"],
  ["Worker", "Process the task"],
  ["Prisma / SQL", "Save the result"],
];
export default function StackFlow() {
  const { enabled } = useContext(PortfolioMotion);
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timers = useRef([]);
  const host = useRef(null);
  const visible = useInView(host, { amount: 0.6 });
  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => () => clear(), []);
  useEffect(() => {
    if (!enabled) {
      clear();
      setRunning(false);
      setStep((previous) => (previous >= 0 ? steps.length : previous));
    }
  }, [enabled]);
  const run = useCallback(() => {
    clear();
    if (!enabled) {
      setStep(steps.length);
      return;
    }
    setRunning(true);
    setStep(0);
    for (let i = 1; i <= steps.length; i++)
      timers.current.push(
        setTimeout(() => {
          setStep(i);
          if (i === steps.length) setRunning(false);
        }, i * 550),
      );
  }, [enabled]);
  useEffect(() => {
    if (visible && enabled) run();
    else {
      clear();
      setRunning(false);
      setStep(-1);
    }
    return clear;
  }, [visible, enabled, run]);
  return (
    <div className="stack-flow" ref={host}>
      <div className="flow-heading">
        <div>
          <span className="eyebrow">HOW THE PIECES CONNECT</span>
          <h3>Follow a background job.</h3>
          <p>A simplified illustration of the tools I work with.</p>
        </div>
        <button className="button secondary" onClick={run} disabled={running}>
          <FiPlay />
          {running
            ? "Following the job…"
            : step >= steps.length
              ? "Run it again"
              : "Trace a job"}
        </button>
      </div>
      <ol className="flow-steps">
        {steps.map(([name, description], i) => (
          <li
            key={name}
            className={step > i ? "complete" : step === i ? "current" : ""}
          >
            <motion.div
              animate={
                enabled && step === i ? { scale: [1, 1.04, 1] } : { scale: 1 }
              }
              transition={{ duration: 0.45 }}
            >
              <span className="flow-step-index">
                {step > i ? <FiCheck /> : `0${i + 1}`}
              </span>
              <strong>{name}</strong>
              <span>{description}</span>
            </motion.div>
            {i < steps.length - 1 && (
              <FiArrowRight className="flow-arrow" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      <p className="flow-status" role="status">
        {step === steps.length
          ? "Done. The task was validated, queued, processed and saved. This is a visual demo; no request was sent."
          : "Press trace to follow the task from the interface to the database."}
      </p>
    </div>
  );
}
