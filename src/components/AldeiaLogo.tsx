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
      aria-label="Logo Chama a Vet PG"
    >
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="#0E2D1D"
        stroke="#E2B263"
        strokeWidth="3.5"
      />
      {/* Shield & medical home cross emblem inspired by reference crest */}
      <path
        d="M28 38C28 31 38 25 50 25C62 25 72 31 72 38V53C72 67 60 76 50 80C40 76 28 67 28 53V38Z"
        fill="#134229"
        stroke="#FAF5EB"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Veterinary cross */}
      <path
        d="M50 37V61M38 49H62"
        stroke="#E2B263"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      {/* Subtle home roof accent */}
      <path
        d="M37 35L50 25L63 35"
        stroke="#E2B263"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
