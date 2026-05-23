// src/components/Card.jsx

const SUIT_SYMBOLS = {
  hearts:   '♥',
  spades:   '♠',
  diamonds: '♦',
  clubs:    '♣',
};

const SUIT_COLORS = {
  hearts:   '#e63946',
  spades:   '#f1f1f1',
  diamonds: '#e63946',
  clubs:    '#f1f1f1',
};

export default function Card({ card, faceDown = false }) {
  if (!card) {
    return (
      <div className="card card-empty">
        <span>EMPTY</span>
      </div>
    );
  }

  if (faceDown) {
    return (
      <div className="card card-facedown">
        <div className="card-back-pattern" />
      </div>
    );
  }

  if (card.isJoker) {
    const isRed = card.suit === 'red';
    return (
      <div className="card card-joker" style={{ color: isRed ? '#e63946' : '#f1f1f1' }}>
        <div className="card-corner top-left">
          <span className="card-value">★</span>
        </div>
        <div className="card-center joker-center">
          <span className="joker-label">JOKER</span>
          <span className="joker-star">★</span>
        </div>
        <div className="card-corner bottom-right rotated">
          <span className="card-value">★</span>
        </div>
      </div>
    );
  }

  const symbol = SUIT_SYMBOLS[card.suit];
  const color  = SUIT_COLORS[card.suit];

  return (
    <div className="card" style={{ color }}>
      <div className="card-corner top-left">
        <span className="card-value">{card.value}</span>
        <span className="card-suit-small">{symbol}</span>
      </div>
      <div className="card-center">
        <span className="card-suit-large">{symbol}</span>
      </div>
      <div className="card-corner bottom-right rotated">
        <span className="card-value">{card.value}</span>
        <span className="card-suit-small">{symbol}</span>
      </div>
    </div>
  );
}
