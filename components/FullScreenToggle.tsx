import React from 'react';
import { EnterFullScreenIcon, ExitFullScreenIcon } from './icons';

interface FullScreenToggleProps {
  isFullScreen: boolean;
  onToggle: () => void;
}

const FullScreenToggle: React.FC<FullScreenToggleProps> = ({ isFullScreen, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/20 text-white/70 hover:text-yellow-300 hover:bg-black/40 transition-all duration-300"
      aria-label={isFullScreen ? 'Exit full screen' : 'Enter full screen'}
      title={isFullScreen ? 'Exit full screen' : 'Enter full screen'}
    >
      {isFullScreen ? (
        <ExitFullScreenIcon className="h-6 w-6" />
      ) : (
        <EnterFullScreenIcon className="h-6 w-6" />
      )}
    </button>
  );
};

export default FullScreenToggle;