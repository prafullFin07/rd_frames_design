import React, { useState, useEffect } from 'react';
import { ImageOff, ImageIcon } from 'lucide-react';

interface ImageWithLoaderProps {
  src: string;
  alt: string;
  className?: string; // Classes for the wrapper container
  imageClassName?: string; // Classes specifically for the img element
  priority?: boolean; // If true, sets loading="eager"
}

const ImageWithLoader: React.FC<ImageWithLoaderProps> = ({ 
  src, 
  alt, 
  className = "",
  imageClassName = "",
  priority = false
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    
    // Check if the image is already in the cache
    const img = new Image();
    img.src = src;
    if (img.complete) {
      setIsLoading(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-gray-100 ${className}`}>
      {/* Sophisticated Loading Skeleton */}
      {isLoading && (
        <div className="absolute inset-0 z-10 bg-gray-200 overflow-hidden">
          {/* Shimmer Gradient */}
          <div 
            className="absolute inset-0 bg-gradient-to-r from-gray-200 via-white/40 to-gray-200 animate-shimmer"
            style={{ transform: 'skewX(-20deg)' }}
          ></div>
          
          {/* Placeholder Icon */}
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <ImageIcon size={32} className="text-gray-400" />
          </div>
        </div>
      )}
      
      {/* Error Fallback */}
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 text-gray-400 p-4 text-center z-20">
          <ImageOff size={24} className="mb-2 opacity-50" />
          <span className="text-[10px] uppercase tracking-wider font-medium">Unavailable</span>
        </div>
      ) : (
        /* Actual Image */
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={`w-full h-full object-cover transition-opacity duration-700 ease-out ${isLoading ? 'opacity-0' : 'opacity-100'} ${imageClassName}`}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
        />
      )}
    </div>
  );
};

export default ImageWithLoader;