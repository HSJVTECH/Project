/**
 * Acticos — Utility Helper Functions
 */

// ─────────────────────────────────────────────
//  CLASSNAMES UTILITY
// ─────────────────────────────────────────────
/**
 * Merge class names conditionally (lightweight cn utility).
 * @param  {...string|undefined|null|false} classes
 * @returns {string}
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

// ─────────────────────────────────────────────
//  NUMBER FORMATTING
// ─────────────────────────────────────────────
/**
 * Format number with commas.
 * @param {number} num
 * @returns {string}
 */
export function formatNumber(num) {
  return new Intl.NumberFormat('en-IN').format(num);
}

/**
 * Format large numbers (1000 => 1K, 1000000 => 1M).
 * @param {number} num
 * @returns {string}
 */
export function formatCompact(num) {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(0)}K`;
  return String(num);
}

// ─────────────────────────────────────────────
//  STRING UTILITIES
// ─────────────────────────────────────────────
/**
 * Truncate string to maxLength and append ellipsis.
 * @param {string} str
 * @param {number} maxLength
 * @returns {string}
 */
export function truncate(str, maxLength = 100) {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return `${str.slice(0, maxLength).trim()}…`;
}

/**
 * Slugify a string.
 * @param {string} str
 * @returns {string}
 */
export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Capitalize the first letter of a string.
 * @param {string} str
 * @returns {string}
 */
export function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert camelCase to Title Case.
 * @param {string} str
 * @returns {string}
 */
export function camelToTitle(str) {
  return str
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (s) => s.toUpperCase())
    .trim();
}

// ─────────────────────────────────────────────
//  DOM UTILITIES
// ─────────────────────────────────────────────
/**
 * Smooth scroll to element by ID.
 * @param {string} id - Element ID
 * @param {number} offset - Top offset in pixels
 */
export function scrollToId(id, offset = 80) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/**
 * Scroll to top of page.
 */
export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Get element's position relative to the viewport.
 * @param {HTMLElement} el
 * @returns {{ top: number, left: number, bottom: number, right: number }}
 */
export function getElementPosition(el) {
  const rect = el.getBoundingClientRect();
  return {
    top: rect.top + window.scrollY,
    left: rect.left + window.scrollX,
    bottom: rect.bottom + window.scrollY,
    right: rect.right + window.scrollX,
  };
}

// ─────────────────────────────────────────────
//  MATH UTILITIES
// ─────────────────────────────────────────────
/**
 * Linear interpolation.
 * @param {number} a - Start value
 * @param {number} b - End value
 * @param {number} t - Factor [0..1]
 * @returns {number}
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Clamp a value between min and max.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Map a value from one range to another.
 * @param {number} value
 * @param {number} inMin
 * @param {number} inMax
 * @param {number} outMin
 * @param {number} outMax
 * @returns {number}
 */
export function mapRange(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) / (inMax - inMin)) * (outMax - outMin) + outMin;
}

/**
 * Random float between min and max.
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Random integer between min and max (inclusive).
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Convert degrees to radians.
 * @param {number} deg
 * @returns {number}
 */
export function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

// ─────────────────────────────────────────────
//  MOUSE / TOUCH UTILITIES
// ─────────────────────────────────────────────
/**
 * Get normalized mouse position in range [-1, 1].
 * @param {MouseEvent} event
 * @returns {{ x: number, y: number }}
 */
export function getNormalizedMousePosition(event) {
  return {
    x: (event.clientX / window.innerWidth) * 2 - 1,
    y: -(event.clientY / window.innerHeight) * 2 + 1,
  };
}

/**
 * Check if device is touch-based.
 * @returns {boolean}
 */
export function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

/**
 * Check if device prefers reduced motion.
 * @returns {boolean}
 */
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ─────────────────────────────────────────────
//  VALIDATION
// ─────────────────────────────────────────────
/**
 * Validate email address format.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Validate phone number (basic).
 * @param {string} phone
 * @returns {boolean}
 */
export function isValidPhone(phone) {
  return /^[+]?[\d\s\-().]{7,20}$/.test(phone);
}

/**
 * Check if a string is empty or whitespace only.
 * @param {string} str
 * @returns {boolean}
 */
export function isEmpty(str) {
  return !str || str.trim().length === 0;
}

// ─────────────────────────────────────────────
//  ASYNC UTILITIES
// ─────────────────────────────────────────────
/**
 * Delay execution for a given number of milliseconds.
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Debounce a function.
 * @param {Function} fn
 * @param {number} wait
 * @returns {Function}
 */
export function debounce(fn, wait = 200) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/**
 * Throttle a function.
 * @param {Function} fn
 * @param {number} limit
 * @returns {Function}
 */
export function throttle(fn, limit = 100) {
  let lastCall = 0;
  return (...args) => {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      return fn(...args);
    }
  };
}

// ─────────────────────────────────────────────
//  COLOR UTILITIES
// ─────────────────────────────────────────────
/**
 * Convert hex color to rgba.
 * @param {string} hex - Hex color string (#RRGGBB or #RGB)
 * @param {number} alpha - Alpha value [0..1]
 * @returns {string}
 */
export function hexToRgba(hex, alpha = 1) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(
    hex.replace(/^#?([a-f\d])([a-f\d])([a-f\d])$/i, '#$1$1$2$2$3$3')
  );
  if (!result) return `rgba(0,0,0,${alpha})`;
  const r = parseInt(result[1], 16);
  const g = parseInt(result[2], 16);
  const b = parseInt(result[3], 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

// ─────────────────────────────────────────────
//  DATE UTILITIES
// ─────────────────────────────────────────────
/**
 * Format a Date object to human-readable string.
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/**
 * Get the current year.
 * @returns {number}
 */
export function currentYear() {
  return new Date().getFullYear();
}

// ─────────────────────────────────────────────
//  ARRAY UTILITIES
// ─────────────────────────────────────────────
/**
 * Chunk an array into smaller arrays.
 * @param {any[]} arr
 * @param {number} size
 * @returns {any[][]}
 */
export function chunk(arr, size) {
  return Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
    arr.slice(i * size, i * size + size)
  );
}

/**
 * Shuffle an array (Fisher–Yates algorithm).
 * @param {any[]} arr
 * @returns {any[]}
 */
export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
