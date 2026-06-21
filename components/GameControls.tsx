
import React, { useMemo } from 'react';
import { GameStatus, Difficulty } from '../types';
import { DIFFICULTIES } from '../constants';
import { HappyFaceIcon, WorriedFaceIcon, CoolFaceIcon, DeadFaceIcon } from './icons';

interface GameControlsProps {
  status: GameStatus;
  mineCount: number;
  time: number;
  onReset: () => void;
  onDifficultyChange: (difficulty: Difficulty) => void;
  currentDifficulty: Difficulty;
}

const DigitalDisplay: React.FC<{ value: number }> = ({ value }) => (
  <div className="bg-red-700 text-yellow-300 font-mono text-3xl md:text-4xl px-2 py-1 rounded border-2 border-red-900 shadow-inner">
    {String(value).padStart(3, '0')}
  </div>
);

export const GameControls: React.FC<GameControlsProps> = ({
  status,
  mineCount,
  time,
  onReset,
  onDifficultyChange,
  currentDifficulty,
}) => {
  const faceIcon = useMemo(() => {
    switch (status) {
      case GameStatus.PLAYING:
        return <WorriedFaceIcon className="w-12 h-12 md:w-16 md:h-16" />;
      case GameStatus.WON:
        return <CoolFaceIcon className="w-12 h-12 md:w-16 md:h-16" />;
      case GameStatus.LOST:
        return <DeadFaceIcon className="w-12 h-12 md:w-16 md:h-16" />;
      default:
        return <HappyFaceIcon className="w-12 h-12 md:w-16 md:h-16" />;
    }
  }, [status]);

  return (
    <div className="w-full max-w-4xl mx-auto mb-4">
      <div className="bg-gray-300 p-2 md:p-4 rounded-lg border-4 border-gray-500 shadow-lg flex justify-between items-center">
        <DigitalDisplay value={mineCount} />
        <button
          onClick={onReset}
          className="bg-gray-400 p-1 rounded-md border-2 border-gray-600 active:border-gray-500 transform active:translate-y-px"
        >
          {faceIcon}
        </button>
        <DigitalDisplay value={time} />
      </div>
      <div className="mt-4 flex justify-center space-x-2 md:space-x-4">
        {Object.values(DIFFICULTIES).map((d) => (
          <button
            key={d.name}
            onClick={() => onDifficultyChange(d)}
            className={`font-lilita px-4 py-2 rounded-lg text-white shadow-md transition-transform transform hover:scale-105 active:scale-95
              ${currentDifficulty.name === d.name ? 'bg-red-600' : 'bg-blue-600 hover:bg-blue-700'}
            `}
          >
            {d.name}
          </button>
        ))}
      </div>
    </div>
  );
};
