
export enum CellState {
  HIDDEN,
  REVEALED,
  FLAGGED,
}

export interface CellData {
  state: CellState;
  hasMine: boolean;
  adjacentMines: number;
  x: number;
  y: number;
}

export enum GameStatus {
  READY,
  PLAYING,
  WON,
  LOST,
}

export interface Difficulty {
  name: string;
  rows: number;
  cols: number;
  mines: number;
}
