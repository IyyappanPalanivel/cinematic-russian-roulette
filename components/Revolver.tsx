import React from 'react';
import type { GameState, Player } from '../types';
import { RevolverSVG } from './assets';
import { SkullIcon } from './icons';

interface RevolverProps {
    gameState: GameState;
    player: Player;
    isCurrent: boolean;
}

const Revolver: React.FC<RevolverProps> = ({ gameState, player, isCurrent }) => {
    const { isSpinning, status, revealShot } = gameState;

    const shouldAnimateShot = isCurrent && status === 'REVEAL';

    const renderFlash = () => {
        if (!shouldAnimateShot || !revealShot) return null;
        if (revealShot === 'BANG') {
            return (
                <div className="absolute top-[-25px] right-[-20px] z-20">
                    <div className="w-24 h-24 bg-yellow-300 rounded-full animate-flash"></div>
                    <div className="absolute inset-0 text-5xl font-cinzel text-black font-extrabold animate-flash-text flex items-center justify-center">BANG!</div>
                </div>
            );
        }
        return <div className="absolute text-4xl font-cinzel text-gray-400 animate-fade-out top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">*click*</div>;
    };

    const renderSmoke = () => {
        if (!shouldAnimateShot || revealShot !== 'BANG') return null;
        return (
            <div className="absolute top-[-30px] right-[-25px] z-10 pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-4 h-4 bg-gray-500/50 rounded-full animate-smoke"
                        style={{ '--i': i + 1 } as React.CSSProperties}
                    ></div>
                ))}
            </div>
        );
    };

    const renderBulletTrail = () => {
        if (!shouldAnimateShot || revealShot !== 'BANG') return null;
        return (
            <div className="absolute top-[54px] right-[8px] z-10 pointer-events-none">
                {[...Array(5)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-4 h-0.5 bg-yellow-200/90 rounded-full animate-bullet-trail"
                        style={{ '--i': i + 1 } as React.CSSProperties}
                    ></div>
                ))}
            </div>
        );
    };
    
    const revolverContainerClasses = [
        "relative w-48 h-32",
        isSpinning ? 'animate-spin-slow' : '',
        shouldAnimateShot && revealShot === 'BANG' ? 'animate-shake' : ''
    ].join(' ');

    const svgClasses = [
        "w-full h-full object-contain transition-all duration-300",
        !player.isAlive ? 'grayscale opacity-50' : ''
    ].join(' ');

    return (
        <div className="flex items-center justify-center mt-2">
            <div className={revolverContainerClasses}>
                <RevolverSVG className={svgClasses} />
                {renderFlash()}
                {renderSmoke()}
                {renderBulletTrail()}
                {!player.isAlive && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg">
                        <SkullIcon className="h-12 w-12 text-red-500/80" />
                    </div>
                )}
            </div>
             <style>{`
                @keyframes spin-slow {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(720deg); }
                }
                .animate-spin-slow { animation: spin-slow 2s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards; }

                @keyframes shake {
                  0%, 100% { transform: translate(0, 0) rotate(0); }
                  10%, 30%, 50%, 70%, 90% { transform: translate(-8px, 3px) rotate(-3deg); }
                  20%, 40%, 60%, 80% { transform: translate(8px, -3px) rotate(3deg); }
                }
                .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
                
                @keyframes flash {
                  0% { opacity: 1; transform: scale(0.5); filter: blur(5px); }
                  100% { opacity: 0; transform: scale(4); filter: blur(0px); }
                }
                .animate-flash { animation: flash 0.2s ease-out forwards; }

                @keyframes flash-text {
                  0%, 50% { opacity: 1; transform: scale(1); }
                  100% { opacity: 0; transform: scale(1.5); }
                }
                .animate-flash-text { animation: flash-text 0.3s ease-out forwards; }
                
                @keyframes fade-out {
                  0% { opacity: 1; transform: translateY(0); }
                  100% { opacity: 0; transform: translateY(-10px); }
                }
                .animate-fade-out { animation: fade-out 1s ease-out forwards; }

                @keyframes smoke {
                    0% {
                        transform: translate(0, 0) scale(0.5);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(calc(cos(var(--i) * 45deg) * 40px), -60px) scale(1.5);
                        opacity: 0;
                    }
                }
                .animate-smoke {
                    animation: smoke 1.5s ease-out forwards;
                    animation-delay: calc(var(--i) * 0.05s);
                }

                @keyframes bullet-trail {
                    0% {
                        transform: translateX(0) translateY(calc(var(--i) * 2px - 6px)) scaleX(0.5);
                        opacity: 1;
                    }
                    100% {
                        transform: translateX(180px) translateY(calc(var(--i) * 10px - 30px)) scaleX(2.5);
                        opacity: 0;
                    }
                }
                .animate-bullet-trail {
                    animation: bullet-trail 0.35s ease-out forwards;
                }
            `}</style>
        </div>
    );
}

export default Revolver;