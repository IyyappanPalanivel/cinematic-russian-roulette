import { useState, useEffect, useCallback, useRef } from 'react';
import type { Player, GameState, GameLocation } from '../types';
import { MIN_PLAYERS, MAX_PLAYERS, CHAMBER_COUNT } from '../constants';

// Preload audio assets
const audioSources = {
  spin: new Audio('/assets/clean-revolver-reload-spin.mp3'),
  click: new Audio('/assets/empty-gun-shot.mp3'),
  bang: new Audio('/assets/pistol-shot.mp3'),
};
Object.values(audioSources).forEach(audio => { audio.load(); audio.volume = 0.7; });

const playSound = (sound: keyof typeof audioSources) => {
  const audio = audioSources[sound];
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(e => console.error(`Failed to play sound: ${sound}`, e));
  }
};

const generateId = () => `p_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const initialGameState: GameState = {
  status: 'SETUP',
  isSpinning: false,
  isCylinderInPlace: true,
  revealShot: null,
  location: 'CLASSIC_SALOON',
};

export const useGameState = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<number | null>(null);
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [message, setMessage] = useState('Add players to begin.');
  const [winner, setWinner] = useState<Player | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const isActionInProgress = useRef(false);

  useEffect(() => {
    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    window.speechSynthesis.onvoiceschanged = loadVoices;
    loadVoices();
    return () => { window.speechSynthesis.onvoiceschanged = null; };
  }, []);

  const speak = useCallback((text: string): Promise<void> => {
    if (!text || voices.length === 0 || !window.speechSynthesis) {
        return Promise.resolve();
    }
    return new Promise(resolve => {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        const preferredVoice =
            voices.find(v => v.name === 'Google US English' && v.lang.startsWith('en')) ||
            voices.find(v => v.lang.startsWith('en-US') && (v as any).gender === 'male') ||
            voices.find(v => v.lang.startsWith('en') && (v as any).gender === 'male') ||
            voices.find(v => v.lang.startsWith('en-US'));

        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.pitch = 0.8;
        utterance.rate = 0.9;
        
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();

        window.speechSynthesis.speak(utterance);
    });
  }, [voices]);


  const resetAndLoadGuns = useCallback(async (currentPlayers: Player[], location: GameLocation) => {
    isActionInProgress.current = true;
    setCurrentPlayerIndex(null);
    const loadedPlayers = currentPlayers.map(p => {
        const chamber = Array(CHAMBER_COUNT).fill(false);
        const bulletPosition = Math.floor(Math.random() * CHAMBER_COUNT);
        chamber[bulletPosition] = true;
        return { ...p, isAlive: true, chamber, currentChamberIndex: 0 };
    });
    setPlayers(loadedPlayers);

    setGameState({
      status: 'PLAYING',
      revealShot: null,
      isCylinderInPlace: false,
      isSpinning: true,
      location: location,
    });
    
    const msg1 = 'Guns are being loaded... the cylinders spin.';
    setMessage(msg1);
    playSound('spin');
    await speak(msg1);

    await new Promise(res => setTimeout(res, 2000)); 

    setGameState(prev => ({ ...prev, isSpinning: false }));
    await new Promise(res => setTimeout(res, 500)); 
    
    setGameState(prev => ({ ...prev, isCylinderInPlace: true }));
    const msg2 = 'The cylinders are set. Select the first player.';
    setMessage(msg2);
    await speak(msg2);
    isActionInProgress.current = false;
  }, [speak]);


  const addPlayer = useCallback((name: string, avatar: string) => {
    if (players.length >= MAX_PLAYERS) {
      alert(`Maximum of ${MAX_PLAYERS} players allowed.`);
      return;
    }
    if (players.some(p => p.name.toLowerCase() === name.toLowerCase())) {
      alert("Player name already exists.");
      return;
    }
    const newPlayer = { 
      id: generateId(), 
      name,
      avatar,
      isAlive: true, 
      chamber: Array(CHAMBER_COUNT).fill(false),
      currentChamberIndex: 0 
    };
    setPlayers(prev => [...prev, newPlayer]);
  }, [players]);

  const removePlayer = useCallback((id: string) => {
    setPlayers(prev => prev.filter(p => p.id !== id));
  }, []);

  const startGame = useCallback((location: GameLocation) => {
    if (players.length < MIN_PLAYERS) {
      alert(`You need at least ${MIN_PLAYERS} players to start.`);
      return;
    }
    setWinner(null);
    resetAndLoadGuns(players, location);
  }, [players, resetAndLoadGuns]);

  const setCurrentPlayer = useCallback((playerId: string) => {
    if (gameState.status !== 'PLAYING' || isActionInProgress.current) return;

    const playerIndex = players.findIndex(p => p.id === playerId && p.isAlive);
    if (playerIndex !== -1) {
      setCurrentPlayerIndex(playerIndex);
      setMessage(`${players[playerIndex].name}'s turn.`);
    }
  }, [players, gameState.status]);


  const pullTrigger = useCallback(async () => {
    if (isActionInProgress.current || currentPlayerIndex === null) return;
    isActionInProgress.current = true;

    const actingPlayer = players[currentPlayerIndex];
    if(!actingPlayer || !actingPlayer.isAlive) {
      isActionInProgress.current = false;
      return;
    }
    
    setGameState(prev => ({ ...prev, status: 'REVEAL' }));
    
    const msg1 = `${actingPlayer.name} holds their breath...`;
    setMessage(msg1);
    await speak(msg1);

    const isBullet = actingPlayer.chamber[actingPlayer.currentChamberIndex];
    let isGameOver = false;
      
    if (isBullet) {
        playSound('bang');
        setGameState(prev => ({ ...prev, revealShot: 'BANG' }));
        const msg2 = `BANG! ${actingPlayer.name} is eliminated.`;
        setMessage(msg2);

        const updatedPlayers = players.map(p => p.id === actingPlayer.id ? { ...p, isAlive: false } : p);
        setPlayers(updatedPlayers);
        
        await speak(msg2);

        const livingPlayers = updatedPlayers.filter(p => p.isAlive);

        if (livingPlayers.length <= 1) {
            isGameOver = true;
            const gameWinner = livingPlayers[0] || null;
            setWinner(gameWinner);
            const finalMsg = gameWinner ? `${gameWinner.name} is the last one standing!` : 'Everyone is gone...';
            setMessage(finalMsg);
            await speak(finalMsg);
        } else {
            const msg3 = 'The dust settles... Select the next player.';
            setMessage(msg3);
            await speak(msg3);
        }

    } else {
        playSound('click');
        setGameState(prev => ({ ...prev, revealShot: 'EMPTY' }));
        const msg2 = `*Click*... ${actingPlayer.name} survives.`;
        setMessage(msg2);
        setPlayers(prevPlayers => prevPlayers.map(p => p.id === actingPlayer.id ? { ...p, currentChamberIndex: p.currentChamberIndex + 1 } : p));
        await speak(msg2);

        const msg3 = `Lucky... Select the next player.`;
        setMessage(msg3);
        await speak(msg3);
    }

    setCurrentPlayerIndex(null);

    if (isGameOver) {
      setGameState(prev => ({ ...prev, status: 'GAME_OVER' }));
    } else {
      setGameState(prev => ({ ...prev, status: 'PLAYING', revealShot: null }));
    }
    
    isActionInProgress.current = false;

  }, [players, speak, currentPlayerIndex]);

  const playAgain = useCallback(() => {
    resetAndLoadGuns(players, gameState.location);
  }, [players, resetAndLoadGuns, gameState.location]);

  const currentPlayer = currentPlayerIndex !== null ? players[currentPlayerIndex] : null;

  return {
    players,
    currentPlayer,
    gameState,
    message,
    winner,
    actions: {
      addPlayer,
      removePlayer,
      startGame,
      pullTrigger,
      playAgain,
      setCurrentPlayer,
    }
  };
};