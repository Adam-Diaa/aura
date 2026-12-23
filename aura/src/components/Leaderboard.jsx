import { useEffect, useState } from 'react';
import { getScores } from '../services/leaderboard.js';

export default function Leaderboard({ onBack, highlightRank }) {
  const [rows, setRows] = useState([]);
  useEffect(() => { getScores().then(setRows); }, []);
  return (
    <div className="page">
      <button className="link" onClick={onBack}>Back</button>
      <h2>Leaderboard</h2>
      <p className="muted">Scores from this browser only.</p>
      {rows.length === 0 ? <p>No scores yet. Play a round to be the first.</p> : (
        <table>
          <thead><tr><th>Rank</th><th>Player</th><th>Score</th></tr></thead>
          <tbody>
            {rows.slice(0, 20).map((r, i) => (
              <tr key={r.id} className={i + 1 === highlightRank ? 'me' : ''}>
                <td>{i + 1}</td><td>{r.name}</td><td>{r.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
