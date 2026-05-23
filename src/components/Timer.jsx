// src/components/Timer.jsx

import { useState, useEffect } from 'react';

export default function Timer({ type, exercise, onComplete }) {
  const [phase, setPhase]     = useState(type === 'ace' ? 'prep' : 'go');
  const [seconds, setSeconds] = useState(type === 'ace' ? 3 : 30);

  useEffect(() => {
    if (seconds <= 0) {
      if (phase === 'prep') {
        setPhase('go');
        setSeconds(60);
      } else {
        playJingle();
        onComplete();
      }
      return;
    }
    const id = setTimeout(() => setSeconds(s => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds, phase]);

  function playJingle() {
    try {
      const ctx  = new (window.AudioContext || window.webkitAudioContext)();
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880,  ctx.currentTime);
      osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.15);
      osc.frequency.setValueAtTime(1320, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.4, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.8);
    } catch (e) {
      console.warn('Audio failed:', e);
    }
  }

  const isPrep    = phase === 'prep';
  const isRest    = type === 'rest';
  const boxColor  = isRest ? 'var(--red)' : 'var(--yellow)';
  const label     = isRest ? 'REST' : (isPrep ? 'GET READY' : 'GO');
  const subLabel  = isRest ? '30-second rest' : exercise?.toUpperCase();

  return (
    <div className="ace-timer-overlay">
      <div className="ace-timer-box" style={{ borderColor: boxColor }}>
        <div className="ace-timer-phase" style={{ color: boxColor }}>{label}</div>
        <div className="ace-timer-exercise">{subLabel}</div>
        <div
          className="ace-timer-countdown"
          style={{ color: isPrep ? 'var(--red)' : 'var(--white)', fontSize: '8rem' }}
        >
          {seconds}
        </div>
      </div>
    </div>
  );
}
