// src/App.jsx

import { useState, useEffect, useCallback } from 'react';
import { buildDeck } from './data/deck';
import { resolveRound } from './utils/gameLogic';
import CardPile from './components/CardPile';
import ExerciseDisplay from './components/ExerciseDisplay';
import Timer from './components/Timer';
import Scoreboard from './components/Scoreboard';

export default function App() {
  const [deck,       setDeck]       = useState([]);
  const [graveyard,  setGraveyard]  = useState([]);
  const [activeCard, setActiveCard] = useState(null);
  const [result,     setResult]     = useState(null);
  const [showTimer,  setShowTimer]  = useState(false);
  const [timerType,  setTimerType]  = useState(null); // 'ace' | 'rest'
  const [gameOver,   setGameOver]   = useState(false);
  const [log,        setLog]        = useState([]);

  useEffect(() => {
    setDeck(buildDeck());
  }, []);

  const drawCards = useCallback(() => {
    if (showTimer || gameOver) return;
    if (deck.length < 2) {
      setGameOver(true);
      return;
    }

    const newDeck = [...deck];
    const card1   = newDeck.pop();
    const card2   = newDeck.pop();

    setDeck(newDeck);
    setGraveyard(prev => [...prev, card1]);
    setActiveCard(card2);

    const round = resolveRound(card1, card2);
    setResult(round);

    // Add to log
    if (round.type === 'normal') {
      setLog(prev => [...prev, { exercise: round.exercise, reps: round.reps }]);
    } else if (round.type === 'ace') {
      setLog(prev => [...prev, { exercise: round.exercise, reps: 60 }]);
    } else if (round.type === 'rest') {
      setLog(prev => [...prev, { exercise: 'rest', reps: 30 }]);
    }

    // Trigger timer for ace or rest
    if (round.type === 'ace') {
      setTimerType('ace');
      setShowTimer(true);
    } else if (round.type === 'rest') {
      setTimerType('rest');
      setShowTimer(true);
    }
  }, [deck, showTimer, gameOver]);

  // Spacebar
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        drawCards();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawCards]);

  function handleTimerComplete() {
    setShowTimer(false);
    setTimerType(null);
  }

  function restartGame() {
    setDeck(buildDeck());
    setGraveyard([]);
    setActiveCard(null);
    setResult(null);
    setShowTimer(false);
    setTimerType(null);
    setGameOver(false);
    setLog([]);
  }

  const graveyardTop = graveyard.length > 0 ? graveyard[graveyard.length - 1] : null;

  return (
    <div className="app">
      <h1 className="app-title">DECK OF PAIN</h1>

      <div className="table">
        <CardPile
          label="GRAVEYARD"
          card={graveyardTop}
          faceDown={false}
          isEmpty={graveyard.length === 0}
        />
        <CardPile
          label="DECK"
          card={activeCard}
          faceDown={deck.length > 0 && !activeCard}
          isEmpty={deck.length === 0 && !activeCard}
          remainingCount={deck.length}
        />
      </div>

      <ExerciseDisplay result={result} />

      {!gameOver && (
        <button className="deal-btn" onClick={drawCards} disabled={showTimer}>
          DEAL CARDS
        </button>
      )}

      {gameOver && (
        <div className="game-over">
          <p>DECK COMPLETE</p>
          <button className="restart-btn" onClick={restartGame}>RESHUFFLE</button>
        </div>
      )}

      <Scoreboard log={log} />

      {showTimer && (
        <Timer
          type={timerType}
          exercise={result?.exercise}
          onComplete={handleTimerComplete}
        />
      )}
    </div>
  );
}
