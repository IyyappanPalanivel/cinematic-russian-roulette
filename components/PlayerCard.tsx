import React, { useState, useRef } from 'react';
import type { Player, GameState } from '../types';
import { SkullIcon } from './icons';
import { CHAMBER_COUNT } from '../constants';

interface PlayerCardProps {
  player: Player;
  isCurrent: boolean;
  isAnyPlayerSelected: boolean;
  onPullTrigger: () => void;
  onSetCurrentPlayer: (id: string) => void;
  gameState: GameState;
}

const ChamberDisplay: React.FC<{player: Player}> = ({ player }) => {
    return (
        <div className="flex justify-center items-center gap-1 my-1">
            {[...Array(CHAMBER_COUNT)].map((_, i) => {
                const isSpent = i < player.currentChamberIndex;
                const isCurrent = i === player.currentChamberIndex && player.isAlive;
                
                let chamberClass = "w-3 h-3 rounded-full border border-gray-500";
                if (isSpent) {
                    chamberClass += " bg-gray-600";
                } else if (isCurrent) {
                    chamberClass += " bg-yellow-300 border-yellow-200 ring-1 ring-yellow-300";
                } else {
                    chamberClass += " bg-gray-800";
                }
                return <div key={i} className={chamberClass} />;
            })}
        </div>
    );
}


const PlayerCard: React.FC<PlayerCardProps> = ({ player, isCurrent, isAnyPlayerSelected, onPullTrigger, onSetCurrentPlayer, gameState }) => {
  const [isHolding, setIsHolding] = useState(false);
  const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const canTakeTurn = isCurrent && player.isAlive && gameState.status === 'PLAYING' && gameState.isCylinderInPlace;
  const canBeSelected = !isAnyPlayerSelected && player.isAlive && gameState.status === 'PLAYING';

  const cardClasses = [
    "w-36 h-44 p-2 flex flex-col justify-between items-center shadow-md border-2 transition-all duration-500 relative overflow-hidden",
    "bg-stone-800/80 backdrop-blur-sm rounded-t-2xl rounded-b-md",
    player.isAlive ? "border-amber-700/50" : "border-red-900/80 bg-red-900/20",
    canTakeTurn ? "animate-pulse-border ring-4 ring-yellow-400 shadow-xl shadow-yellow-400/30" : "",
    canBeSelected ? "hover:scale-105 hover:border-yellow-500/80" : "",
    !player.isAlive ? "opacity-50 grayscale" : ""
  ].join(' ');

  const handleMouseDown = () => {
    if (!canTakeTurn) return;
    setIsHolding(true);
    holdTimeoutRef.current = setTimeout(() => {
        onPullTrigger();
        setIsHolding(false);
    }, 1500);
  };

  const handleMouseUpOrLeave = () => {
    if (holdTimeoutRef.current) {
        clearTimeout(holdTimeoutRef.current);
        holdTimeoutRef.current = null;
    }
    setIsHolding(false);
  };
  
  const renderActionArea = () => {
    if (!player.isAlive) {
      return (
        <div className="flex flex-col items-center text-red-400">
          <SkullIcon className="h-10 w-10" />
          <span className="font-bold text-sm mt-1 font-cinzel">ELIMINATED</span>
        </div>
      );
    }
    if (canTakeTurn) {
      return (
        <div className="flex flex-col items-center justify-center text-yellow-200 h-full">
            <span className="font-bold text-lg font-cinzel animate-pulse">{isHolding ? 'FIRING...' : 'YOUR TURN'}</span>
            <span className="text-xs text-gray-300">Hold card to fire</span>
        </div>
      );
    }
     if (canBeSelected) {
      return <span className="text-gray-200 text-sm font-bold">Click to select</span>;
    }
    return <span className="text-green-400 text-sm font-bold">ALIVE</span>;
  };

  return (
    <div 
        className={cardClasses}
        onClick={() => { if (canBeSelected) onSetCurrentPlayer(player.id); }}
        onMouseDown={canTakeTurn ? handleMouseDown : undefined}
        onMouseUp={canTakeTurn ? handleMouseUpOrLeave : undefined}
        onMouseLeave={canTakeTurn ? handleMouseUpOrLeave : undefined}
        data-holding={isHolding}
        style={{ cursor: canTakeTurn || canBeSelected ? 'pointer' : 'default', userSelect: 'none' }}
    >
       <style>{`
          @keyframes pulse-border {
              0%, 100% { box-shadow: 0 0 10px 4px rgba(251, 191, 36, 0.4); }
              50% { box-shadow: 0 0 15px 8px rgba(251, 191, 36, 0.7); }
          }
          .animate-pulse-border {
              animation: pulse-border 1.5s infinite;
          }
          .card-progress-bar {
              position: absolute;
              bottom: 0; left: 0;
              height: 5px;
              width: 0%;
              background-color: rgba(239, 68, 68, 0.7);
              transition: width 1.5s linear;
              z-index: 20;
          }
          [data-holding='true'] .card-progress-bar {
              width: 100%;
          }
       `}</style>
      <div className="text-4xl">{player.avatar}</div>
      <h3 className="font-cinzel text-base font-bold truncate w-full text-center text-yellow-100">{player.name}</h3>
      
      <ChamberDisplay player={player} />
      <div className="text-xs text-gray-400">({player.currentChamberIndex}/{CHAMBER_COUNT})</div>

      <div className="flex-grow flex flex-col justify-center items-center h-12 w-full">
        {renderActionArea()}
      </div>
      <div className="card-progress-bar"></div>
    </div>
  );
};

export default PlayerCard;