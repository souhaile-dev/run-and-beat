export default function AnimatedBackground() {
  const bars = Array.from({ length: 28 });

  return (
    <>
      {/* glow blobs */}
      <div
        className="glow w-[520px] h-[520px] bg-volt/30 -top-40 -right-32"
        aria-hidden="true"
      />
      <div
        className="glow w-[480px] h-[480px] bg-volt/20 bottom-[-160px] -left-40"
        aria-hidden="true"
      />

      {/* running track lines */}
      <div className="track-lines" aria-hidden="true">
        <div className="track-line" style={{ top: "18%" }} />
        <div className="track-line" style={{ top: "45%", animationDuration: "18s", animationDirection: "reverse" }} />
        <div className="track-line" style={{ top: "74%", animationDuration: "11s" }} />
      </div>

      {/* equalizer bars */}
      <div className="eq-bars h-[40vh]" aria-hidden="true">
        {bars.map((_, i) => (
          <span
            key={i}
            style={{
              animationDelay: `${(i % 7) * 0.18}s`,
              animationDuration: `${1.8 + (i % 5) * 0.3}s`,
            }}
          />
        ))}
      </div>
    </>
  );
}
