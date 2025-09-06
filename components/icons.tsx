import React from 'react';

export const SkullIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-5 w-5"} viewBox="0 0 24 24" fill="currentColor">
        <g transform="translate(2 2)" opacity="0.4">
          <path d="M16.38,18.94,5,7.56l1.41-1.41,11.38,11.38Z" />
          <path d="M17.79,7.56,6.41,18.94,5,17.53l11.38-11.38Z" />
        </g>
        <path d="M12,2A9,9,0,0,0,3,11v3a3,3,0,0,0,3,3H18a3,3,0,0,0,3-3V11A9,9,0,0,0,12,2Zm-3,7.5A1.5,1.5,0,1,1,7.5,9,1.5,1.5,0,0,1,9,8.5Zm6,0A1.5,1.5,0,1,1,13.5,9,1.5,1.5,0,0,1,15,8.5Z" />
    </svg>
);