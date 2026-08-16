/**
 * Acticos — Framer Motion Transition Configurations
 * Centralized transition presets for consistent timing and easing.
 */

// ─────────────────────────────────────────────
//  EASING PRESETS
// ─────────────────────────────────────────────
export const ease = {
  smooth: [0.4, 0, 0.2, 1],
  enter: [0.22, 1, 0.36, 1],
  exit: [0.4, 0, 1, 1],
  bounce: [0.175, 0.885, 0.32, 1.275],
  snap: [0.77, 0, 0.175, 1],
  anticipate: [0.36, 0, 0.66, -0.56],
};

// ─────────────────────────────────────────────
//  DURATION PRESETS
// ─────────────────────────────────────────────
export const duration = {
  fast: 0.15,
  quick: 0.25,
  normal: 0.4,
  moderate: 0.6,
  slow: 0.8,
  slower: 1.0,
  sluggish: 1.4,
};

// ─────────────────────────────────────────────
//  SPRING CONFIGS
// ─────────────────────────────────────────────
export const spring = {
  gentle: {
    type: 'spring',
    damping: 20,
    stiffness: 100,
    mass: 1,
  },
  medium: {
    type: 'spring',
    damping: 15,
    stiffness: 200,
    mass: 0.8,
  },
  snappy: {
    type: 'spring',
    damping: 12,
    stiffness: 300,
    mass: 0.6,
  },
  bouncy: {
    type: 'spring',
    damping: 8,
    stiffness: 250,
    mass: 0.5,
  },
  stiff: {
    type: 'spring',
    damping: 25,
    stiffness: 400,
    mass: 1,
  },
  heavy: {
    type: 'spring',
    damping: 30,
    stiffness: 180,
    mass: 1.5,
  },
};

// ─────────────────────────────────────────────
//  TWEEN TRANSITIONS
// ─────────────────────────────────────────────
export const tween = {
  fast: { type: 'tween', duration: 0.15, ease: ease.smooth },
  quick: { type: 'tween', duration: 0.25, ease: ease.smooth },
  normal: { type: 'tween', duration: 0.4, ease: ease.smooth },
  moderate: { type: 'tween', duration: 0.6, ease: ease.enter },
  slow: { type: 'tween', duration: 0.8, ease: ease.enter },
  slower: { type: 'tween', duration: 1.0, ease: ease.enter },
};

// ─────────────────────────────────────────────
//  INERTIA
// ─────────────────────────────────────────────
export const inertia = {
  type: 'inertia',
  power: 0.8,
  timeConstant: 750,
  bounceStiffness: 300,
  bounceDamping: 20,
};

// ─────────────────────────────────────────────
//  PAGE TRANSITION
// ─────────────────────────────────────────────
export const pageTransition = {
  enter: {
    duration: 0.6,
    ease: ease.enter,
  },
  exit: {
    duration: 0.4,
    ease: ease.exit,
  },
};

// ─────────────────────────────────────────────
//  STAGGER
// ─────────────────────────────────────────────
export const stagger = {
  fast: {
    staggerChildren: 0.07,
    delayChildren: 0.05,
  },
  normal: {
    staggerChildren: 0.12,
    delayChildren: 0.1,
  },
  slow: {
    staggerChildren: 0.2,
    delayChildren: 0.2,
  },
  veryFast: {
    staggerChildren: 0.04,
    delayChildren: 0.02,
  },
};

// ─────────────────────────────────────────────
//  HOVER TRANSITIONS
// ─────────────────────────────────────────────
export const hoverTransition = {
  scale: { type: 'spring', damping: 20, stiffness: 400 },
  color: { duration: 0.2, ease: ease.smooth },
  glow: { duration: 0.3, ease: ease.smooth },
};

// ─────────────────────────────────────────────
//  INFINITE ANIMATIONS
// ─────────────────────────────────────────────
export const loopTransition = {
  float: {
    duration: 4,
    repeat: Infinity,
    ease: 'easeInOut',
    repeatType: 'reverse',
  },
  floatSlow: {
    duration: 7,
    repeat: Infinity,
    ease: 'easeInOut',
    repeatType: 'reverse',
  },
  pulseSlow: {
    duration: 2.5,
    repeat: Infinity,
    ease: 'easeInOut',
    repeatType: 'reverse',
  },
  spin: {
    duration: 20,
    repeat: Infinity,
    ease: 'linear',
  },
  orbitFast: {
    duration: 6,
    repeat: Infinity,
    ease: 'linear',
  },
  orbitSlow: {
    duration: 12,
    repeat: Infinity,
    ease: 'linear',
  },
};

// ─────────────────────────────────────────────
//  SCROLL-TRIGGERED DEFAULTS
// ─────────────────────────────────────────────
export const scrollRevealConfig = {
  threshold: 0.2,         // 20% of element must be visible
  once: true,             // Only animate once
  margin: '-100px 0px',  // Start a bit before element enters viewport
};

// ─────────────────────────────────────────────
//  COMBINED PRESET TRANSITIONS
// ─────────────────────────────────────────────
export const presets = {
  // Standard card appearance
  cardAppear: {
    initial: { opacity: 0, y: 40, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.6, ease: ease.enter },
  },

  // Button press
  buttonPress: {
    whileTap: { scale: 0.96 },
    whileHover: { scale: 1.02 },
    transition: spring.snappy,
  },

  // Magnetic element follow
  magnetic: {
    transition: { type: 'spring', damping: 15, stiffness: 150 },
  },

  // Section heading reveal
  sectionHeading: {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, ease: ease.enter },
  },

  // Stat counter
  counter: {
    initial: { opacity: 0, scale: 0.5 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true, amount: 0.5 },
    transition: spring.bouncy,
  },

  // Timeline item
  timelineItem: {
    initial: { opacity: 0, x: -40 },
    whileInView: { opacity: 1, x: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.7, ease: ease.enter },
  },

  // Image reveal
  imageReveal: {
    initial: { opacity: 0, scale: 1.1, filter: 'blur(10px)' },
    whileInView: { opacity: 1, scale: 1, filter: 'blur(0px)' },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 1.0, ease: ease.enter },
  },

  // Navbar scroll
  navbarScroll: {
    transition: { duration: 0.3, ease: ease.smooth },
  },

  // Floating orb
  floatingOrb: {
    animate: {
      y: [0, -20, 0],
      scale: [1, 1.05, 1],
      opacity: [0.6, 0.9, 0.6],
    },
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
