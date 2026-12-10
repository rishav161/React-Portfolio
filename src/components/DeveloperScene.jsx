import { useState } from "react";
import { FiPause, FiPlay, FiRefreshCw } from "react-icons/fi";
import { useReducedMotion } from "framer-motion";

export default function DeveloperScene() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [mode, setMode] = useState("interface");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  return (
    <div
      className={`developer-scene ${paused || reduced ? "scene-paused" : ""}`}
    >
      <div className="scene-topline">
        <span>
          <i /> A LITTLE CORNER OF MY WORLD
        </span>
        <button
          disabled={Boolean(reduced)}
          title={
            reduced
              ? "Animations follow your reduced-motion preference"
              : undefined
          }
          aria-label={
            reduced
              ? "Animations off: reduced motion"
              : paused
                ? "Play illustration animations"
                : "Pause illustration animations"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <FiPlay /> : <FiPause />}
        </button>
      </div>
      <div
        className="scene-canvas"
        onPointerMove={(e) => {
          if (reduced || paused || e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({
            x: (e.clientX - r.left) / r.width - 0.5,
            y: (e.clientY - r.top) / r.height - 0.5,
          });
        }}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <svg
          viewBox="0 0 600 455"
          role="img"
          aria-label="An original illustration of a small blue coding companion at a floating developer workbench, connected to interface and database blocks"
          style={{
            transform: `perspective(900px) rotateY(${tilt.x * 7}deg) rotateX(${-tilt.y * 5}deg)`,
          }}
        >
          <defs>
            <linearGradient id="desk" x2="0" y2="1">
              <stop stopColor="#fff" />
              <stop offset="1" stopColor="#dbeaff" />
            </linearGradient>
            <linearGradient id="bot" x2="1" y2="1">
              <stop stopColor="#83c5ff" />
              <stop offset="1" stopColor="#3375e2" />
            </linearGradient>
            <pattern
              id="scene-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1" fill="#8eafd6" opacity=".45" />
            </pattern>
          </defs>
          <ellipse cx="304" cy="229" rx="267" ry="187" fill="#e5f1ff" />
          <ellipse
            cx="304"
            cy="229"
            rx="267"
            ry="187"
            fill="url(#scene-grid)"
          />
          <circle cx="475" cy="72" r="27" fill="#ffe3a4" />
          <g fill="none" stroke="#aac9ee" strokeWidth="2" strokeDasharray="4 8">
            <path d="M125 174 Q55 265 165 337 T438 345 Q570 330 497 205" />
            <path d="M190 110 Q330 0 454 145" />
          </g>
          <g className="scene-packets" fill="#397ce4">
            <circle cx="121" cy="245" r="5" />
            <circle cx="427" cy="351" r="5" />
            <circle cx="341" cy="71" r="5" />
          </g>
          <ellipse
            cx="308"
            cy="386"
            rx="166"
            ry="21"
            fill="#bfd7f3"
            opacity=".6"
          />
          <g className="scene-float scene-float-slow">
            <path
              d="M116 285 330 229 505 293 289 360Z"
              fill="#abc9ef"
              stroke="#86a9d7"
            />
            <path
              d="M116 272 330 216 505 280 289 347Z"
              fill="url(#desk)"
              stroke="#b3cce9"
            />
            <path
              d="M116 272v13l173 75v-13M505 280v13"
              fill="none"
              stroke="#8bafdc"
            />
            <path
              d="M170 302v50l19 8v-49M447 309v43l-17 7v-43"
              fill="#aac7e9"
            />
            <g transform="translate(205 155)">
              <path
                d="M0 0 157 11 165 119 9 104Z"
                fill="#254e87"
                stroke="#173962"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path d="M8 10 148 20 155 107 17 95Z" fill="#f8fbff" />
              <path
                d="M9 104 165 119 199 144 41 126Z"
                fill="#a7c5e9"
                stroke="#749bc9"
              />
              <path d="m45 116 90 9 15 10-90-9Z" fill="#dceaff" />
              <circle cx="78" cy="10" r="2" fill="#9dbef2" />
              {mode === "interface" ? (
                <g transform="translate(23 26) skewY(4)">
                  <rect width="119" height="12" rx="3" fill="#dce9fb" />
                  <rect y="21" width="36" height="43" rx="4" fill="#bed5fa" />
                  <rect
                    x="44"
                    y="21"
                    width="75"
                    height="6"
                    rx="3"
                    fill="#3b79dc"
                  />
                  <rect
                    x="44"
                    y="34"
                    width="62"
                    height="5"
                    rx="2"
                    fill="#d0dceb"
                  />
                  <rect
                    x="44"
                    y="46"
                    width="70"
                    height="5"
                    rx="2"
                    fill="#d0dceb"
                  />
                  <rect
                    x="44"
                    y="59"
                    width="36"
                    height="10"
                    rx="4"
                    fill="#f0b956"
                  />
                </g>
              ) : (
                <g
                  fill="#4382df"
                  fontFamily="monospace"
                  fontSize="10"
                  transform="translate(24 34) skewY(4)"
                >
                  <text>GET /ideas</text>
                  <text y="19" fill="#5c718d">
                    status: 200
                  </text>
                  <text y="38">&#123; build: true,</text>
                  <text y="55"> curiosity: ∞ &#125;</text>
                </g>
              )}
            </g>
            <g transform="translate(398 221)">
              <ellipse cx="18" cy="35" rx="23" ry="8" fill="#bdd2ed" />
              <path d="M2 1v25q16 15 32 0V1" fill="#ffcf75" />
              <ellipse cx="18" cy="1" rx="16" ry="6" fill="#ffdfa1" />
              <ellipse cx="18" cy="1" rx="11" ry="3" fill="#9c673c" />
              <path
                d="M34 7q20 0 9 16h-9"
                fill="none"
                stroke="#e2a84d"
                strokeWidth="6"
              />
              <path
                className="coffee-steam"
                d="M13-10q-9-9 0-18m12 18q-9-9 0-18"
                fill="none"
                stroke="#91aecf"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>
          </g>
          <g className="scene-float" transform="translate(90 93)">
            <rect
              width="109"
              height="77"
              rx="14"
              fill="#fff"
              stroke="#aecbf1"
            />
            <rect x="12" y="12" width="85" height="9" rx="4" fill="#e2ecfa" />
            <rect x="12" y="30" width="23" height="32" rx="5" fill="#ffda8a" />
            <rect x="43" y="30" width="54" height="7" rx="3" fill="#5591e9" />
            <rect x="43" y="45" width="41" height="5" rx="2" fill="#dce6f5" />
            <rect x="43" y="57" width="49" height="5" rx="2" fill="#dce6f5" />
          </g>
          <g
            className="scene-float scene-float-late"
            transform="translate(460 154)"
          >
            <path d="M0 10v57c0 22 74 22 74 0V10" fill="#79aae8" />
            <ellipse cx="37" cy="10" rx="37" ry="14" fill="#cbe4ff" />
            <path
              d="M0 36c0 21 74 21 74 0M0 57c0 21 74 21 74 0"
              fill="none"
              stroke="#e1efff"
              strokeWidth="2"
            />
            <circle cx="56" cy="69" r="3" fill="#fff" />
          </g>
          <g className="scene-companion">
            <ellipse
              cx="167"
              cy="372"
              rx="43"
              ry="9"
              fill="#9fbee7"
              opacity=".4"
            />
            <path
              d="M141 315q-14 22-7 37l20-4 6-26m30-7q15 22 7 37l-20-4-6-26"
              fill="#244f90"
            />
            <rect
              x="133"
              y="274"
              width="63"
              height="57"
              rx="24"
              fill="url(#bot)"
            />
            <path
              d="m136 291-17 19m74-19 16-18"
              stroke="#5797ec"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <rect
              x="119"
              y="223"
              width="91"
              height="65"
              rx="25"
              fill="url(#bot)"
              stroke="#427ad1"
            />
            <rect
              x="129"
              y="235"
              width="71"
              height="38"
              rx="16"
              fill="#1c3e70"
            />
            <g className="robot-eyes" fill="#b4f0ff">
              <rect x="143" y="247" width="8" height="12" rx="4" />
              <rect x="177" y="247" width="8" height="12" rx="4" />
            </g>
            <path
              d="M158 263q6 5 12 0"
              fill="none"
              stroke="#b4f0ff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path d="M165 222v-15" stroke="#427ad1" strokeWidth="4" />
            <circle cx="165" cy="203" r="7" fill="#ffc862" />
            <path
              d="m157 300-5 5 5 5m15-10 5 5-5 5"
              fill="none"
              stroke="#e5f4ff"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
          <g transform="translate(398 99)">
            <path d="m0 0 5 11 12 4-12 5-5 11-4-11-12-5 12-4Z" fill="#5e94dc" />
          </g>
          <text
            x="355"
            y="402"
            fontFamily="monospace"
            fontSize="12"
            fill="#56769b"
          >
            ideas → interfaces → impact
          </text>
        </svg>
      </div>
      <div className="scene-bottom">
        <span>Small details. Big curiosity.</span>
        <button
          onClick={() => setMode(mode === "interface" ? "api" : "interface")}
        >
          <FiRefreshCw />{" "}
          {mode === "interface"
            ? "Peek behind the UI"
            : "Back to the interface"}
        </button>
      </div>
    </div>
  );
}
