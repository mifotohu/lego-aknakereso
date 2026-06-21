
import React, { useState, useEffect, useCallback } from 'react';
import { CellData, CellState, GameStatus, Difficulty } from '../types';
import { DIFFICULTIES } from '../constants';

export const useGame = () => {
  const [difficulty, setDifficulty] = useState<Difficulty>(DIFFICULTIES.EASY);
  const [board, setBoard] = useState<CellData[][]>([]);
  const [gameStatus, setGameStatus] = useState<GameStatus>(GameStatus.READY);
  const [mineCount, setMineCount] = useState(difficulty.mines);
  const [time, setTime] = useState(0);

  const createEmptyBoard = useCallback((d: Difficulty): CellData[][] => {
    return Array.from({ length: d.rows }, (_, y) =>
      Array.from({ length: d.cols }, (_, x) => ({
        x,
        y,
        hasMine: false,
        state: CellState.HIDDEN,
        adjacentMines: 0,
      }))
    );
  }, []);

  const resetGame = useCallback((newDifficulty?: Difficulty) => {
    const d = newDifficulty || difficulty;
    if (newDifficulty) {
      setDifficulty(newDifficulty);
    }
    setGameStatus(GameStatus.READY);
    setBoard(createEmptyBoard(d));
    setMineCount(d.mines);
    setTime(0);
  }, [difficulty, createEmptyBoard]);

  useEffect(() => {
    resetGame(difficulty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let timer: number;
    if (gameStatus === GameStatus.PLAYING) {
      timer = window.setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }
    return () => {
      clearInterval(timer);
    };
  }, [gameStatus]);

  const placeMines = (clickedX: number, clickedY: number) => {
    let minesPlaced = 0;
    const newBoard = board.map(row => row.map(cell => ({ ...cell })));
    
    while (minesPlaced < difficulty.mines) {
      const x = Math.floor(Math.random() * difficulty.cols);
      const y = Math.floor(Math.random() * difficulty.rows);

      if (!newBoard[y][x].hasMine && (x !== clickedX || y !== clickedY)) {
        newBoard[y][x].hasMine = true;
        minesPlaced++;
      }
    }
    return newBoard;
  };

  const calculateAdjacentMines = (b: CellData[][]) => {
    const newBoard = b.map(row => row.map(cell => ({ ...cell })));
    for (let y = 0; y < difficulty.rows; y++) {
      for (let x = 0; x < difficulty.cols; x++) {
        if (!newBoard[y][x].hasMine) {
          let count = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx;
              const ny = y + dy;
              if (ny >= 0 && ny < difficulty.rows && nx >= 0 && nx < difficulty.cols && newBoard[ny][nx].hasMine) {
                count++;
              }
            }
          }
          newBoard[y][x].adjacentMines = count;
        }
      }
    }
    return newBoard;
  };

  const revealEmptyCells = (x: number, y: number, b: CellData[][]): CellData[][] => {
    const newBoard = b.map(row => row.map(cell => ({ ...cell })));
    const stack: [number, number][] = [[x, y]];

    while (stack.length > 0) {
      const [curX, curY] = stack.pop()!;
      
      if (curY < 0 || curY >= difficulty.rows || curX < 0 || curX >= difficulty.cols || newBoard[curY][curX].state === CellState.REVEALED) {
        continue;
      }
      
      newBoard[curY][curX].state = CellState.REVEALED;

      if (newBoard[curY][curX].adjacentMines === 0) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
              if (dx !== 0 || dy !== 0) {
                stack.push([curX + dx, curY + dy]);
              }
          }
        }
      }
    }
    return newBoard;
  };
  
  const checkWinCondition = (b: CellData[][]) => {
    const revealedCount = b.flat().filter(cell => cell.state === CellState.REVEALED).length;
    const totalSafeCells = difficulty.rows * difficulty.cols - difficulty.mines;
    if (revealedCount === totalSafeCells) {
      setGameStatus(GameStatus.WON);
      const finalBoard = b.map(row => row.map(cell => cell.hasMine ? { ...cell, state: CellState.FLAGGED } : cell));
      setBoard(finalBoard);
    }
  };

  const handleCellClick = (cell: CellData) => {
    if (gameStatus === GameStatus.WON || gameStatus === GameStatus.LOST) return;
    if (cell.state === CellState.FLAGGED || cell.state === CellState.REVEALED) return;

    let currentBoard = board;

    if (gameStatus === GameStatus.READY) {
      setGameStatus(GameStatus.PLAYING);
      let boardWithMines = placeMines(cell.x, cell.y);
      currentBoard = calculateAdjacentMines(boardWithMines);
    }

    if (currentBoard[cell.y][cell.x].hasMine) {
      setGameStatus(GameStatus.LOST);
      const finalBoard = currentBoard.map(row => row.map(c => c.hasMine ? { ...c, state: CellState.REVEALED } : c));
      setBoard(finalBoard);
      return;
    }

    let newBoard;
    if (currentBoard[cell.y][cell.x].adjacentMines === 0) {
      newBoard = revealEmptyCells(cell.x, cell.y, currentBoard);
    } else {
      newBoard = currentBoard.map(row => row.map(c => (c.x === cell.x && c.y === cell.y) ? { ...c, state: CellState.REVEALED } : c));
    }
    
    setBoard(newBoard);
    checkWinCondition(newBoard);
  };

  const handleCellContextMenu = (e: React.MouseEvent, cell: CellData) => {
    e.preventDefault();
    if (gameStatus === GameStatus.WON || gameStatus === GameStatus.LOST) return;
    if (gameStatus === GameStatus.READY) setGameStatus(GameStatus.PLAYING);

    const newBoard = board.map(row => [...row]);
    const currentCell = newBoard[cell.y][cell.x];

    if (currentCell.state === CellState.REVEALED) return;

    if (currentCell.state === CellState.HIDDEN) {
      if (mineCount > 0) {
        newBoard[cell.y][cell.x] = { ...currentCell, state: CellState.FLAGGED };
        setMineCount(prev => prev - 1);
      }
    } else if (currentCell.state === CellState.FLAGGED) {
      newBoard[cell.y][cell.x] = { ...currentCell, state: CellState.HIDDEN };
      setMineCount(prev => prev + 1);
    }
    
    setBoard(newBoard);
  };

  return {
    board,
    gameStatus,
    mineCount,
    time,
    difficulty,
    handleCellClick,
    handleCellContextMenu,
    resetGame,
    setDifficulty: (d: Difficulty) => resetGame(d),
  };
};