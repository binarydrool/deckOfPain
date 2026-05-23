// src/data/deck.js

const SUITS = ['hearts', 'spades', 'diamonds', 'clubs'];
const VALUES = ['2','3','4','5','6','7','8','9','10','J','Q','K','A'];

export function buildDeck() {
  const deck = [];

  for (const suit of SUITS) {
    for (const value of VALUES) {
      deck.push({ suit, value, isJoker: false });
    }
  }

  deck.push({ suit: 'red',   value: 'JOKER', isJoker: true });
  deck.push({ suit: 'black', value: 'JOKER', isJoker: true });

  return shuffle(deck);
}

function shuffle(deck) {
  const arr = [...deck];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
