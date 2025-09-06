
import React from 'react';
import type { Player } from '../types';

interface GameOverScreenProps {
  winner: Player | null;
  playAgain: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({ winner, playAgain }) => {
  return (
    <div className="w-full max-w-md bg-black/30 backdrop-blur-sm rounded-lg shadow-2xl p-8 border border-yellow-600/30 text-center animate-fade-in">
      <h2 className="font-cinzel text-4xl font-bold text-yellow-400 mb-4">Game Over</h2>
      {winner ? (
        <p className="text-2xl text-white mb-8">
          <span className="font-bold text-yellow-300">{winner.name}</span> is the survivor!
        </p>
      ) : (
        <p className="text-2xl text-white mb-8">
          There are no survivors.
        </p>
      )}
      <button
        onClick={playAgain}
        className="w-full bg-blue-700 hover:bg-blue-600 text-white font-cinzel font-bold text-xl py-3 rounded-lg transition-all duration-300 shadow-lg transform hover:scale-105"
      >
        Play Again
      </button>
    </div>
  );
};

export default GameOverScreen;
