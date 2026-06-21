import React, { useState } from 'react';

// Use localStorage directly for the sake of simplicity and no AI need
const STORAGE_KEY = 'lego_minesweeper_scores';

interface Score {
  name: string;
  time: number;
}

export const useScore = () => {
  const [scores, setScores] = useState<Score[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const addScore = (name: string, time: number) => {
    const newScores = [...scores, { name, time }].sort((a, b) => a.time - b.time).slice(0, 5);
    setScores(newScores);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newScores));
  };

  return { scores, addScore };
};
