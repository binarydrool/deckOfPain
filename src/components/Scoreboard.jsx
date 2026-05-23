// src/components/Scoreboard.jsx

const EXERCISE_ORDER = ['sit-ups', 'lunges', 'push-ups', 'squats', 'plank', 'burpees'];

const LABELS = {
  'sit-ups':  'SIT-UPS',
  'lunges':   'LUNGES',
  'push-ups': 'PUSH-UPS',
  'squats':   'SQUATS',
  'plank':    'PLANK (secs)',
  'burpees':  'BURPEES (secs)',
};

export default function Scoreboard({ log }) {
  if (!log || log.length === 0) {
    return (
      <div className="scoreboard scoreboard-empty">
        <span>SCOREBOARD</span>
      </div>
    );
  }

  // Tally up totals
  const totals = {};
  for (const entry of log) {
    if (!totals[entry.exercise]) totals[entry.exercise] = 0;
    totals[entry.exercise] += entry.reps;
  }

  const exercises = EXERCISE_ORDER.filter(e => totals[e]);

  return (
    <div className="scoreboard">
      <div className="scoreboard-title">SCOREBOARD</div>
      <div className="scoreboard-grid">
        {exercises.map(ex => (
          <div key={ex} className="scoreboard-row">
            <span className="scoreboard-name">{LABELS[ex]}</span>
            <span className="scoreboard-reps">{totals[ex]}</span>
          </div>
        ))}
      </div>
      <div className="scoreboard-log">
        {log.map((entry, i) => (
          <div key={i} className="scoreboard-log-entry">
            {i + 1}. {entry.reps} {entry.exercise}
          </div>
        ))}
      </div>
    </div>
  );
}
