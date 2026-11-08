import { useState } from 'react';
import { siteConfig } from '../config/siteConfig.js';

// Shows a photo, or a plain colour placeholder if the file is missing.
export default function Photo({ src, alt, tone = 'sand', priority = false, className = '' }) {
  const [failed, setFailed] = useState(!src);
  const showLabel = siteConfig.demo.showReviewFlags;

  return (
    <div className={`photo photo--${tone} ${className}`.trim()}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
      {failed && showLabel && (
        <span className="photo__label" role="img" aria-label={alt}>
          Photo to come
        </span>
      )}
    </div>
  );
}
