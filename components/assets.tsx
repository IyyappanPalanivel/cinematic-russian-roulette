import React from 'react';

export const RevolverSVG: React.FC<{className?: string}> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 200 100" 
        className={className}
        aria-label="Revolver"
        role="img"
    >
        <defs>
            <linearGradient id="metalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#a0aec0" />
                <stop offset="50%" stopColor="#718096" />
                <stop offset="100%" stopColor="#4a5568" />
            </linearGradient>
            <linearGradient id="darkMetalGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4a5568" />
                <stop offset="100%" stopColor="#2d3748" />
            </linearGradient>
            <linearGradient id="handleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8B572A" />
                <stop offset="100%" stopColor="#693B0E" />
            </linearGradient>
        </defs>
        <g transform="translate(10, 5)">
            {/* Barrel */}
            <rect x="120" y="35" width="70" height="10" rx="2" fill="url(#metalGradient)" />
            <rect x="120" y="47" width="65" height="4" rx="1" fill="url(#darkMetalGradient)" />
            {/* Barrel Opening */}
            <ellipse cx="188" cy="40" rx="3" ry="4" fill="#1a202c" />
            {/* Front Sight */}
            <circle cx="192" cy="40" r="3" fill="#1a202c" />

            {/* Cylinder */}
            <path d="M 90 30 L 115 30 A 10 10 0 0 1 115 70 L 90 70 A 5 5 0 0 1 85 65 L 85 35 A 5 5 0 0 1 90 30 Z" fill="url(#metalGradient)" />
            <circle cx="102" cy="50" r="16" fill="url(#darkMetalGradient)" stroke="#2d3748" strokeWidth="1" />
            {[...Array(6)].map((_, i) => {
                const angle = (i / 6) * 2 * Math.PI;
                const x = 102 + 10 * Math.cos(angle);
                const y = 50 + 10 * Math.sin(angle);
                return <circle key={i} cx={x} cy={y} r="3" fill="#2d3748" />;
            })}

            {/* Frame */}
            <path d="M 85 35 L 50 35 L 40 45 L 40 70 L 45 80 L 85 80 L 85 65 Z" fill="url(#metalGradient)" />
            <path d="M 50 35 L 20 35 L 10 45 L 30 75 L 40 70 Z" fill="url(#metalGradient)" />
            <path d="M 115 50 L 120 45 L 120 35 L 85 35 L 85 30 L 50 30 L 45 25 L 110 25 Z" fill="url(#metalGradient)" />
            
            {/* Hammer */}
            <path d="M 45 30 A 15 15 0 0 1 60 20 L 65 25 L 50 35 Z" fill="url(#darkMetalGradient)" />

            {/* Trigger and Guard */}
            <path d="M 60 70 C 60 85, 80 85, 80 70" stroke="#2d3748" strokeWidth="4" fill="none" />
            <path d="M 70 68 L 72 75" stroke="#1a202c" strokeWidth="2" strokeLinecap="round" />

            {/* Handle */}
            <path d="M 40 70 L 30 75 L 10 90 L 5 70 L 20 60 L 40 70 Z" fill="url(#handleGradient)" />
            <path d="M 12 88 L 17 83 L 25 88 L 20 93 Z" fill="#502D0C" stroke="#40240A" strokeWidth="0.5" />
        </g>
    </svg>
);

export const ClassicSaloonTableSVG: React.FC<{className?: string}> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 200 200" 
        className={className}
        aria-label="Round wooden saloon table"
        role="img"
    >
        <defs>
            <radialGradient id="classicTableGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                <stop offset="0%" style={{stopColor: '#A0522D'}} />
                <stop offset="80%" style={{stopColor: '#8B4513'}} />
                <stop offset="100%" style={{stopColor: '#5E2D0C'}} />
            </radialGradient>
            <filter id="classicWoodgrain" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency="0.02 0.2" numOctaves="2" result="noise"/>
                <feDiffuseLighting in="noise" lightingColor="#D2B48C" surfaceScale="2" result="light">
                    <feDistantLight azimuth="45" elevation="60" />
                </feDiffuseLighting>
                <feComposite operator="in" in="light" in2="SourceAlpha" result="comp"/>
                <feComposite in2="SourceGraphic" in="comp" operator="arithmetic" k1="1.5" k2="0" k3="0" k4="0"/>
            </filter>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#classicTableGradient)" />
        <circle cx="100" cy="100" r="98" fill="#8B4513" opacity="0.4" style={{filter: 'url(#classicWoodgrain)'}} />
        <circle cx="100" cy="100" r="98" stroke="#40240A" strokeWidth="4" fill="none" />
    </svg>
);


