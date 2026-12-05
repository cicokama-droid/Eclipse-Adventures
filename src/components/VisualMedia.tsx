import React, { useState } from 'react';
import { Compass } from 'lucide-react';
import { MediaVisual, SceneArtId } from '../data/travelData';

interface VisualMediaProps {
  media: MediaVisual;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

const SceneArt: React.FC<{ artId: SceneArtId; alt: string }> = ({ artId, alt }) => {
  switch (artId) {
    case 'nakuru':
      return (
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full object-cover"
          role="img"
          aria-label={alt}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="nakuruSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F1E9" />
              <stop offset="55%" stopColor="#F8D9A8" />
              <stop offset="100%" stopColor="#F5A21B" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#nakuruSky)" />
          <circle cx="580" cy="180" r="68" fill="#F5A21B" opacity="0.85" />
          <path d="M0 320 Q180 265 380 300 T800 285 L800 400 L0 400 Z" fill="#263B2D" opacity="0.22" />
          <path d="M0 355 Q240 315 520 350 T800 340 L800 420 L0 420 Z" fill="#263B2D" opacity="0.45" />
          <rect y="395" width="800" height="205" fill="#263B2D" opacity="0.82" />
          <ellipse cx="400" cy="465" rx="340" ry="38" fill="#F5A21B" opacity="0.22" />
          <path d="M130 395 L130 330 M130 342 L95 322 M130 346 L165 324" stroke="#263B2D" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="130" cy="316" rx="58" ry="13" fill="#263B2D" />
          <g fill="#F5F1E9" opacity="0.92">
            <path d="M470 462 C470 448 478 446 481 455 L482 478 M475 462 L475 480" stroke="#F5F1E9" strokeWidth="2.5" fill="none" />
            <circle cx="477" cy="451" r="4.5" />
            <path d="M510 468 C510 454 518 452 521 461 L522 484 M515 468 L515 486" stroke="#F5F1E9" strokeWidth="2.5" fill="none" />
            <circle cx="517" cy="457" r="4.5" />
            <path d="M552 460 C552 446 560 444 563 453 L564 476 M557 460 L557 478" stroke="#F5F1E9" strokeWidth="2.5" fill="none" />
            <circle cx="559" cy="449" r="4.5" />
          </g>
        </svg>
      );

    case 'tsavo':
      return (
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full object-cover"
          role="img"
          aria-label={alt}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="tsavoSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#263B2D" />
              <stop offset="58%" stopColor="#71300F" />
              <stop offset="100%" stopColor="#F5A21B" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#tsavoSky)" />
          <circle cx="240" cy="240" r="88" fill="#F5A21B" opacity="0.92" />
          <path d="M0 370 Q200 325 460 360 T800 345 L800 600 L0 600 Z" fill="#71300F" />
          <path d="M0 430 Q300 400 580 435 T800 420 L800 600 L0 600 Z" fill="#4E2009" />
          {/* Baobab silhouette */}
          <path
            d="M575 435 L582 295 L540 245 M588 295 L638 242 M585 280 L592 225"
            stroke="#263B2D"
            strokeWidth="16"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="568" y="305" width="32" height="130" rx="8" fill="#263B2D" />
          <circle cx="545" cy="235" r="28" fill="#263B2D" />
          <circle cx="592" cy="215" r="34" fill="#263B2D" />
          <circle cx="640" cy="238" r="26" fill="#263B2D" />
        </svg>
      );

    case 'cultural':
      return (
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full object-cover"
          role="img"
          aria-label={alt}
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#71300F" />
          <rect y="0" width="800" height="110" fill="#263B2D" />
          <rect y="490" width="800" height="110" fill="#263B2D" />
          <circle cx="400" cy="300" r="150" fill="#F5A21B" />
          <circle cx="400" cy="300" r="110" fill="#F5F1E9" />
          <circle cx="400" cy="300" r="68" fill="#71300F" />
          <circle cx="400" cy="300" r="28" fill="#F5A21B" />
          <path d="M70 110 L130 60 L190 110 M250 110 L310 60 L370 110 M430 110 L490 60 L550 110 M610 110 L670 60 L730 110" stroke="#F5A21B" strokeWidth="6" fill="none" />
          <path d="M70 490 L130 540 L190 490 M250 490 L310 540 L370 490 M430 490 L490 540 L550 490 M610 490 L670 540 L730 490" stroke="#F5A21B" strokeWidth="6" fill="none" />
        </svg>
      );

    case 'family':
    default:
      return (
        <svg
          viewBox="0 0 800 600"
          className="w-full h-full object-cover"
          role="img"
          aria-label={alt}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="familySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5F1E9" />
              <stop offset="65%" stopColor="#F5A21B" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#71300F" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#familySky)" />
          <circle cx="400" cy="270" r="105" fill="#F5A21B" />
          <path d="M0 375 Q220 340 460 368 T800 355 L800 600 L0 600 Z" fill="#263B2D" />
          <path d="M180 375 L180 260 M180 280 L120 245 M180 286 L245 248" stroke="#263B2D" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="182" cy="238" rx="95" ry="22" fill="#263B2D" />
          <path d="M460 440 C480 415 510 415 526 440 L526 490 L512 490 L512 465 L480 465 L480 490 L465 490 Z" fill="#F5F1E9" opacity="0.9" />
          <path d="M555 455 C568 438 588 438 598 455 L598 490 L588 490 L588 472 L566 472 L566 490 L555 490 Z" fill="#F5F1E9" opacity="0.9" />
        </svg>
      );
  }
};

export const VisualMedia: React.FC<VisualMediaProps> = ({
  media,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (media.type === 'art' && media.artId) {
    return (
      <div className={`relative overflow-hidden bg-[#F5F1E9] ${className}`}>
        <SceneArt artId={media.artId} alt={media.alt} />
      </div>
    );
  }

  if (hasError || !media.src) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#263B2D] via-[#344E3D] to-[#71300F] flex flex-col items-center justify-center p-6 text-center text-[#F5F1E9] ${className}`}
        role="img"
        aria-label={media.alt}
      >
        <Compass className="w-8 h-8 text-[#F5A21B] mb-2" aria-hidden="true" />
        <span className="font-serif text-sm font-medium max-w-xs">{media.alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#263B2D]/10 ${className}`}>
      <img
        src={media.src}
        alt={media.alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
