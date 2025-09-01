import { useEffect, useRef } from "react";

const FancyCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const rafId = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x - 3}px, ${pos.current.y - 3}px, 0)`;
      }
    };

    const animate = () => {
      // ease the ring position toward the cursor
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - 12}px, ${ringPos.current.y - 12}px, 0)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60]">
      {/* small dot */}
      <div
        ref={dotRef}
        style={{
          width: 6,
          height: 6,
          borderRadius: 9999,
          background: "var(--text)",
          boxShadow: "0 0 8px rgba(99,102,241,0.35)",
          position: "absolute",
          left: 0,
          top: 0,
          transform: "translate3d(-9999px, -9999px, 0)",
        }}
      />
      {/* soft ring */}
      <div
        ref={ringRef}
        style={{
          width: 24,
          height: 24,
          borderRadius: 9999,
          border: "1px solid var(--border)",
          boxShadow: "0 0 24px rgba(6,182,212,0.25)",
          position: "absolute",
          left: 0,
          top: 0,
          transform: "translate3d(-9999px, -9999px, 0)",
          background: "transparent",
        }}
      />
    </div>
  );
};

export default FancyCursor;
