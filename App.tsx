
import React from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import GameScreen from './components/GameScreen';
import GameOverScreen from './components/GameOverScreen';
import { useGameState } from './hooks/useGameState';

const App: React.FC = () => {
  const {
    gameState,
    players,
    currentPlayer,
    message,
    winner,
    actions,
  } = useGameState();

  const renderContent = () => {
    switch (gameState.status) {
      case 'SETUP':
        return <WelcomeScreen addPlayer={actions.addPlayer} startGame={actions.startGame} players={players} removePlayer={actions.removePlayer} />;
      case 'PLAYING':
      case 'REVEAL':
        return <GameScreen players={players} currentPlayer={currentPlayer} message={message} gameState={gameState} actions={actions} />;
      case 'GAME_OVER':
        return <GameOverScreen winner={winner} playAgain={actions.playAgain} />;
      default:
        return <div>Loading...</div>;
    }
  };

  return (
    <main className="bg-gray-900 bg-gradient-to-br from-black via-gray-900 to-black text-white min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10"></div>
      <h1 className="font-cinzel text-4xl md:text-6xl font-bold text-yellow-400/80 mb-4 tracking-widest absolute top-5 md:top-10 shadow-lg text-shadow">
        Russian Roulette
      </h1>
      <div className="w-full h-full flex items-center justify-center">
        {renderContent()}
      </div>
    </main>
  );
};

export default App;