export const DustyBarTableSVG: React.FC<{className?: string}> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 200 200" 
        className={className}
        aria-label="Round table in a dusty bar"
        role="img"
    >
        <defs>
            <radialGradient id="barTableGradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4a2c1a" />
                <stop offset="100%" stopColor="#2a1a0e" />
            </radialGradient>
            <filter id="barWoodgrain">
                <feTurbulence type="fractalNoise" baseFrequency="0.01 0.15" numOctaves="3" result="noise"/>
                <feColorMatrix in="noise" type="saturate" values="0.2" result="desatNoise" />
                <feDiffuseLighting in="desatNoise" lightingColor="#775c49" surfaceScale="3">
                    <feDistantLight azimuth="45" elevation="40" />
                </feDiffuseLighting>
            </filter>
             <radialGradient id="ringStain" cx="50%" cy="50%" r="50%">
                <stop offset="85%" stopColor="transparent" />
                <stop offset="95%" stopColor="rgba(255,255,255,0.05)" />
                <stop offset="100%" stopColor="transparent" />
            </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#barTableGradient)" />
        <circle cx="100" cy="100" r="98" fill="url(#barTableGradient)" style={{filter: 'url(#barWoodgrain)'}} opacity="0.7" />
        <path d="M 40 50 Q 60 30, 80 50 M 120 150 Q 140 170, 160 150 M 50 160 L 150 40" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" />
        <circle cx="130" cy="70" r="30" fill="url(#ringStain)" />
        <circle cx="100" cy="100" r="98" stroke="#1a110a" strokeWidth="4" fill="none" />
    </svg>
);


export const OvergrownGardenTableSVG: React.FC<{className?: string}> = ({ className }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 200 200" 
        className={className}
        aria-label="Mossy stone table in a garden"
        role="img"
    >
        <defs>
            <radialGradient id="stoneGradient" cx="50%" cy="50%" r="60%">
                <stop offset="0%" stopColor="#9e9e9e" />
                <stop offset="100%" stopColor="#616161" />
            </radialGradient>
            <filter id="stoneTexture">
                <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="4" seed="10" result="noise"/>
                <feDiffuseLighting in="noise" lightingColor="#b0bec5" surfaceScale="2">
                    <feDistantLight azimuth="45" elevation="50" />
                </feDiffuseLighting>
            </filter>
            <path id="vinePath" d="M 18,100 A 82 82 0 1 1 100, 18" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="98" fill="url(#stoneGradient)" />
        <circle cx="100" cy="100" r="98" fill="#78909c" opacity="0.6" style={{filter: 'url(#stoneTexture)'}} />
        <path d="M 100 2 C 50 5, 5 50, 2 100" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
        <path d="M 198 100 C 150 195, 5 150, 100 198" stroke="rgba(0,0,0,0.3)" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
        <g fill="#388e3c" opacity="0.7">
            <text>
                <textPath href="#vinePath" startOffset="0%">
                    <tspan dx="0" dy="-2">🌿</tspan>
                    <tspan dx="10" dy="5">🌿</tspan>
                    <tspan dx="15" dy="-3">🌿</tspan>
                </textPath>
                 <textPath href="#vinePath" startOffset="50%">
                    <tspan dx="0" dy="-2">🌿</tspan>
                    <tspan dx="12" dy="4">🌿</tspan>
                </textPath>
            </text>
        </g>
        <circle cx="100" cy="100" r="98" stroke="#455a64" strokeWidth="4" fill="none" />
    </svg>
);