export default function ByteHubLogo({ size = 'md', showText = true, href = '#home', onClick }) {
  return (
    <a
      className={`bytehub-logo bytehub-logo--${size}`}
      href={href}
      onClick={onClick}
      aria-label="The ByteHub home"
    >
      <span className="bytehub-logo-icon">
        <img
          src="/bytehub-logo.png"
          alt="The ByteHub"
          className="bytehub-logo-img"
          draggable="false"
        />
      </span>
      {showText && (
        <span className="bytehub-logo-text">
          The <span>Byte</span>Hub
        </span>
      )}
    </a>
  );
}
