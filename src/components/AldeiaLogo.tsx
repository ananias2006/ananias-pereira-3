import React, { useState } from 'react';
import { MEDIA_ASSETS } from '../assets/media';

interface AldeiaLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<AldeiaLogoProps> = ({ size = 44, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`shrink-0 ${className}`}
        aria-label="Logo Amoy Creche e Hotel"
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="#361054"
          stroke="#F6B61D"
          strokeWidth="3.5"
        />
        <ellipse cx="50" cy="61" rx="18" ry="15" fill="#F6B61D" />
        <ellipse cx="31" cy="41" rx="6.2" ry="8.2" transform="rotate(-22 31 41)" fill="#F6B61D" />
        <ellipse cx="44" cy="32" rx="6.2" ry="8.5" transform="rotate(-7 44 32)" fill="#F6B61D" />
        <ellipse cx="57" cy="32" rx="6.2" ry="8.5" transform="rotate(7 57 32)" fill="#F6B61D" />
        <ellipse cx="69" cy="41" rx="6.2" ry="8.2" transform="rotate(22 69 41)" fill="#F6B61D" />
      </svg>
    );
  }

  return (
    <img
      src={MEDIA_ASSETS.amoyLogo}
      alt="Logo Amoy Creche e Hotel"
      width={size}
      height={size}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      style={{ width: size, height: size }}
      className={`shrink-0 rounded-full object-cover ring-2 ring-[#F6B61D]/80 bg-[#4E1A74] ${className}`}
    />
  );
};
