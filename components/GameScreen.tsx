import React from 'react';
import type { Player, GameState } from '../types';
import PlayerCard from './PlayerCard';
import Revolver from './Revolver';
import { ClassicSaloonTableSVG, DustyBarTableSVG, OvergrownGardenTableSVG } from './assets';

interface GameScreenProps {
  players: Player[];
  currentPlayer: Player | null;
  message: string;
  gameState: GameState;
  actions: {
    pullTrigger: () => void;
    setCurrentPlayer: (id: string) => void;
  };
}

const GameScreen: React.FC<GameScreenProps> = ({ players, currentPlayer, message, gameState, actions }) => {
  const numPlayers = players.length;
  // Radius can be adjusted based on screen size or number of players
  const radius = numPlayers > 5 ? 280 : 220; 

  const renderTable = () => {
    const tableProps = { 
        className: "w-[400px] h-[400px] md:w-[500px] md:h-[500px] opacity-40 transition-opacity duration-1000",
        "aria-label": `${gameState.location.replace(/_/g, ' ')} Table`
    };
    switch (gameState.location) {
      case 'DUSTY_BAR':
        return <DustyBarTableSVG {...tableProps} />;
      case 'OVERGROWN_GARDEN':
        return <OvergrownGardenTableSVG {...tableProps} />;
      case 'CLASSIC_SALOON':
      default:
        return <ClassicSaloonTableSVG {...tableProps} />;
    }
  };

  const isAnyPlayerSelected = !!currentPlayer;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center px-4 pt-16 pb-8 animate-fade-in">
      <div className="flex-grow w-full relative flex items-center justify-center">
        {/* Table Asset */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
            {renderTable()}
        </div>
        
        {/* Centered Message */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full max-w-md">
          <p className="font-cinzel text-xl md:text-2xl h-16 p-2 bg-black/40 backdrop-blur-md rounded-lg text-yellow-200 flex items-center justify-center shadow-lg text-center transition-opacity duration-300">
            {message}
          </p>
        </div>

        {/* Player circle */}
        <div className="absolute w-0 h-0">
          {players.map((player, index) => {
            const angle = (index / numPlayers) * 2 * Math.PI - Math.PI / 2; // Start from top
            const x = radius * Math.cos(angle);
            const y = radius * Math.sin(angle);
            const isCurrent = currentPlayer?.id === player.id;

            return (
              <div
                key={player.id}
                className="absolute flex flex-col items-center transition-transform duration-500"
                style={{
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px) ${isCurrent ? 'scale(1.1)' : 'scale(1)'}`,
                }}
              >
                <PlayerCard
                  player={player}
                  isCurrent={isCurrent}
                  isAnyPlayerSelected={isAnyPlayerSelected}
                  onPullTrigger={actions.pullTrigger}
                  onSetCurrentPlayer={actions.setCurrentPlayer}
                  gameState={gameState}
                />
                <Revolver
                  player={player}
                  isCurrent={isCurrent}
                  gameState={gameState}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GameScreen;