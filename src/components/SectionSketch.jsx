import { useContext, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { PortfolioMotion } from "./PortfolioMotion";

// Decorative, original line drawings. Loops only run while visible.
// eslint-disable-next-line react/prop-types
export default function SectionSketch({ kind = "systems" }) {
  const ref = useRef(null);
  const visible = useInView(ref, { amount: 0.2 });
  const { enabled } = useContext(PortfolioMotion);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return (
    <div
      ref={ref}
      className={`section-sketch sketch-${kind}`}
      data-running={enabled && visible && pageVisible}
      aria-hidden="true"
    >
      <svg viewBox="0 0 180 76" fill="none">
        {kind === "systems" ? (
          <>
            <path
              className="sketch-track"
              d="M24 38H63Q73 38 73 28V22Q73 12 83 12H112Q122 12 122 22V54Q122 64 132 64H156"
            />
            <path
              className="sketch-signal"
              d="M24 38H63Q73 38 73 28V22Q73 12 83 12H112Q122 12 122 22V54Q122 64 132 64H156"
            />
            <rect x="10" y="25" width="27" height="27" rx="8" fill="white" />
            <path d="m19 34-4 4 4 4m9-8 4 4-4 4" />
            <rect x="142" y="50" width="27" height="27" rx="8" fill="white" />
            <path d="m150 64 4 4 7-9" />
            <circle
              className="sketch-node"
              cx="97"
              cy="12"
              r="5"
              fill="currentColor"
            />
          </>
        ) : kind === "projects" ? (
          <>
            <g className="sketch-window back">
              <rect x="55" y="6" width="92" height="55" rx="8" fill="#e8f1ff" />
              <path d="M55 19h92" />
            </g>
            <g className="sketch-window front">
              <rect x="29" y="21" width="92" height="50" rx="8" fill="white" />
              <path d="M29 34h92M39 28h1m5 0h1m5 0h1" />
              <rect
                x="39"
                y="43"
                width="23"
                height="17"
                rx="3"
                fill="#d7e7ff"
              />
              <path className="sketch-code" d="M72 45h32m-32 7h23m-23 7h29" />
            </g>
          </>
        ) : (
          <>
            <ellipse className="sketch-orbit" cx="90" cy="38" rx="66" ry="23" />
            <ellipse
              className="sketch-orbit orbit-two"
              cx="90"
              cy="38"
              rx="66"
              ry="23"
            />
            <circle cx="90" cy="38" r="16" fill="white" />
            <path d="m85 32-6 6 6 6m10-12 6 6-6 6" />
            <g className="sketch-satellite">
              <circle cx="151" cy="30" r="5" fill="currentColor" />
              <circle cx="29" cy="46" r="4" fill="#59b9dc" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
