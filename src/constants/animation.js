export const EASING = {
  smooth: [0.22, 1, 0.36, 1],
  soft: [0.25, 0.1, 0.25, 1],
  exit: [0.4, 0, 1, 1],
};

export const DURATION = { fast: 0.2, normal: 0.45, slow: 0.75, hero: 0.9 };
export const DISTANCE = { small: 16, normal: 32, large: 56 };
export const STAGGER = { fast: 0.06, normal: 0.1, slow: 0.14 };

export const TRANSITIONS = {
  fast: { duration: DURATION.fast, ease: EASING.smooth },
  default: { duration: DURATION.normal, ease: EASING.smooth },
  slow: { duration: DURATION.slow, ease: EASING.smooth },
};

export const VIEWPORT = { once: true, amount: 0.2 };
