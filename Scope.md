# Card Workout App — Scope.md

## Stack
- Vite + React (no GitHub, no Vercel for now — local dev only)
- No TypeScript required
- Gym-brutalist visual style

---

## Deck Composition
- 52 standard cards + 2 Jokers = **54 cards total**
- 27 rounds of 2-card draws

---

## Card Values
| Card | Value |
|------|-------|
| 2–10 | Face value |
| Jack | 11 |
| Queen | 12 |
| King | 13 |
| Ace | Wildcard (see below) |
| Joker | Rest (see below) |

---

## Suits → Exercises
| Suit | Exercise |
|------|----------|
| ♥ Hearts | Sit-ups |
| ♠ Spades | Lunges |
| ♦ Diamonds | Push-ups |
| ♣ Clubs | Squats |

---

## Draw Mechanic
- **Spacebar** draws the next two cards from the shuffled deck
- Card 1 → moves to the **Graveyard pile** (left, face up)
- Card 2 → sits face up on top of the **Deck pile** (right)
- **Rep count = Card 1 value + Card 2 value**
- **Exercise = suit of Card 2**
- Text displayed below both piles: e.g. *"17 push-ups"*

---

## Special Cases

### Ace (Wildcard)
- Suit determines the exercise:
  - Ace of Hearts or Ace of Diamonds → **60-second Plank**
  - Ace of Clubs or Ace of Spades → **60-second Burpees**
- When an Ace is drawn as Card 2 (the active card):
  1. **3-second countdown** appears on screen (time to get into position)
  2. Followed immediately by a **60-second countdown timer**
  3. A **single audio jingle** plays when the 60 seconds ends
- If an Ace is Card 1 (graveyard), it still contributes its value? → **TBD: confirm if Ace = 14 or 1 when used as Card 1 in a non-wildcard round**

### Joker
- If **either or both** drawn cards is a Joker → **30-second rest**
- Drawing 2 Jokers does **not** double the rest — still 30 seconds
- No countdown timer for rest, just a visual indicator and a static 30s display
- No exercise text shown during rest

---

## UI Layout

### Initial State
- **Left pile (Graveyard):** Empty placeholder
- **Right pile (Deck):** Full deck, face down

### During Play
- **Left pile:** Most recently played Card 1, face up
- **Right pile:** Most recently played Card 2 face up, rest of deck face down beneath it
- **Text below piles:** Current exercise and rep count (e.g. *"17 push-ups"*)
- **Spacebar** to advance

### Ace Timer Overlay
- Full-screen or prominent overlay
- 3-second countdown ("Get ready... 3, 2, 1")
- Then 60-second countdown
- Single jingle on completion
- Spacebar disabled during timer

---

## Card Visual Design
- Each card displays: suit symbol, number or letter (2–10, J, Q, K, A)
- **Joker:** Black and red design, labeled "JOKER"
- Placeholder art for now; custom art to be swapped in later
- Cards styled to match gym-brutalist aesthetic (heavy type, stark contrast, rough texture feel)

---

## Audio
- One jingle/sound effect — plays at end of 60-second Ace timer
- No other audio

---

## No Rep Counter
- User counts reps themselves
- No session tracking or history needed for now

---

## Out of Scope (for now)
- GitHub / Vercel deployment
- Custom card art
- Mobile support
- Rep history / stats
- Any backend or data persistence
