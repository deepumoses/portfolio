/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export interface ProgressiveBlurProps {
  className?: string;
  height?: string;
  position?: 'top' | 'bottom' | 'both';
  blurLevels?: number[];
  isFixed?: boolean;
}

export const ProgressiveBlur: React.FC<ProgressiveBlurProps> = ({
  className = '',
  height = '30%',
  position = 'bottom',
  blurLevels = [0.5, 1, 2, 4, 8, 16, 32, 64],
  isFixed = false,
}) => {
  const levels = blurLevels.length >= 3 ? blurLevels : [0.5, 2, 8, 24];
  const step = 100 / levels.length;
  const middleLayers = levels.slice(1, -1);

  const positionClass =
    position === 'top'
      ? 'top-0'
      : position === 'bottom'
        ? 'bottom-0'
        : 'inset-y-0';

  const firstMask =
    position === 'bottom'
      ? `linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) ${step}%, rgba(0,0,0,1) ${step * 2}%, rgba(0,0,0,0) ${step * 3}%)`
      : position === 'top'
        ? `linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) ${step}%, rgba(0,0,0,1) ${step * 2}%, rgba(0,0,0,0) ${step * 3}%)`
        : `linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,1) 5%, rgba(0,0,0,1) 95%, rgba(0,0,0,0) 100%)`;

  const lastStart = Math.max(0, 100 - step * 2);
  const lastMid = Math.max(0, 100 - step);
  const lastMask =
    position === 'bottom'
      ? `linear-gradient(to bottom, rgba(0,0,0,0) ${lastStart}%, rgba(0,0,0,1) ${lastMid}%, rgba(0,0,0,1) 100%)`
      : position === 'top'
        ? `linear-gradient(to top, rgba(0,0,0,0) ${lastStart}%, rgba(0,0,0,1) ${lastMid}%, rgba(0,0,0,1) 100%)`
        : undefined;

  return (
    <div
      aria-hidden="true"
      className={`gradient-blur pointer-events-none ${isFixed ? 'fixed' : 'absolute'} inset-x-0 z-30 ${positionClass} ${className}`}
      style={{
        height: position === 'both' ? '100%' : height,
      }}
    >
      {/* First subtle blur layer */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          backdropFilter: `blur(${levels[0]}px)`,
          WebkitBackdropFilter: `blur(${levels[0]}px)`,
          maskImage: firstMask,
          WebkitMaskImage: firstMask,
        }}
      />

      {/* Intermediate progressive blur layers */}
      {middleLayers.map((blurPx, idx) => {
        const blurIndex = idx + 1;
        const startPercent = blurIndex * step;
        const midPercent = (blurIndex + 1) * step;
        const endPercent = (blurIndex + 2) * step;
        const fadeOutPercent = Math.min(100, endPercent + step);

        const maskGradient =
          position === 'bottom'
            ? `linear-gradient(to bottom, rgba(0,0,0,0) ${startPercent}%, rgba(0,0,0,1) ${midPercent}%, rgba(0,0,0,1) ${endPercent}%, rgba(0,0,0,0) ${fadeOutPercent}%)`
            : position === 'top'
              ? `linear-gradient(to top, rgba(0,0,0,0) ${startPercent}%, rgba(0,0,0,1) ${midPercent}%, rgba(0,0,0,1) ${endPercent}%, rgba(0,0,0,0) ${fadeOutPercent}%)`
              : `linear-gradient(rgba(0,0,0,0) ${startPercent}%, rgba(0,0,0,1) ${midPercent}%, rgba(0,0,0,1) ${endPercent}%, rgba(0,0,0,0) ${fadeOutPercent}%)`;

        return (
          <div
            key={blurIndex}
            className="absolute inset-0"
            style={{
              zIndex: blurIndex + 1,
              backdropFilter: `blur(${blurPx}px)`,
              WebkitBackdropFilter: `blur(${blurPx}px)`,
              maskImage: maskGradient,
              WebkitMaskImage: maskGradient,
            }}
          />
        );
      })}

      {/* Final heavy edge blur layer */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: levels.length,
          backdropFilter: `blur(${levels[levels.length - 1]}px)`,
          WebkitBackdropFilter: `blur(${levels[levels.length - 1]}px)`,
          maskImage: lastMask,
          WebkitMaskImage: lastMask,
        }}
      />
    </div>
  );
};

export default ProgressiveBlur;
