import React, { useState } from 'react';
import type { Player, GameLocation } from '../types';
import { MIN_PLAYERS, MAX_PLAYERS } from '../constants';
import AvatarPicker, { AVATARS } from './AvatarPicker';
import LocationPicker from './LocationPicker';

interface WelcomeScreenProps {
  players: Player[];
  addPlayer: (name: string, avatar: string) => void;
  removePlayer: (id: string) => void;
  startGame: (location: GameLocation) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ players, addPlayer, removePlayer, startGame }) => {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [selectedLocation, setSelectedLocation] = useState<GameLocation>('CLASSIC_SALOON');

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      addPlayer(name.trim(), selectedAvatar);
      setName('');
      // Cycle to the next available avatar for the next player
      const currentIndex = AVATARS.indexOf(selectedAvatar);
      setSelectedAvatar(AVATARS[(currentIndex + 1) % AVATARS.length]);
    }
  };

  const canStart = players.length >= MIN_PLAYERS;

  return (
    <div className="w-full max-w-lg bg-black/30 backdrop-blur-sm rounded-lg shadow-2xl p-8 border border-yellow-600/30 text-center animate-fade-in">
      <h2 className="font-cinzel text-3xl font-bold text-yellow-400 mb-6">Game Setup</h2>
      
      <form onSubmit={handleAddPlayer} className="mb-4">
        <AvatarPicker selectedAvatar={selectedAvatar} onSelectAvatar={setSelectedAvatar} />
        <div className="flex gap-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter player name..."
            maxLength={15}
            className="flex-grow bg-gray-800/50 border border-gray-600 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
            disabled={players.length >= MAX_PLAYERS}
          />
          <button
            type="submit"
            className="bg-yellow-600 hover:bg-yellow-500 text-black font-bold py-2 px-4 rounded transition duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed"
            disabled={players.length >= MAX_PLAYERS || !name.trim()}
          >
            Add
          </button>
        </div>
      </form>
      
      <div className="mb-4 h-36 overflow-y-auto pr-2">
        {players.length > 0 ? (
          <ul className="space-y-2">
            {players.map(player => (
              <li key={player.id} className="flex justify-between items-center bg-gray-800/60 p-2 rounded animate-slide-in">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{player.avatar}</span>
                  <span className="text-lg text-yellow-100">{player.name}</span>
                </div>
                <button onClick={() => removePlayer(player.id)} className="text-red-500 hover:text-red-400 font-bold text-xl px-2">&times;</button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400 italic">No players yet. Add at least {MIN_PLAYERS} to start.</p>
        )}
      </div>

      <LocationPicker selectedLocation={selectedLocation} onSelectLocation={setSelectedLocation} />

      <button
        onClick={() => startGame(selectedLocation)}
        disabled={!canStart}
        className="w-full mt-6 bg-green-700 hover:bg-green-600 text-white font-cinzel font-bold text-xl py-3 rounded-lg transition-all duration-300 shadow-lg disabled:bg-gray-700 disabled:text-gray-400 disabled:cursor-not-allowed transform hover:scale-105 disabled:transform-none"
      >
        Start Game
      </button>
    </div>
  );
};

export default WelcomeScreen;