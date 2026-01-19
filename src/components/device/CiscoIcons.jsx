import React from 'react';

export const CiscoIcons = {
    Router: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Cylinder Body */}
            <circle cx="50" cy="50" r="45" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <path d="M20 50 L80 50 M50 20 L50 80" stroke="#334155" strokeWidth="1" opacity="0.5" />
            {/* Arrows (Router Symbol) */}
            <path d="M35 50 L65 50 M60 45 L65 50 L60 55" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50 65 L50 35 M45 40 L50 35 L55 40" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    Switch: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Square/Box Body */}
            <rect x="15" y="25" width="70" height="50" rx="4" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            {/* Switch Arrows */}
            <path d="M30 40 L70 40 M65 35 L70 40 L65 45" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M70 60 L30 60 M35 65 L30 60 L35 55" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    PC: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Monitor */}
            <rect x="20" y="20" width="60" height="45" rx="2" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <rect x="25" y="25" width="50" height="35" fill="#0f172a" />
            {/* Stand */}
            <path d="M50 65 L50 75 M35 75 L65 75" stroke="#3b82f6" strokeWidth="2" />
        </svg>
    ),
    Hub: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="35" width="60" height="30" rx="0" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <path d="M30 35 L30 65 M50 35 L50 65 M70 35 L70 65" stroke="#334155" strokeWidth="2" />
            {/* Hub Single Arrow */}
            <path d="M35 50 L65 50 M60 45 L65 50 L60 55" stroke="#3b82f6" strokeWidth="3" />
        </svg>
    ),
    Laptop: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Screen */}
            <rect x="20" y="25" width="60" height="40" rx="2" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <rect x="25" y="30" width="50" height="30" fill="#0f172a" />
            {/* Base */}
            <path d="M15 65 L85 65 L90 75 L10 75 Z" fill="#334155" stroke="#3b82f6" strokeWidth="2" />
        </svg>
    ),
    Server: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Tower */}
            <rect x="30" y="15" width="40" height="70" rx="2" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            {/* Ventilation/Drive slots */}
            <rect x="35" y="25" width="30" height="5" fill="#334155" />
            <rect x="35" y="35" width="30" height="5" fill="#334155" />
            <rect x="35" y="45" width="30" height="5" fill="#334155" />

            <circle cx="50" cy="75" r="3" fill="#3b82f6" />
        </svg>
    ),
    Smartphone: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="35" y="20" width="30" height="60" rx="4" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <rect x="38" y="25" width="24" height="45" fill="#0f172a" />
            <circle cx="50" cy="75" r="2" fill="#334155" />
        </svg>
    ),
    Tablet: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="25" y="20" width="50" height="60" rx="3" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <rect x="30" y="25" width="40" height="50" fill="#0f172a" />
        </svg>
    ),
    Cloud: ({ className }) => (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 60 A 20 20 0 0 1 25 30 A 25 25 0 0 1 65 30 A 20 20 0 0 1 75 60 Z" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
            <path d="M20 60 L80 60" stroke="#3b82f6" strokeWidth="2" />
        </svg>
    )
};
