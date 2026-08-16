/**
 * Acticos — Framer Motion Animation Variants
 * Centralized reusable animation variants for consistent motion design.
 */

// ─────────────────────────────────────────────
//  FADE VARIANTS
// ─────────────────────────────────────────────
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: 'easeIn' },
  },
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────
//  SCALE VARIANTS
// ─────────────────────────────────────────────
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] },
  },
};

export const scaleInBounce = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 12,
      stiffness: 200,
    },
  },
};

export const popIn = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 15,
      stiffness: 300,
    },
  },
};

// ─────────────────────────────────────────────
//  SLIDE VARIANTS
// ─────────────────────────────────────────────
export const slideInLeft = {
  hidden: { x: '-100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { x: '-100%', opacity: 0, transition: { duration: 0.4 } },
};

export const slideInRight = {
  hidden: { x: '100%', opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { x: '100%', opacity: 0, transition: { duration: 0.4 } },
};

export const slideInUp = {
  hidden: { y: '100%', opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────
//  STAGGER CONTAINERS
// ─────────────────────────────────────────────
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

// Stagger item — used as child within stagger containers
export const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerItemScale = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 20,
      stiffness: 200,
    },
  },
};

export const staggerItemLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────
//  HERO TEXT REVEAL
// ─────────────────────────────────────────────
export const heroTitleVariant = {
  hidden: { opacity: 0, y: 80, skewY: 4 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      duration: 1.0,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const heroSubtitleVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const heroButtonsVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ─────────────────────────────────────────────
//  ROTATE VARIANTS
// ─────────────────────────────────────────────
export const rotateIn = {
  hidden: { opacity: 0, rotate: -10, scale: 0.9 },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export const spinIn = {
  hidden: { opacity: 0, rotate: -180, scale: 0 },
  visible: {
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 15,
      stiffness: 150,
    },
  },
};

// ─────────────────────────────────────────────
//  BLUR VARIANTS
// ─────────────────────────────────────────────
export const blurIn = {
  hidden: { opacity: 0, filter: 'blur(20px)', scale: 1.05 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export const blurInUp = {
  hidden: { opacity: 0, filter: 'blur(16px)', y: 30 },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────
//  PAGE TRANSITION VARIANTS
// ─────────────────────────────────────────────
export const pageVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: 'blur(8px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(8px)',
    transition: {
      duration: 0.4,
      ease: 'easeIn',
    },
  },
};

// Clip path reveal (curtain effect)
export const curtainVariants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: {
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

export const curtainUpVariants = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: {
    clipPath: 'inset(0% 0 0 0)',
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────
//  HOVER ANIMATIONS (for motion.div whileHover)
// ─────────────────────────────────────────────
export const hoverScale = { scale: 1.03 };
export const hoverScaleLarge = { scale: 1.06 };
export const hoverLift = { y: -6 };
export const hoverGlow = {
  boxShadow: '0 0 30px rgba(0, 212, 255, 0.4), 0 8px 40px rgba(0, 0, 0, 0.4)',
};
export const hoverCardEffect = {
  y: -8,
  scale: 1.01,
  boxShadow: '0 0 30px rgba(0, 212, 255, 0.25), 0 12px 48px rgba(0, 0, 0, 0.5)',
};

// ─────────────────────────────────────────────
//  TAP ANIMATIONS
// ─────────────────────────────────────────────
export const tapScale = { scale: 0.97 };
export const tapScaleSmall = { scale: 0.98 };

// ─────────────────────────────────────────────
//  FLOATING ANIMATION (for continuous float)
// ─────────────────────────────────────────────
export const floatAnimation = {
  y: [0, -15, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

export const floatAnimationSlow = {
  y: [0, -10, 0],
  transition: {
    duration: 7,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

export const floatRotateAnimation = {
  y: [0, -12, 0],
  rotate: [0, 3, -3, 0],
  transition: {
    duration: 5,
    repeat: Infinity,
    ease: 'easeInOut',
  },
};

// ─────────────────────────────────────────────
//  PARALLAX (use with useScroll + useTransform)
// ─────────────────────────────────────────────
// These are transform values — used with motion.div style={{ y }}
// Actual values are computed in components using useTransform

// ─────────────────────────────────────────────
//  NUMBER / STAT HIGHLIGHT
// ─────────────────────────────────────────────
export const statVariant = {
  hidden: { opacity: 0, scale: 0.5, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      damping: 15,
      stiffness: 180,
    },
  },
};

// ─────────────────────────────────────────────
//  CARD GRID REVEAL
// ─────────────────────────────────────────────
export const cardGridContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const cardGridItem = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ─────────────────────────────────────────────
//  DRAWER / MENU VARIANTS
// ─────────────────────────────────────────────
export const drawerVariants = {
  hidden: {
    x: '100%',
    opacity: 0,
  },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      damping: 30,
      stiffness: 300,
    },
  },
  exit: {
    x: '100%',
    opacity: 0,
    transition: {
      duration: 0.35,
      ease: 'easeIn',
    },
  },
};

export const drawerItemVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.07,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

// ─────────────────────────────────────────────
//  NAVBAR
// ─────────────────────────────────────────────
export const navbarVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ─────────────────────────────────────────────
//  SECTION HEADING
// ─────────────────────────────────────────────
export const headingContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export const headingLineVariant = {
  hidden: { width: '0%' },
  visible: {
    width: '100%',
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────
//  TYPING CURSOR
// ─────────────────────────────────────────────
export const cursorBlink = {
  opacity: [1, 0, 1],
  transition: {
    duration: 0.8,
    repeat: Infinity,
    ease: 'steps(1)',
  },
};

// ─────────────────────────────────────────────
//  3D CARD TILT (CSS-based values for perspective transforms)
// ─────────────────────────────────────────────
// Used in conjunction with mouse event handlers

// ─────────────────────────────────────────────
//  SPRING CONFIGS
// ─────────────────────────────────────────────
export const springConfig = {
  gentle: { type: 'spring', damping: 20, stiffness: 100 },
  medium: { type: 'spring', damping: 15, stiffness: 200 },
  snappy: { type: 'spring', damping: 12, stiffness: 300 },
  bouncy: { type: 'spring', damping: 8, stiffness: 250 },
  stiff: { type: 'spring', damping: 25, stiffness: 400 },
};

// ─────────────────────────────────────────────
//  EASING CURVES
// ─────────────────────────────────────────────
export const easings = {
  smooth: [0.4, 0, 0.2, 1],
  enter: [0.22, 1, 0.36, 1],
  exit: [0.4, 0, 1, 1],
  bounce: [0.175, 0.885, 0.32, 1.275],
};
