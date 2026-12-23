import { useEffect, useState } from 'react';
import Splash from './components/Splash.jsx';
import Menu from './components/Menu.jsx';
import Research from './components/Research.jsx';
import Leaderboard from './components/Leaderboard.jsx';
import Game from './components/Game.jsx';
import { loadData } from './data/loadData.js';

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [data, setData] = useState(null);
  const [rank, setRank] = useState(null);
  useEffect(() => { loadData().then(setData); }, []);

  if (screen === 'splash') return <Splash onDone={() => setScreen('menu')} />;
  if (!data) return <div className="center muted">Loading...</div>;

  const menu = () => setScreen('menu');
  if (screen === 'research') return <Research research={data.research} onBack={menu} />;
  if (screen === 'leaderboard') return <Leaderboard highlightRank={rank} onBack={menu} />;
  if (screen === 'game') {
    if (!data.cases.length || !data.regions.length) return (
      <div className="center"><p>No cases or regions loaded. Fill src/data/researchData.js.</p>
        <button className="link" onClick={menu}>Back</button></div>);
    return <Game data={data} onExit={menu} onBoard={(r) => { setRank(r); setScreen('leaderboard'); }} />;
  }
  return <Menu go={setScreen} isDemo={data.isDemo} />;
}
