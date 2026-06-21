
import React from 'react';
import { useGame } from './hooks/useGame';
import { Board } from './components/Board';
import { GameControls } from './components/GameControls';
import { Modal } from './components/Modal';
import { GameStatus } from './types';
import { LegoMinifigureIcon } from './components/icons';

const App: React.FC = () => {
  const {
    board,
    gameStatus,
    mineCount,
    time,
    difficulty,
    handleCellClick,
    handleCellContextMenu,
    resetGame,
    setDifficulty,
  } = useGame();

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4">
      <header className="mb-6 text-center">
        <div className="flex items-center justify-center gap-4">
          <LegoMinifigureIcon className="w-12 h-12 md:w-16 md:h-16" />
          <h1 className="font-luckiest text-5xl md:text-7xl text-red-600" style={{ textShadow: '3px 3px 0 #ffffff, -1px -1px 0 #ffffff, 1px -1px 0 #ffffff, -1px 1px 0 #ffffff, 1px 1px 0 #ffffff' }}>
            Lego Aknakereső
          </h1>
           <LegoMinifigureIcon className="w-12 h-12 md:w-16 md:h-16" />
        </div>
      </header>
      
      <main className="flex flex-col items-center">
        <GameControls
          status={gameStatus}
          mineCount={mineCount}
          time={time}
          onReset={resetGame}
          currentDifficulty={difficulty}
          onDifficultyChange={setDifficulty}
        />
        <Board
          board={board}
          onCellClick={handleCellClick}
          onCellContextMenu={handleCellContextMenu}
        />
      </main>

      {(gameStatus === GameStatus.WON || gameStatus === GameStatus.LOST) && (
        <Modal
          title={gameStatus === GameStatus.WON ? 'Győzelem!' : 'Vesztettél!'}
          onClose={resetGame}
          gameStatus={gameStatus === GameStatus.WON ? 'WON' : 'LOST'}
          time={time}
        >
          {gameStatus === GameStatus.WON
            ? `Gratulálunk! Megtaláltad az összes kockát ${time} másodperc alatt!`
            : 'Hoppá! Ráléptél egy Legóra. Próbáld újra!'}
        </Modal>
      )}

      <footer className="mt-8 text-center text-gray-700">
        <p>Készítette egy AI, a Lego és a klasszikus Aknakereső iránti szeretettel.</p>
      </footer>
    </div>
  );
};

export default App;
