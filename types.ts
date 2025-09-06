import { CHAMBER_COUNT } from "./constants";

export interface Player {
  id: string;
  name: string;
  avatar: string;
  isAlive: boolean;
  chamber: boolean[];
  currentChamberIndex: number;
}

export type GameStatus = 'SETUP' | 'PLAYING' | 'REVEAL' | 'GAME_OVER';
export type GameLocation = 'CLASSIC_SALOON' | 'DUSTY_BAR' | 'OVERGROWN_GARDEN';

export interface GameState {
  status: GameStatus;
  isSpinning: boolean;
  isCylinderInPlace: boolean;
  revealShot: 'EMPTY' | 'BANG' | null;
  location: GameLocation;
}