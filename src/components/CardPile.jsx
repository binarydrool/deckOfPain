// src/components/CardPile.jsx

import Card from './Card';

export default function CardPile({ label, card, faceDown = false, isEmpty = false, remainingCount = null }) {
  return (
    <div className="pile-wrapper">
      <div className="pile-label-top">{label}</div>
      <div className="pile-slot">
        {isEmpty && !card ? (
          <div className="card card-empty">
            <span>EMPTY</span>
          </div>
        ) : (
          <Card card={card} faceDown={faceDown} />
        )}
        {remainingCount !== null && (
          <div className="pile-count">{remainingCount} cards left</div>
        )}
      </div>
    </div>
  );
}
