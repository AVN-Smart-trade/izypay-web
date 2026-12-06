import { useEffect, useState, type ImgHTMLAttributes } from 'react';
import type { PhotoSource } from '../../lib/images';

interface PhotoProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  /** Shown if `src` fails to load (missing file, offline, blocked). */
  fallback?: string;
}

/** An <img> that swaps to its fallback once instead of showing a broken-image icon. */
export function Photo({ src, fallback, alt = '', className, onError, ...rest }: PhotoProps) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);

  return (
    <img
      src={current}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        if (fallback && current !== fallback) setCurrent(fallback);
        onError?.(e);
      }}
      {...rest}
    />
  );
}

/** Convenience wrapper for the named photos in lib/images. */
export function NamedPhoto({ photo, ...rest }: { photo: PhotoSource } & Omit<PhotoProps, 'src' | 'fallback'>) {
  return <Photo src={photo.src} fallback={photo.fallback} {...rest} />;
}