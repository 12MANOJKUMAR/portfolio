import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { loadFull } from "tsparticles";
import Particles from "react-tsparticles";

const ParticlesBackground = ({ isDark }) => {
  const containerRef = useRef(null);
  const [color, setColor] = useState("#94a3b8");

  useEffect(() => {
    if (!containerRef.current) return;
    const styles = getComputedStyle(containerRef.current);
    const text = styles.getPropertyValue("--text").trim();
    const muted = styles.getPropertyValue("--muted-text").trim();
    setColor(muted || text || "#94a3b8");
  }, [isDark]);

  const init = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const options = useMemo(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: "transparent" } },
      fpsLimit: 60,
      particles: {
        number: { value: 60, density: { enable: true, area: 1000 } },
        color: { value: color },
        links: { enable: true, color: { value: color }, opacity: 0.18, distance: 150, width: 1 },
        move: {
          enable: true,
          speed: 0.6,
          direction: "none",
          random: true,
          straight: false,
          outModes: { default: "out" }
        },
        size: { value: { min: 1, max: 2.4 }, animation: { enable: true, speed: 0.6, minimumValue: 0.6 } },
        opacity: { value: 0.22, animation: { enable: true, speed: 0.5, minimumValue: 0.12 } },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: ["trail", "grab"] },
          onClick: { enable: false },
          resize: true,
        },
        modes: {
          trail: {
            delay: 0.005,
            pauseOnStop: true,
            quantity: 2,
            particles: {
              color: { value: color },
              collisions: { enable: false },
              links: { enable: false },
              move: { speed: 0.2, outModes: { default: "out" } },
              size: { value: { min: 1, max: 2 } },
              opacity: { value: 0.25 }
            }
          },
          grab: { distance: 140, links: { opacity: 0.22 } },
        },
      },
      detectRetina: true,
    }),
    [color]
  );

  return (
    <div ref={containerRef} className="absolute inset-0 -z-10">
      <Particles id="tsparticles" init={init} options={options} />
    </div>
  );
};

export default ParticlesBackground;
