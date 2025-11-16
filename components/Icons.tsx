
import React from 'react';

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M27.427 3.122a3.5 3.5 0 0 0-2.47-2.47C22.768 0 14 0 14 0S5.232 0 3.043.652a3.5 3.5 0 0 0-2.47 2.47C0 5.31 0 10 0 10s0 4.69.573 6.878a3.5 3.5 0 0 0 2.47 2.47C5.232 20 14 20 14 20s8.768 0 10.957-.652a3.5 3.5 0 0 0 2.47-2.47C28 14.69 28 10 28 10s0-4.69-.573-6.878Z" fill="#FF0000"/>
    <path d="M11.2 14.286 18.4 10l-7.2-4.286v8.572Z" fill="#fff"/>
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 28 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.429 0H14v15.667c0 4.61-3.77 8.333-8.428 8.333a8.38 8.38 0 0 1-5.572-2.147v-4.998a3.34 3.34 0 0 0 3.328 1.95c1.857 0 3.36-1.49 3.36-3.333V0h5.314v10.667h5.21c.045-1.84.1-3.693.18-5.556a5.55 5.55 0 0 1 5.485-5.11h.001v5.111c-1.857 0-3.36 1.49-3.36 3.333S26.143 12 28 12V6.667a6.66 6.66 0 0 0-6.667-6.667h-1.904Z" fill="url(#a)"/>
    <defs>
      <linearGradient id="a" x1="0" y1="0" x2="33" y2="35" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00F2EA"/>
        <stop offset="1" stopColor="#FF0050"/>
      </linearGradient>
    </defs>
  </svg>
);

export const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0h18M-4.5 12h22.5" />
  </svg>
);

export const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

export const BoltIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
  </svg>
);

export const ChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
);
