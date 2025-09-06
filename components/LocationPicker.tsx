import React from 'react';
import type { GameLocation } from '../types';

interface Location {
  id: GameLocation;
  name: string;
  description: string;
}

const LOCATIONS: Location[] = [
  { id: 'CLASSIC_SALOON', name: 'Classic Saloon', description: 'A timeless round table for a traditional standoff.' },
  { id: 'DUSTY_BAR', name: 'Dusty Bar', description: 'A worn-down table in a dimly lit, forgotten bar.' },
  { id: 'OVERGROWN_GARDEN', name: 'Overgrown Garden', description: 'A mossy stone table under the pale moonlight.' }
];

interface LocationPickerProps {
  selectedLocation: GameLocation;
  onSelectLocation: (location: GameLocation) => void;
}

const LocationPicker: React.FC<LocationPickerProps> = ({ selectedLocation, onSelectLocation }) => {
  return (
    <div className="my-4">
      <h3 className="font-cinzel text-xl font-bold text-yellow-300 mb-3">Choose Location</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {LOCATIONS.map((location) => {
          const isSelected = selectedLocation === location.id;
          const cardClasses = [
            "p-3 rounded-lg border-2 cursor-pointer transition-all duration-300 text-left",
            "bg-gray-800/50 hover:bg-gray-700/70",
            isSelected ? "border-yellow-400 ring-2 ring-yellow-400/50" : "border-gray-600",
          ].join(' ');

          return (
            <div key={location.id} className={cardClasses} onClick={() => onSelectLocation(location.id)}>
              <h4 className="font-bold font-cinzel text-yellow-100">{location.name}</h4>
              <p className="text-sm text-gray-300">{location.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LocationPicker;