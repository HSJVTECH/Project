import { useState, useEffect, useRef, useMemo } from 'react';
import { throttle } from '../utils/helpers';

/**
 * useMousePosition — tracks mouse / pointer position.
 * Returns { x, y } in pixels and { normalizedX, normalizedY } in [-1, 1].
 * On touch devices returns the last touch position.
 */
export default function useMousePosition() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [normalized, setNormalized] = useState({ x: 0, y: 0 });
  const frameRef = useRef(null);

  const handleMove = useMemo(
    () =>
      throttle((clientX, clientY) => {
        // Cancel any pending rAF
        if (frameRef.current) cancelAnimationFrame(frameRef.current);

        frameRef.current = requestAnimationFrame(() => {
          setPosition({ x: clientX, y: clientY });
          setNormalized({
            x: (clientX / window.innerWidth) * 2 - 1,
            y: -(clientY / window.innerHeight) * 2 + 1,
          });
        });
      }, 16), // ~60fps throttle
    []
  );

  useEffect(() => {
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onTouchMove = (e) => {
      if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [handleMove]);

  return { position, normalized };
}
