import { useEffect, useState } from 'react';

export default function Preloader() {
  const [phase, setPhase] = useState('visible'); // visible -> fading -> done

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setPhase('fading'), 650);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1100);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      className={`preloader ${phase === 'fading' ? 'preloader--fading' : ''}`}
      role="status"
      aria-label="Loading The ByteHub"
    >
      <div className="preloader-core">
        <span className="preloader-ring preloader-ring--outer" aria-hidden="true" />
        <span className="preloader-ring preloader-ring--inner" aria-hidden="true" />
        <img
          src="/bytehub-logo.png"
          alt="The ByteHub"
          className="preloader-logo"
          draggable="false"
        />
      </div>
      <div className="preloader-bar" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
