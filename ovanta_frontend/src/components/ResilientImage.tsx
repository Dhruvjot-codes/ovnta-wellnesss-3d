import React, { useEffect, useRef, useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

const MAX_RETRIES = 3;

/**
 * Image component with automatic stalled/failed retry backoff and crisp decode fade-in.
 * Prevents blank or half-downloaded cards when an origin host throttles concurrent connections.
 */
export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  className = '',
  onLoad,
  onError,
  ...rest
}) => {
  const [attempt, setAttempt] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const timerRef = useRef<number | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setAttempt(0);
    setLoaded(false);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [src]);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, attempt]);

  const effectiveSrc =
    attempt > 0 && src.startsWith('/')
      ? `${src}${src.includes('?') ? '&' : '?'}r=${attempt}`
      : src;

  const handleLoad: React.ReactEventHandler<HTMLImageElement> = (e) => {
    setLoaded(true);
    onLoad?.(e);
  };

  const handleError: React.ReactEventHandler<HTMLImageElement> = (e) => {
    if (attempt < MAX_RETRIES) {
      const delay = 500 * Math.pow(2, attempt);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setAttempt((a) => a + 1);
      }, delay);
    }
    onError?.(e);
  };

  return (
    <img
      {...rest}
      ref={imgRef}
      src={effectiveSrc}
      className={`${className} resilient-img ${loaded ? 'is-img-ready' : 'is-img-pending'}`.trim()}
      onLoad={handleLoad}
      onError={handleError}
    />
  );
};
