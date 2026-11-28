import React, { useState } from 'react';
import tontonMascot from '../assets/tonton_genie.png';
import { Smile, Sparkles } from 'lucide-react';

interface TontonPhotoProps {
  className?: string;
  alt?: string;
  isSmiling?: boolean;
}

export const TontonPhoto: React.FC<TontonPhotoProps> = ({
  className = 'w-full h-full object-cover object-top',
  alt = 'Tonton Génie - Arbitre Officiel Afri Génie',
  isSmiling = false,
}) => {
  // Try imported Vite bundle first, fallback to public path, then fallback to SVG
  const [imgSrc, setImgSrc] = useState<string>(tontonMascot);
  const [errorCount, setErrorCount] = useState<number>(0);

  const handleError = () => {
    if (errorCount === 0) {
      // First fallback: try public path
      setErrorCount(1);
      setImgSrc('/assets/aistudio/file_00000000575482088eddb6d1c7efe657_db3c606d.png');
    } else {
      // Second fallback: mark as fully errored so vector avatar renders
      setErrorCount(2);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {errorCount >= 2 ? (
        <div className={`flex items-center justify-center bg-stone-900 border border-amber-500/40 text-amber-400 ${className}`}>
          <div className="text-center p-1">
            <div className="text-xs font-black tracking-widest text-amber-300 uppercase">AFRI GÉNIE</div>
            <div className="text-[10px] text-amber-400 font-bold">★ TONTON ★</div>
          </div>
        </div>
      ) : (
        <img
          src={imgSrc}
          alt={alt}
          loading="eager"
          onError={handleError}
          className={`${className} ${isSmiling ? 'scale-105 brightness-110 contrast-105 transition-all duration-300' : 'transition-all duration-300'}`}
        />
      )}

      {/* Radiant Smile Overlay when Tonton Génie smiles for good answer */}
      {isSmiling && (
        <div className="absolute inset-0 bg-gradient-to-t from-amber-500/30 via-transparent to-amber-300/20 pointer-events-none flex items-end justify-center pb-1">
          <div className="bg-amber-400 text-stone-950 rounded-full px-1.5 py-0.5 text-[9px] font-black flex items-center gap-0.5 shadow-md animate-bounce">
            <Smile className="w-2.5 h-2.5" />
            <span>SOURIRE !</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TontonPhoto;
