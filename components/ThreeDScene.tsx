export function ThreeDScene() {
  return (
    <div className="scene-wrap" aria-hidden="true">
      <div className="scene-grid" />
      <div className="planet planet-a" />
      <div className="planet planet-b" />
      <div className="tech-logo-cloud">
        <span className="tech-logo tech-logo-react" aria-label="React">
          <svg viewBox="-11.5 -10.23174 23 20.46348" role="img">
            <circle cx="0" cy="0" r="2.05" fill="currentColor" />
            <ellipse rx="11" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1" />
            <ellipse rx="11" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(120)" />
          </svg>
          React
        </span>
        <span className="tech-logo tech-logo-next" aria-label="Next.js">
          <svg viewBox="0 0 64 64" role="img">
            <circle cx="32" cy="32" r="29" fill="currentColor" opacity="0.18" />
            <path d="M18 44V20h7.2l19.1 24h-7.1L24.8 28.4V44H18Z" fill="currentColor" />
            <path d="M42 20h6v24h-6V20Z" fill="currentColor" />
          </svg>
          Next.js
        </span>
        <span className="tech-logo tech-logo-node" aria-label="Node.js">
          <svg viewBox="0 0 64 64" role="img">
            <path d="M32 5 55 18.5v27L32 59 9 45.5v-27L32 5Z" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M21 43V22h5.4l11.2 13.6V22H43v21h-5.4L26.4 29.5V43H21Z" fill="currentColor" />
          </svg>
          Node.js
        </span>
        <span className="tech-logo tech-logo-mongo" aria-label="MongoDB">
          <svg viewBox="0 0 64 64" role="img">
            <path d="M33.1 4C21.8 14.6 18 24.5 20.5 36.2c1.6 7.5 6.2 13.2 10.3 16.6l1.1 7.2 3.2-7.1c5.6-4.4 9.1-10.6 9.2-17.9C44.5 24.7 39.3 14.7 33.1 4Z" fill="currentColor" />
            <path d="M32.5 12c.2 12.4.2 24.8-.6 37.2" fill="none" stroke="#071114" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
          </svg>
          MongoDB
        </span>
        <span className="tech-logo tech-logo-postgres" aria-label="PostgreSQL">
          <svg viewBox="0 0 64 64" role="img">
            <ellipse cx="32" cy="15" rx="20" ry="8" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M12 15v28c0 4.4 9 8 20 8s20-3.6 20-8V15" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M12 29c0 4.4 9 8 20 8s20-3.6 20-8" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M24 20c2.8 2.3 4.6 5.6 4.6 9.5 0 6-3.5 9.6-8.2 12.8" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
          </svg>
          PostgreSQL
        </span>
      </div>
      <div className="cube cube-one">
        <span className="face front" />
        <span className="face back" />
        <span className="face right" />
        <span className="face left" />
        <span className="face top" />
        <span className="face bottom" />
      </div>
      <div className="cube cube-two">
        <span className="face front" />
        <span className="face back" />
        <span className="face right" />
        <span className="face left" />
        <span className="face top" />
        <span className="face bottom" />
      </div>
      <div className="ring ring-one" />
      <div className="ring ring-two" />
    </div>
  );
}
