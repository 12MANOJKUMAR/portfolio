const BackgroundGlow = () => {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Animated glow blobs (accent colors) */}
      <div className="absolute -top-40 -left-40 w-[65vw] h-[65vw] rounded-full" style={{ filter: "blur(90px)", opacity: 0.28, background: "radial-gradient(closest-side, rgba(99,102,241,0.9), transparent)", animation: "floatA 9s ease-in-out infinite alternate" }} />
      <div className="absolute top-1/3 -right-48 w-[58vw] h-[58vw] rounded-full" style={{ filter: "blur(90px)", opacity: 0.22, background: "radial-gradient(closest-side, rgba(6,182,212,0.9), transparent)", animation: "floatB 11s ease-in-out infinite alternate" }} />
      <div className="absolute -bottom-32 left-1/4 w-[55vw] h-[55vw] rounded-full" style={{ filter: "blur(90px)", opacity: 0.18, background: "radial-gradient(closest-side, rgba(99,102,241,0.8), transparent)", animation: "floatC 13s ease-in-out infinite alternate" }} />
    </div>
  );
};

export default BackgroundGlow;
