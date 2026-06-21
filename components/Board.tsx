
import React from 'react';
import { CellData } from '../types';
import { Cell } from './Cell';

interface BoardProps {
  board: CellData[][];
  onCellClick: (cell: CellData) => void;
  onCellContextMenu: (e: React.MouseEvent, cell: CellData) => void;
}

export const Board: React.FC<BoardProps> = ({ board, onCellClick, onCellContextMenu }) => {
  return (
    <div className="bg-blue-400 p-2 md:p-4 border-4 border-blue-800 rounded-lg shadow-lg inline-block">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${board[0]?.length || 10}, min-content)` }}>
        {board.map((row, y) =>
          row.map((cellData, x) => (
            <Cell
              key={`${y}-${x}`}
              data={cellData}
              onClick={onCellClick}
              onContextMenu={onCellContextMenu}
            />
          ))
        )}
      </div>
    </div>
  );
};
