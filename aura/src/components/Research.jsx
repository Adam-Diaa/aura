export default function Research({ research, onBack }) {
  const paras = (research.summary || '').split(/\n\s*\n/).filter(Boolean);
  return (
    <div className="page">
      <button className="link" onClick={onBack}>Back to menu</button>
      <h2>{research.title || 'Research title not set'}</h2>
      {paras.length ? paras.map((p, i) => <p key={i}>{p}</p>)
        : <p className="muted">Add the summary in src/data/researchData.js.</p>}
      {research.paperUrl
        ? <a className="btn" href={research.paperUrl} target="_blank" rel="noreferrer">Open the full paper</a>
        : <p className="muted">Paper link not set yet.</p>}
    </div>
  );
}
