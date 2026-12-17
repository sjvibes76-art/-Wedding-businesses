import React, { useState } from 'react';
import { Flower2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  zoomOnHover?: boolean;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  zoomOnHover = true,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8E6E3] via-[#FFFAF5] to-[#C9D5C0]/30 text-[#4A2040] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Flower2 className="w-8 h-8 text-[#C98B8B] mb-2 stroke-[1.25]" aria-hidden="true" />
        <span className="font-serif text-base text-[#4A2040]/80 max-w-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F8E6E3]/40 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`${className} ${
          zoomOnHover
            ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
            : ''
        }`}
      />
    </div>
  );
};
