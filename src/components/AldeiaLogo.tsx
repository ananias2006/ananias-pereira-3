import React from 'react';

interface AldeiaLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<AldeiaLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Logo Hotel da Tia Mary"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="#4A2311"
        stroke="#E6A95C"
        strokeWidth="3.5"
      />
      {/* Cozy home roof silhouette */}
      <path
        d="M23 48L50 25L77 48"
        stroke="#FAF1E2"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Warm golden paw print inside the cozy home */}
      <ellipse cx="50" cy="66" rx="13" ry="10.5" fill="#E6A95C" />
      <ellipse cx="36" cy="52" rx="4.5" ry="6" transform="rotate(-22 36 52)" fill="#E6A95C" />
      <ellipse cx="45.5" cy="45.5" rx="4.5" ry="6.2" transform="rotate(-7 45.5 45.5)" fill="#E6A95C" />
      <ellipse cx="55.5" cy="45.5" rx="4.5" ry="6.2" transform="rotate(7 55.5 45.5)" fill="#E6A95C" />
      <ellipse cx="64.5" cy="52" rx="4.5" ry="6" transform="rotate(22 64.5 52)" fill="#E6A95C" />
    </svg>
  );
};
