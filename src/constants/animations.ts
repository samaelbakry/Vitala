import type { Transition, Variants } from "framer-motion";

const easing = [0.22, 1, 0.36, 1] as const;

const smoothTransition = {
  duration: 0.5,
  ease: easing,
};

const softTransition = {
  duration: 0.35,
  ease: easing,
};

export const cardEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.985,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      ...smoothTransition,
      delay: Math.min(index, 4) * 0.07,
    },
  }),
};

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: softTransition,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: softTransition,
  },
};

export const fadeVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: easing,
    },
  },
};

export const scaleInVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: easing,
    },
  },
};

export const headerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const headerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
    filter: "blur(3px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.55,
      ease: easing,
    },
  },
};

export const statsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.12,
    },
  },
};

export const statCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    scale: 0.98,
  },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
      delay: Math.min(index, 4) * 0.05,
      ease: easing,
    },
  }),
};

// sidebar
export const SPRING = {
  type: "spring",
  stiffness: 380,
  damping: 34,
  mass: 0.9,
} as const;

export const labelVariants: Variants = {
  hidden: { opacity: 0, x: -8, width: 0 },
  visible: {
    opacity: 1,
    x: 0,
    width: "auto",
    transition: { duration: 0.22, delay: 0.08, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    x: -8,
    width: 0,
    transition: { duration: 0.12, ease: "easeIn" },
  },
};

export const navListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
};

export const navItemVariants: Variants = {
  hidden: { opacity: 0, x: -14 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.25, ease: "easeOut" },
  },
};

// monthly-overview animations 

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};


export const DOCTOR_PERFORMANCE_EASE = [0.22, 1, 0.36, 1] as const;

export const DOCTOR_PERFORMANCE_LIST_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const DOCTOR_PERFORMANCE_ROW_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: DOCTOR_PERFORMANCE_EASE,
    },
  },
};

export const DOCTOR_PERFORMANCE_BAR_TRANSITION: Transition = {
  duration: 0.65,
  ease: DOCTOR_PERFORMANCE_EASE,
};

export const MONTHLY_APPOINTMENTS_EASE = [0.22, 1, 0.36, 1] as const;

export const MONTHLY_APPOINTMENTS_LIST_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

export const MONTHLY_APPOINTMENTS_ROW_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: MONTHLY_APPOINTMENTS_EASE,
    },
  },
};

export const MONTHLY_APPOINTMENTS_BAR_TRANSITION: Transition = {
  duration: 0.65,
  ease: MONTHLY_APPOINTMENTS_EASE,
};

export const MONTHLY_OVERVIEW_STAT_CARD_EASE = [0.22, 1, 0.36, 1] as const;

export const MONTHLY_OVERVIEW_STAT_CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export const MONTHLY_OVERVIEW_STAT_CARD_TRANSITION: Transition = {
  duration: 0.35,
  ease: MONTHLY_OVERVIEW_STAT_CARD_EASE,
};