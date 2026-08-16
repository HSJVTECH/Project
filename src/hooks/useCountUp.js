import { useState, useEffect, useRef } from 'react';

/**
 * useCountUp — animated count-up effect.
 * Starts counting when the element enters the viewport.
 *
 * @param {object} options
 * @param {number} options.end - Target number
 * @param {number} [options.start=0] - Starting number
 * @param {number} [options.duration=2000] - Animation duration in ms
 * @param {boolean} [options.once=true] - Only animate once
 * @param {Function} [options.easingFn] - Custom easing function
 * @returns {{ count: number, ref: React.RefObject, isComplete: boolean }}
 */
export default function useCountUp({
  end,
  start = 0,
  duration = 2000,
  once = true,
  easingFn = easeOutExpo,
} = {}) {
  const [count, setCount] = useState(start);
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);
  const animRef = useRef(null);

  // IntersectionObserver to trigger when visible
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!hasStarted || !once) {
            setHasStarted(true);
          }
          if (once) observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, hasStarted]);

  // Count animation
  useEffect(() => {
    if (!hasStarted) return;

    setCount(start);
    setIsComplete(false);

    const startTime = performance.now();
    const range = end - start;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easingFn(progress);
      const current = Math.round(start + range * eased);

      setCount(current);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(tick);
      } else {
        setCount(end);
        setIsComplete(true);
      }
    };

    animRef.current = requestAnimationFrame(tick);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [hasStarted, end, start, duration, easingFn]);

  return { count, ref, isComplete };
}

// ─────────────────────────────────────────────
//  EASING FUNCTIONS
// ─────────────────────────────────────────────
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
