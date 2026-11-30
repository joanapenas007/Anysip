import React, { useState } from 'react';
import { MediaAsset } from '../types/anysip';
import { MotifVector } from './BrandMark';

interface MediaFrameProps {
  media: MediaAsset;
  className?: string;
  imgClassName?: string;
  showMarkerTag?: boolean;
  compactMarker?: boolean;
  surface?: 'transparent' | 'canvas' | 'lime' | 'blush' | 'dark';
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  media,
  className = '',
  imgClassName = '',
  showMarkerTag = true,
  compactMarker = false,
  surface = 'transparent',
}) => {
  const [hasError, setHasError] = useState(false);

  const showNeutralMarker = !media.src || hasError;

  const surfaceClass =
    surface === 'lime'
      ? 'bg-lime'
      : surface === 'blush'
        ? 'bg-blush'
        : surface === 'dark'
          ? 'bg-olive'
          : surface === 'canvas'
            ? 'bg-canvas'
            : 'bg-transparent';

  if (showNeutralMarker) {
    return (
      <div
        role="img"
        aria-label={media.alt}
        className={`relative overflow-hidden bg-canvas flex flex-col items-center justify-center border border-olive/20 ${className}`}
      >
        <div className="relative z-10 flex flex-col items-center justify-center px-2 text-center">
          <MotifVector
            motif={media.motif}
            className={compactMarker ? 'w-7 h-7' : 'w-12 h-12 md:w-14 md:h-14'}
          />
          {showMarkerTag && !compactMarker && (
            <span className="mt-2 font-mono text-[10px] tracking-tight text-olive/70 leading-tight">
              marcador neutro · exemplo
            </span>
          )}
        </div>
      </div>
    );
  }

  const isTransparentCutout = Boolean(media.src?.includes('/cutouts/'));

  return (
    <div
      className={`relative ${isTransparentCutout ? 'overflow-visible' : 'overflow-hidden'} ${surfaceClass} ${className}`}
    >
      <img
        src={media.src ?? undefined}
        alt={media.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          objectPosition: media.objectPosition ?? 'center',
          transform: media.zoomScale ? `scale(${media.zoomScale})` : undefined,
        }}
        className={`w-full h-full transition-transform duration-300 ease-out ${
          isTransparentCutout
            ? 'object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.36)]'
            : media.blendMultiply
              ? 'object-contain p-2 md:p-4 mix-blend-multiply'
              : 'object-cover'
        } ${imgClassName}`}
      />
    </div>
  );
};
