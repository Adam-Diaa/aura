import { useEffect, useRef, useState } from 'react';
import HeartScene from './HeartScene.jsx';
import Reward from './Reward.jsx';
import { addScore, signIn } from '../services/leaderboard.js';

const fieldStyle = { background: 'var(--panel)', border: '1px solid var(--line)', borderRadius: 8, color: 'var(--text)', padding: '.7rem 1rem', font: 'inherit', width: 'min(320px, 100%)' };

// ---- Game settings ----
const TOTAL_TARGETS = 10;       // white points per game (shown one after another)
const SHOW_MS = 600;           // how long each point stays (milliseconds)
const GAP_MS = 400;             // pause between points
const POINTS_PER_HIT = 10;      // points for each point you hit
const ONLY_FACING_CAMERA = true; // true = points appear only on the side you are looking at

export default function Game({ onExit, onBoard }) {
  const [stage, setStage] = useState('name'); // name | ready | play | result
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [welcome, setWelcome] = useState('');
  const [pickKey, setPickKey] = useState(null); // changes = scene picks a new random point
  const [target, setTarget] = useState(null);   // the white point on screen right now
  const [shown, setShown] = useState(0);
  const [hits, setHits] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [res, setRes] = useState(null);
  const timer = useRef(null);
  const live = useRef(false);      // is a point on screen and still shootable?
  const shownRef = useRef(0);
  const hitsRef = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const spawn = () => {
    shownRef.current += 1; setShown(shownRef.current);
    setPickKey((k) => (k || 0) + 1);
  };

  const finish = async () => {
    const points = hitsRef.current * POINTS_PER_HIT;
    const { rank, total, plays } = await addScore({ name, points });
    setRes({ hits: hitsRef.current, points, rank, total, plays });
    setStage('result');
  };

  // Called when a point is hit or when its time is up.
  const endTarget = () => {
    live.current = false; setTarget(null);
    if (shownRef.current >= TOTAL_TARGETS) finish();
    else timer.current = setTimeout(spawn, GAP_MS);
  };

  // The scene found a random spot: show the point for SHOW_MS.
  const onTarget = (p) => {
    live.current = true; setTarget(p);
    timer.current = setTimeout(() => { setFeedback('Missed'); endTarget(); }, SHOW_MS);
  };

  const onHit = () => {
    if (!live.current) return;
    clearTimeout(timer.current);
    hitsRef.current += 1; setHits(hitsRef.current);
    setFeedback(`Hit! +${POINTS_PER_HIT}`);
    endTarget();
  };

  const startGame = () => {
    clearTimeout(timer.current);
    shownRef.current = 0; hitsRef.current = 0; live.current = false;
    setShown(0); setHits(0); setTarget(null); setFeedback(''); setRes(null);
    setStage('play');
    timer.current = setTimeout(spawn, 600);
  };

  const quit = () => {
    clearTimeout(timer.current); live.current = false; setTarget(null); setStage('ready');
  };

  // New name: creates the account. Existing name: needs the same password.
  const start = async () => {
    const n = name.trim();
    if (!n || !password) return;
    const r = await signIn(n, password);
    if (!r.ok) { setNameError('Wrong password for this name, or the name is already taken.'); return; }
    setName(r.name); setPassword(''); setNameError('');
    setWelcome(r.created ? 'Player created.' : `Welcome back. Your total so far: ${r.score} points.`);
    setStage('ready');
  };

  if (stage === 'name') return (
    <div className="center">
      <h2>Sign in or create a player</h2>
      <p className="muted">New name? Choose any password to create it. Returning? Enter the same name and password.</p>
      <input autoFocus maxLength={20} value={name} placeholder="Username" style={fieldStyle}
        onChange={(e) => { setName(e.target.value); setNameError(''); }}
        onKeyDown={(e) => e.key === 'Enter' && start()} />
      <input type="password" value={password} placeholder="Password" style={fieldStyle}
        onChange={(e) => { setPassword(e.target.value); setNameError(''); }}
        onKeyDown={(e) => e.key === 'Enter' && start()} />
      {nameError && <p className="banner">{nameError}</p>}
      <div className="row">
        <button className="link" onClick={onExit}>Back</button>
        <button className="btn" disabled={!name.trim() || !password} onClick={start}>Continue</button>
      </div>
    </div>
  );

  return (
    <div className="game">
      <div className="stage" style={{ cursor: stage === 'play' ? 'crosshair' : undefined }}>
        <HeartScene roundKey={pickKey} onTarget={onTarget} onHit={onHit}
          facingOnly={ONLY_FACING_CAMERA} target={target} />
      </div>
      <aside className="panel">
        <p className="muted">Player: {name}</p>

        {stage === 'ready' && (<>
          {welcome && <p className="chosen">{welcome}</p>}
          <h2>Ready to aim?</h2>
          <p>{TOTAL_TARGETS} white points will appear on the heart, one after another. Each stays for {SHOW_MS / 1000} seconds. Click a point to shoot it. Each hit gives {POINTS_PER_HIT} points. You can drag to rotate the heart and scroll to zoom.</p>
          <button className="btn" onClick={startGame}>Start</button>
        </>)}

        {stage === 'play' && (<>
          <h2>Shoot the points</h2>
          <p>Point {Math.min(shown, TOTAL_TARGETS)} of {TOTAL_TARGETS}</p>
          <p>Hits: {hits}. Points: {hits * POINTS_PER_HIT}</p>
          <p className="chosen">{feedback || '\u00a0'}</p>
          <button className="link" onClick={quit}>Quit game</button>
        </>)}

        {stage === 'result' && (<>
          <h2>{res.points} points</h2>
          <p>You hit {res.hits} of {TOTAL_TARGETS} points ({res.hits} x {POINTS_PER_HIT}).</p>
          <Reward points={res.points} />
          <p className="muted">Your total: {res.total} points over {res.plays} {res.plays === 1 ? 'game' : 'games'}. Local rank: #{res.rank}</p>
          <button className="btn" onClick={startGame}>Play again</button>
          <button className="link" onClick={() => onBoard(res.rank)}>View leaderboard</button>
        </>)}
      </aside>
    </div>
  );
}
