import { useState, useEffect } from 'react';

/**
 * useScrollProgress — tracks scroll progress of the page or an element.
 * @returns {{ scrollY: number, scrollProgress: number, direction: 'up'|'down', isScrolled: boolean }}
 *  - scrollY: raw scrollY in pixels
 *  - scrollProgress: progress from 0 (top) to 1 (bottom)
 *  - direction: 'up' or 'down'
 *  - isScrolled: true if scrollY > threshold
 */
export default function useScrollProgress(threshold = 50) {
  const [state, setState] = useState({
    scrollY: 0,
    scrollProgress: 0,
    direction: 'down',
    isScrolled: false,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let rafId = null;

    const update = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
      const direction = scrollY > lastScrollY ? 'down' : 'up';
      const isScrolled = scrollY > threshold;

      setState({ scrollY, scrollProgress, direction, isScrolled });
      lastScrollY = scrollY;
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update(); // Initial call

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return state;
}
