
import React from 'react';
import { CellData, CellState } from '../types';
import { LegoMinifigureIcon, LegoFlagIcon } from './icons';

interface CellProps {
  data: CellData;
  onClick: (cell: CellData) => void;
  onContextMenu: (e: React.MouseEvent, cell: CellData) => void;
}

const NUMBER_COLORS = [
  '',
  'text-blue-600',
  'text-green-600',
  'text-red-600',
  'text-purple-800',
  'text-orange-600',
  'text-cyan-500',
  'text-black',
  'text-gray-500',
];

const CellComponent: React.FC<CellProps> = ({ data, onClick, onContextMenu }) => {
  const { state, hasMine, adjacentMines } = data;

  const renderContent = () => {
    if (state === CellState.FLAGGED) {
      return <LegoFlagIcon className="w-full h-full p-1" />;
    }
    if (state === CellState.REVEALED) {
      if (hasMine) {
        return <LegoMinifigureIcon className="w-full h-full p-1" />;
      }
      if (adjacentMines > 0) {
        return <span className={`font-bold text-xl ${NUMBER_COLORS[adjacentMines]}`}>{adjacentMines}</span>;
      }
    }
    return null;
  };

  const getCellStyles = () => {
    if (state === CellState.REVEALED) {
      return `bg-gray-200 border-gray-400 ${hasMine ? 'bg-red-400' : ''}`;
    }
    return 'bg-blue-500 hover:bg-blue-600 border-blue-700 border-b-4 border-r-4 active:border-b-2 active:border-r-2';
  };

  return (
    <div
      className={`w-8 h-8 md:w-10 md:h-10 flex items-center justify-center select-none cursor-pointer transition-all duration-75 ${getCellStyles()}`}
      onClick={() => onClick(data)}
      onContextMenu={(e) => onContextMenu(e, data)}
    >
      {renderContent()}
    </div>
  );
};

export const Cell = React.memo(CellComponent);
