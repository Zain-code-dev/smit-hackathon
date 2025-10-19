// Enhanced HealthMate Logo Component with Modern Design
import React from 'react';

const HealthMateLogo = ({ size = 32, className = "" }) => {
  const logoSize = {
    width: size,
    height: size
  };

  return (
    <div 
      className={`relative flex items-center justify-center ${className} transform transition-transform duration-300 hover:scale-110`}
      style={logoSize}
    >
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 120 120" 
        className="drop-shadow-lg"
      >
        {/* Gradient Definitions */}
        <defs>
          <linearGradient id="primaryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="50%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EAB308" />
          </linearGradient>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="2" dy="2" stdDeviation="4" floodColor="#000000" floodOpacity="0.3"/>
          </filter>
        </defs>

        {/* Background Circle with Glow */}
        <circle 
          cx="60" 
          cy="60" 
          r="55" 
          fill="url(#primaryGradient)" 
          className="opacity-10 dark:opacity-20"
          filter="url(#glow)"
        />

        {/* Medical Shield Background */}
        <path
          d="M60 15L40 25C40 25 40 35 60 55C80 35 80 25 80 25L60 15Z"
          fill="url(#primaryGradient)"
          className="opacity-80"
          filter="url(#shadow)"
        />

        {/* Main Medical Cross */}
        <g filter="url(#glow)">
          <rect 
            x="55" 
            y="35" 
            width="10" 
            height="35" 
            rx="5" 
            fill="white"
            className="opacity-95"
          />
          <rect 
            x="42.5" 
            y="47.5" 
            width="35" 
            height="10" 
            rx="5" 
            fill="white"
            className="opacity-95"
          />
        </g>

        {/* Heart Shape */}
        <path
          d="M60 95C60 95 35 75 35 55C35 45 42 38 52 38C55 38 58 40 60 43C62 40 65 38 68 38C78 38 85 45 85 55C85 75 60 95 60 95Z"
          fill="url(#heartGradient)"
          className="opacity-90"
          filter="url(#shadow)"
        />

        {/* Heartbeat/Pulse Line */}
        <path
          d="M15 60L25 60L30 50L35 70L40 45L45 75L50 60L90 60"
          stroke="url(#pulseGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-85"
          filter="url(#glow)"
        >
          <animate 
            attributeName="stroke-dasharray" 
            values="0,100;50,50;100,0" 
            dur="2s" 
            repeatCount="indefinite"
          />
        </path>

        {/* DNA Helix Strands */}
        <g className="opacity-60">
          <path
            d="M20 30C25 35 25 45 20 50C25 55 25 65 20 70"
            stroke="url(#primaryGradient)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M100 50C95 55 95 65 100 70C95 75 95 85 100 90"
            stroke="url(#primaryGradient)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Health Plus Signs */}
        <g className="opacity-70" fill="url(#heartGradient)">
          <rect x="25" y="25" width="2" height="8" rx="1" />
          <rect x="21" y="27" width="8" height="2" rx="1" />
          <rect x="95" y="85" width="2" height="8" rx="1" />
          <rect x="91" y="87" width="8" height="2" rx="1" />
        </g>

        {/* Sparkle/Star Effects */}
        <g className="opacity-80">
          <circle cx="90" cy="30" r="2" fill="#F59E0B">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="30" cy="90" r="1.5" fill="#10B981">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="95" cy="75" r="1.5" fill="#8B5CF6">
            <animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="25" cy="45" r="2" fill="#3B82F6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* Central Glow Effect */}
        <circle 
          cx="60" 
          cy="60" 
          r="8" 
          fill="url(#primaryGradient)" 
          className="opacity-30"
          filter="url(#glow)"
        >
          <animate attributeName="r" values="6;10;6" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.2;0.4;0.2" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

export default HealthMateLogo;