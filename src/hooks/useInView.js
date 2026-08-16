import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * useInView — detect when an element enters/exits the viewport.
 *
 * @param {object} options
 * @param {number} [options.threshold=0.1] - Visibility threshold 0–1
 * @param {string} [options.rootMargin='0px'] - Margin around the root
 * @param {boolean} [options.once=true] - Stop observing after first intersection
 * @param {boolean} [options.triggerOnce=true] - Alias for once
 * @returns {{ ref: React.RefObject, inView: boolean, entry: IntersectionObserverEntry }}
 */
export default function useInView({
  threshold = 0.1,
  rootMargin = '0px 0px -80px 0px',
  once = true,
  triggerOnce,
} = {}) {
  const [inView, setInView] = useState(false);
  const [entry, setEntry] = useState(null);
  const ref = useRef(null);
  const observerRef = useRef(null);

  const shouldTriggerOnce = triggerOnce !== undefined ? triggerOnce : once;

  const observe = useCallback(() => {
    const el = ref.current;
    if (!el) return;

    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    observerRef.current = new IntersectionObserver(
      ([observerEntry]) => {
        setEntry(observerEntry);
        const isIntersecting = observerEntry.isIntersecting;
        setInView(isIntersecting);

        if (isIntersecting && shouldTriggerOnce) {
          observerRef.current?.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observerRef.current.observe(el);
  }, [threshold, rootMargin, shouldTriggerOnce]);

  useEffect(() => {
    observe();
    return () => observerRef.current?.disconnect();
  }, [observe]);

  return { ref, inView, entry };
}

/**
 * useInViewMultiple — run an array of inView checks at once.
 * Returns an array of { ref, inView } objects.
 * @param {number} count
 * @param {object} options
 * @returns {Array<{ ref: React.RefObject, inView: boolean }>}
 */
export function useInViewMultiple(count, options = {}) {
  return Array.from({ length: count }, () =>
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useInView(options)
  );
}
