import { useState, useCallback } from 'react';

// Generate a 3x3 scramble manually (20 moves)
const MOVES = ['R', 'L', 'U', 'D', 'F', 'B'];
const MODIFIERS = ['', "'", '2'];

function generateScramble() {
  const scramble = [];
  let lastMove = '';
  let secondLastMove = '';

  for (let i = 0; i < 20; i++) {
    let move;
    do {
      move = MOVES[Math.floor(Math.random() * MOVES.length)];
    } while (
      move === lastMove ||
      (move === secondLastMove && isOpposite(move, lastMove))
    );

    const mod = MODIFIERS[Math.floor(Math.random() * MODIFIERS.length)];
    scramble.push(move + mod);
    secondLastMove = lastMove;
    lastMove = move;
  }

  return scramble.join(' ');
}

function isOpposite(a, b) {
  const opposites = { R: 'L', L: 'R', U: 'D', D: 'U', F: 'B', B: 'F' };
  return opposites[a] === b;
}

export function useScramble() {
  const [scramble, setScramble] = useState(() => generateScramble());
  const [loading, setLoading] = useState(false);

  const refreshScramble = useCallback(() => {
    setLoading(true);
    // Small delay for UX feedback
    setTimeout(() => {
      setScramble(generateScramble());
      setLoading(false);
    }, 150);
  }, []);

  return { scramble, loading, refreshScramble };
}
