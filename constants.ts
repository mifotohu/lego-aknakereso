
import type { Difficulty } from './types';

export const DIFFICULTIES: { [key: string]: Difficulty } = {
  EASY: { name: 'Könnyű', rows: 9, cols: 9, mines: 10 },
  MEDIUM: { name: 'Közepes', rows: 16, cols: 16, mines: 40 },
  HARD: { name: 'Nehéz', rows: 16, cols: 30, mines: 99 },
};
