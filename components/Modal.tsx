
import React, { useState } from 'react';
import { useScore } from '../hooks/useScore';

interface ModalProps {
  title: string;
  onClose: () => void;
  time?: number;
  gameStatus: 'WON' | 'LOST';
}

export const Modal: React.FC<React.PropsWithChildren<ModalProps>> = ({ title, onClose, time, gameStatus, children }) => {
  const [name, setName] = useState('');
  const { scores, addScore } = useScore();
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (name.trim() && time !== undefined) {
      addScore(name, time);
      setSaved(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
      <div className="bg-yellow-300 p-8 rounded-2xl shadow-2xl border-4 border-gray-800 text-center max-w-sm w-full mx-4">
        <h2 className="font-luckiest text-4xl text-gray-800 mb-4">{title}</h2>
        <div className="text-gray-700 mb-6">{children}</div>

        {gameStatus === 'WON' && !saved && time !== undefined && (
          <div className="mb-6">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Írd be a neved!"
              className="w-full p-2 rounded-lg border-2 border-gray-800 mb-2"
            />
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Mentés
            </button>
          </div>
        )}

        {scores.length > 0 && (
          <div className="text-left mb-6">
            <h3 className="font-luckiest text-xl mb-2">TOP 5:</h3>
            <ul>
              {scores.map((score, i) => (
                <li key={i}>{i + 1}. {score.name}: {score.time}mp</li>
              ))}
            </ul>
          </div>
        )}

        <button
          onClick={onClose}
          className="font-luckiest bg-red-600 text-white px-8 py-3 rounded-lg text-xl shadow-lg hover:bg-red-700 transition-transform transform hover:scale-105 active:scale-95"
        >
          Új Játék
        </button>
      </div>
    </div>
  );
};
