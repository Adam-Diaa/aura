import { REWARDS } from '../config.js';

export default function Reward({ points }) {
  const r = REWARDS.find((x) => points >= x.min);
  return (
    <div className="reward">
      <span className="pop" aria-hidden="true">{r.icon}</span>
      <strong>{r.label}</strong>
    </div>
  );
}
