export default function Logo({ height = 28, className = "", white = false }) {
  return (
    <span className={`inline-flex items-center ${className}`} aria-label="hoojan">
      <img
        src="https://www.hoojan.com/skin/frontend/hoojan/theme/images/hoojan-logo-2025.png"
        alt="hoojan"
        style={{
          height: `${height}px`,
          width: "auto",
          display: "block",
          filter: white ? "brightness(0) invert(1)" : "none",
        }}
        draggable={false}
      />
    </span>
  );
}