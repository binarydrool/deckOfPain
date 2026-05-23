// src/utils/gameLogic.js

const CARD_VALUES = {
  '2': 2, '3': 3, '4': 4, '5': 5, '6': 6,
  '7': 7, '8': 8, '9': 9, '10': 10,
  'J': 11, 'Q': 12, 'K': 13, 'A': null
};

const SUIT_EXERCISES = {
  hearts:   'sit-ups',
  spades:   'lunges',
  diamonds: 'push-ups',
  clubs:    'squats',
};

const ACE_EXERCISES = {
  hearts:   'plank',
  spades:   'burpees',
  diamonds: 'plank',
  clubs:    'burpees',
};

export function resolveRound(card1, card2) {
  // Either card is a joker = rest round
  if (card1.isJoker || card2.isJoker) {
    return { type: 'rest', reps: null, exercise: null, label: '30-second rest' };
  }

  // Card2 is an Ace = wildcard
  if (card2.value === 'A') {
    const exercise = ACE_EXERCISES[card2.suit];
    return { type: 'ace', reps: 60, exercise, label: `60-second ${exercise}` };
  }

  // Card1 is an Ace — treat as 14 for rep calculation
  const val1 = card1.value === 'A' ? 14 : CARD_VALUES[card1.value];
  const val2 = CARD_VALUES[card2.value];
  const reps = val1 + val2;
  const exercise = SUIT_EXERCISES[card2.suit];

  return { type: 'normal', reps, exercise, label: `${reps} ${exercise}` };
}

export function getCardNumericValue(card) {
  if (card.isJoker) return null;
  if (card.value === 'A') return 14;
  return CARD_VALUES[card.value];
}
