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

export const EnterFullScreenIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 1v4m0 0h-4m4 0l-5-5" />
    </svg>
);

export const ExitFullScreenIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 4H4v4m4-4l-5 5m1 11h4v-4m-4 4l5-5m7-11h-4v4m4-4l-5 5m1 11h-4v-4m4 4l-5-5" />
    </svg>
);