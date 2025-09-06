import React from 'react';

export const AVATARS = ['🤠', '💀', '🃏', '💰', '🥃', '🐍', '🌵', '🎲'];

interface AvatarPickerProps {
  selectedAvatar: string;
  onSelectAvatar: (avatar: string) => void;
}

const AvatarPicker: React.FC<AvatarPickerProps> = ({ selectedAvatar, onSelectAvatar }) => {
  return (
    <div className="mb-4">
      <label className="block text-yellow-200 text-sm font-bold mb-2">Choose Avatar:</label>
      <div className="grid grid-cols-8 gap-2 bg-gray-800/50 p-2 rounded-lg">
        {AVATARS.map(avatar => (
          <button
            key={avatar}
            type="button"
            onClick={() => onSelectAvatar(avatar)}
            className={`text-2xl rounded-md p-1 transition-transform duration-200 ${
              selectedAvatar === avatar
                ? 'bg-yellow-500 ring-2 ring-yellow-300 scale-110'
                : 'bg-gray-700 hover:bg-gray-600 hover:scale-110'
            }`}
          >
            {avatar}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AvatarPicker;