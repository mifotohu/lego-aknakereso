
import React from 'react';

export const LegoMinifigureIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="45" fill="#FBBF24" stroke="#374151" strokeWidth="5"/>
    <circle cx="35" cy="45" r="5" fill="#374151"/>
    <circle cx="65" cy="45" r="5" fill="#374151"/>
    <path d="M35 65 C 40 75, 60 75, 65 65" stroke="#374151" strokeWidth="5" fill="none" strokeLinecap="round"/>
  </svg>
);

export const LegoFlagIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="20" y1="85" x2="20" y2="15" stroke="#9CA3AF" strokeWidth="8" strokeLinecap="round"/>
    <polygon points="22,15 80,35 22,55" fill="#EF4444" />
  </svg>
);

export const HappyFaceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#FBBF24" stroke="#374151" strokeWidth="4"/>
    <circle cx="35" cy="42" r="6" fill="#374151"/>
    <circle cx="65" cy="42" r="6" fill="#374151"/>
    <path d="M30 65 C 40 80, 60 80, 70 65" stroke="#374151" strokeWidth="6" fill="none" strokeLinecap="round"/>
  </svg>
);

export const WorriedFaceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#FBBF24" stroke="#374151" strokeWidth="4"/>
    <circle cx="35" cy="42" r="6" fill="#374151"/>
    <circle cx="65" cy="42" r="6" fill="#374151"/>
    <path d="M40 70 C 45 65, 55 65, 60 70" stroke="#374151" strokeWidth="6" fill="none" strokeLinecap="round"/>
    <path d="M32 50 C 38 45, 42 45, 45 50" stroke="#374151" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M68 50 C 62 45, 58 45, 55 50" stroke="#374151" strokeWidth="4" fill="none" strokeLinecap="round"/>
  </svg>
);

export const CoolFaceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#FBBF24" stroke="#374151" strokeWidth="4"/>
    <rect x="22" y="35" width="25" height="15" rx="5" fill="#374151"/>
    <rect x="53" y="35" width="25" height="15" rx="5" fill="#374151"/>
    <path d="M30 68 C 40 78, 60 78, 70 68" stroke="#374151" strokeWidth="6" fill="none" strokeLinecap="round"/>
  </svg>
);

export const DeadFaceIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="48" fill="#FBBF24" stroke="#374151" strokeWidth="4"/>
    <path d="M28 35 L 42 49 M42 35 L 28 49" stroke="#374151" strokeWidth="6" strokeLinecap="round"/>
    <path d="M58 35 L 72 49 M72 35 L 58 49" stroke="#374151" strokeWidth="6" strokeLinecap="round"/>
    <path d="M35 75 C 40 65, 60 65, 65 75" stroke="#374151" strokeWidth="6" fill="none" strokeLinecap="round"/>
  </svg>
);
