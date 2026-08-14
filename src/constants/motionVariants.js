import { EASING, STAGGER } from "./animation";

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: .55, ease: EASING.smooth } },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: .6, ease: EASING.smooth } },
};

export const softScale = {
  hidden: { opacity: 0, scale: .96 },
  visible: { opacity: 1, scale: 1, transition: { duration: .65, ease: EASING.smooth } },
};

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER.normal, delayChildren: .05 } },
};
