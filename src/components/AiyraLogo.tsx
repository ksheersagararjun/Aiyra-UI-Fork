import React from 'react';

interface AiyraLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const AiyraLogo: React.FC<AiyraLogoProps> = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: { width: 32, height: 32 },
    md: { width: 40, height: 40 },
    lg: { width: 48, height: 48 },
    xl: { width: 64, height: 64 }
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        width={sizes[size].width}
        height={sizes[size].height}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-lg"
      >
        {/* Metallic Gold Twisted Ribbon Design */}
        <g filter="url(#luxuryGlow)">
          
          {/* First Ribbon - Front flowing curve */}
          <path
            d="M12 8 C16 6, 20 8, 24 12 C28 16, 32 14, 36 18 C40 22, 36 26, 32 28 C28 30, 24 28, 20 32 C16 36, 12 34, 8 38 C12 36, 16 38, 20 34 C24 30, 28 32, 32 30 C36 28, 40 30, 36 26 C32 22, 28 24, 24 20 C20 16, 16 18, 12 14 C8 10, 12 8, 12 8 Z"
            fill="url(#metallicGoldFront)"
            stroke="url(#goldHighlightStroke)"
            strokeWidth="0.5"
            opacity="0.95"
          />
          
          {/* Second Ribbon - Back flowing curve (intertwined) */}
          <path
            d="M36 8 C32 6, 28 8, 24 12 C20 16, 16 14, 12 18 C8 22, 12 26, 16 28 C20 30, 24 28, 28 32 C32 36, 36 34, 40 38 C36 36, 32 38, 28 34 C24 30, 20 32, 16 30 C12 28, 8 30, 12 26 C16 22, 20 24, 24 20 C28 16, 32 18, 36 14 C40 10, 36 8, 36 8 Z"
            fill="url(#metallicGoldBack)"
            stroke="url(#goldShineStroke)"
            strokeWidth="0.5"
            opacity="0.9"
          />
          
          {/* Central intersection highlights */}
          <ellipse
            cx="24" cy="20" rx="4" ry="2"
            fill="url(#centerGoldGlow)"
            opacity="0.8"
          />
          
          {/* Ribbon depth shadows */}
          <path
            d="M20 16 C22 14, 26 16, 28 18 C26 20, 22 18, 20 16"
            fill="url(#goldShadow)"
            opacity="0.6"
          />
          
          <path
            d="M20 24 C22 26, 26 24, 28 22 C26 20, 22 22, 20 24"
            fill="url(#goldShadow)"
            opacity="0.6"
          />
          
          {/* Metallic surface highlights */}
          <path
            d="M14 10 C16 8, 18 10, 20 12 C18 14, 16 12, 14 10"
            fill="url(#metallicShine)"
            opacity="0.9"
          />
          
          <path
            d="M28 12 C30 10, 32 12, 34 14 C32 16, 30 14, 28 12"
            fill="url(#metallicShine)"
            opacity="0.9"
          />
          
          <path
            d="M14 30 C16 32, 18 30, 20 28 C18 26, 16 28, 14 30"
            fill="url(#metallicShine)"
            opacity="0.9"
          />
          
          <path
            d="M28 28 C30 30, 32 28, 34 26 C32 24, 30 26, 28 28"
            fill="url(#metallicShine)"
            opacity="0.9"
          />
          
          {/* Edge highlights for 3D effect */}
          <path
            d="M12 12 C16 10, 20 14, 24 16 C28 18, 32 16, 36 18"
            stroke="url(#edgeHighlight)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.8"
            strokeLinecap="round"
          />
          
          <path
            d="M36 12 C32 10, 28 14, 24 16 C20 18, 16 16, 12 18"
            stroke="url(#edgeHighlight)"
            strokeWidth="1.5"
            fill="none"
            opacity="0.7"
            strokeLinecap="round"
          />
          
          {/* Flowing connection curves */}
          <path
            d="M16 22 C20 20, 24 22, 28 20 C24 18, 20 20, 16 22"
            fill="url(#flowGoldGradient)"
            opacity="0.6"
          />
          
          {/* Subtle texture lines */}
          <path
            d="M18 18 C20 16, 22 18, 24 16 C26 18, 28 16, 30 18"
            stroke="url(#textureStroke)"
            strokeWidth="0.5"
            fill="none"
            opacity="0.4"
          />
          
          <path
            d="M18 22 C20 24, 22 22, 24 24 C26 22, 28 24, 30 22"
            stroke="url(#textureStroke)"
            strokeWidth="0.5"
            fill="none"
            opacity="0.4"
          />
          
          {/* Central shine point */}
          <circle
            cx="24" cy="20" r="2"
            fill="url(#centerShine)"
            opacity="0.95"
          />
          
          {/* Accent shine dots */}
          <circle cx="18" cy="14" r="1" fill="url(#accentShine)" opacity="0.8" />
          <circle cx="30" cy="14" r="1" fill="url(#accentShine)" opacity="0.8" />
          <circle cx="18" cy="26" r="1" fill="url(#accentShine)" opacity="0.8" />
          <circle cx="30" cy="26" r="1" fill="url(#accentShine)" opacity="0.8" />
          
        </g>
        
        {/* Gradient and effect definitions */}
        <defs>
          
          {/* Front Ribbon Metallic Gold */}
          <linearGradient id="metallicGoldFront" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4e4a6" />
            <stop offset="20%" stopColor="#e6c654" />
            <stop offset="40%" stopColor="#d4af37" />
            <stop offset="60%" stopColor="#b8941f" />
            <stop offset="80%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#e6c654" />
          </linearGradient>
          
          {/* Back Ribbon Metallic Gold */}
          <linearGradient id="metallicGoldBack" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e6c654" />
            <stop offset="20%" stopColor="#d4af37" />
            <stop offset="40%" stopColor="#b8941f" />
            <stop offset="60%" stopColor="#d4af37" />
            <stop offset="80%" stopColor="#e6c654" />
            <stop offset="100%" stopColor="#f4e4a6" />
          </linearGradient>
          
          {/* Center Gold Glow */}
          <radialGradient id="centerGoldGlow" cx="50%" cy="30%" r="80%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#f4e4a6" />
            <stop offset="70%" stopColor="#e6c654" />
            <stop offset="100%" stopColor="#d4af37" />
          </radialGradient>
          
          {/* Gold Shadow */}
          <linearGradient id="goldShadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b8941f" />
            <stop offset="50%" stopColor="#996f1a" />
            <stop offset="100%" stopColor="#b8941f" />
          </linearGradient>
          
          {/* Metallic Shine */}
          <radialGradient id="metallicShine" cx="50%" cy="20%" r="70%">
            <stop offset="0%" stopColor="#ffffff" opacity="0.9" />
            <stop offset="50%" stopColor="#f4e4a6" />
            <stop offset="100%" stopColor="#e6c654" />
          </radialGradient>
          
          {/* Edge Highlight */}
          <linearGradient id="edgeHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f4e4a6" />
            <stop offset="100%" stopColor="#e6c654" />
          </linearGradient>
          
          {/* Flow Gold Gradient */}
          <linearGradient id="flowGoldGradient" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#e6c654" />
            <stop offset="50%" stopColor="#f4e4a6" />
            <stop offset="100%" stopColor="#e6c654" />
          </linearGradient>
          
          {/* Center Shine */}
          <radialGradient id="centerShine" cx="50%" cy="30%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#f4e4a6" />
            <stop offset="100%" stopColor="#e6c654" />
          </radialGradient>
          
          {/* Accent Shine */}
          <radialGradient id="accentShine" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" opacity="0.9" />
            <stop offset="100%" stopColor="#f4e4a6" />
          </radialGradient>
          
          {/* Stroke Gradients */}
          <linearGradient id="goldHighlightStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f4e4a6" />
            <stop offset="100%" stopColor="#e6c654" />
          </linearGradient>
          
          <linearGradient id="goldShineStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" opacity="0.8" />
            <stop offset="100%" stopColor="#f4e4a6" />
          </linearGradient>
          
          <linearGradient id="textureStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#b8941f" />
          </linearGradient>
          
          {/* Luxury Glow Effect */}
          <filter id="luxuryGlow">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#d4af37" floodOpacity="0.3"/>
            <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#1a237e" floodOpacity="0.1"/>
          </filter>
          
          {/* Metallic Shimmer Effect */}
          <filter id="metallicShimmer">
            <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          
        </defs>
        
        {/* Background subtle metallic glow */}
        <circle
          cx="24" cy="24" r="20"
          fill="url(#centerGoldGlow)"
          opacity="0.08"
        />
        
        {/* Outer shimmer ring */}
        <circle
          cx="24" cy="24" r="22"
          stroke="url(#flowGoldGradient)"
          strokeWidth="0.5"
          fill="none"
          opacity="0.2"
        />
        
      </svg>
    </div>
  );
};

export default AiyraLogo;