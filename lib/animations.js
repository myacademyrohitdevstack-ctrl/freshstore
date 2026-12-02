export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const SPRING_TAP = {
  type: "spring",
  stiffness: 420,
  damping: 26,
  mass: 0.8,
};

export const SPRING_GENTLE = {
  type: "spring",
  stiffness: 280,
  damping: 24,
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE_SMOOTH,
    },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: EASE_SMOOTH,
    },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerFast = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
    },
  },
};

export const cardHover = {
  y: -4,
  transition: { duration: 0.22, ease: EASE_SMOOTH },
};

export const tapFeedback = {
  scale: 0.96,
  transition: SPRING_TAP,
};

export const scrollViewport = {
  once: true,
  amount: 0.12,
};

export const slideHorizontal = {
  enter: (direction = 1) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.32, ease: EASE_SMOOTH },
  },
  exit: (direction = 1) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  }),
};

export const drawerRight = {
  hidden: { x: "100%", opacity: 0.6 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.34, ease: EASE_SMOOTH },
  },
  exit: {
    x: "100%",
    opacity: 0.6,
    transition: { duration: 0.26, ease: EASE_SMOOTH },
  },
};

export const sheetBottom = {
  hidden: { y: "100%", opacity: 0.8 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 340, damping: 32 },
  },
  exit: {
    y: "100%",
    opacity: 0.8,
    transition: { duration: 0.24, ease: EASE_SMOOTH },
  },
};

export const floatSine = {
  animate: {
    y: [-8, 8, -8],
    transition: {
      duration: 5.5,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const shakeError = {
  x: [0, -6, 6, -4, 4, 0],
  transition: { duration: 0.36 },
};
