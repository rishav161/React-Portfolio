import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FiPause, FiPlay } from "react-icons/fi";
import SceneFallback from "./SceneFallback";

export default function DeveloperScene() {
  const host = useRef(null);
  const world = useRef(null);
  const reduced = useReducedMotion();
  const [override, setOverride] = useState(null);
  const playing = override ?? !reduced;
  const playingRef = useRef(playing);
  const [status, setStatus] = useState("loading");
  const [greeting, setGreeting] = useState(false);
  const greetingTimer = useRef(null);
  useEffect(() => {
    playingRef.current = playing;
    world.current?.setMotion(playing);
  }, [playing]);
  useEffect(() => {
    let cancelled = false;
    import("./createDeveloperWorld")
      .then(({ createDeveloperWorld }) => {
        if (cancelled) return;
        try {
          world.current = createDeveloperWorld(host.current, () =>
            setStatus("fallback"),
          );
          world.current.setMotion(playingRef.current);
          setStatus("ready");
        } catch {
          setStatus("fallback");
        }
      })
      .catch(() => {
        if (!cancelled) setStatus("fallback");
      });
    return () => {
      cancelled = true;
      clearTimeout(greetingTimer.current);
      world.current?.dispose();
      world.current = null;
    };
  }, []);
  return (
    <div className="developer-scene developer-scene-3d">
      <div className="world-kicker">
        <span /> MADE OF CODE & CURIOSITY
      </div>
      <div
        className="world-stage"
        ref={host}
        role="img"
        aria-label="Original 3D character in a blue hoodie, glasses and sneakers, coding on a floating seat with flowing blue ceramic streams behind him."
      />
      {status === "loading" && (
        <div className="world-loading" role="status">
          <span className="loading-orbit" />
          Setting the scene…
        </div>
      )}
      {status === "fallback" && (
        <div className="world-fallback">
          <SceneFallback />
          <p>
            Showing the illustrated version. 3D isn’t available in this browser.
          </p>
        </div>
      )}
      <div
        className={`world-greeting ${greeting ? "visible" : ""}`}
        role="status"
      >
        {greeting ? "Hey there. Glad you stopped by!" : ""}
      </div>
      {status === "ready" && (
        <div className="world-controls">
          <button onClick={() => setOverride(!playing)} aria-pressed={playing}>
            {playing ? <FiPause /> : <FiPlay />}
            {playing ? "Pause animation" : "Play animation"}
          </button>
          <button
            onClick={() => {
              world.current?.wave();
              setGreeting(true);
              clearTimeout(greetingTimer.current);
              greetingTimer.current = setTimeout(
                () => setGreeting(false),
                3200,
              );
            }}
          >
            Wave hello <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
      <p className="world-hint">
        {status === "ready"
          ? playing
            ? "Move around. He’s curious too."
            : "Motion is paused. Press play to explore."
          : "A small world, built from scratch."}
      </p>
    </div>
  );
}
