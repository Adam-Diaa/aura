import { useEffect } from 'react';
import { TEAM, SPLASH_MS } from '../config.js';

export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, SPLASH_MS);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className="center splash">
      <img src={TEAM.logo} alt="" className="logo beat" />
     {TEAM.name && <h1>{TEAM.name}</h1>}
      {TEAM.tagline && <p className="muted">{TEAM.tagline}</p>}
      <svg className="ecg" viewBox="0 0 400 60" aria-hidden="true">
        <path d="M0 30h120l12-22 16 44 14-30 10 8h228" pathLength="1" />
      </svg>
    </div>
  );
}
