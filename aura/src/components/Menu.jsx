export default function Menu({ go, isDemo }) {
  const items = [
    ['game', 'Start Game', 'Find the fibrosis🚨'],
    ['research', 'Read the Research', 'Summary and paper'],
    ['leaderboard', 'Leaderboard', 'Scores and rewards'],
   
  ];
  return (
    <div className="center">
      <h1>Aura</h1>
      <p className="muted">We locate hidden ventricular fibrosis from surface before anything happens.</p>
      {isDemo && <p className="banner">AURA game</p>}
      <div className="menu">
        {items.map(([k, t, d], i) => (
          <button key={k} className={`card ${k === 'game' ? 'primary' : ''}`} onClick={() => go(k)}>
            <strong>{t}</strong><span>{d}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
