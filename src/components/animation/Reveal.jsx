import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASING } from "../../constants/animation";

const axis = { up: [0, 1], down: [0, -1], left: [1, 0], right: [-1, 0], none: [0, 0] };

export default function Reveal({ children, delay = 0, direction = "up", distance = 32, duration = DURATION.normal, once = true, amount = 0.2, className }) {
  const reduceMotion = useReducedMotion();
  const [xFactor, yFactor] = axis[direction] ?? axis.up;
  const hidden = reduceMotion ? { opacity: 0 } : { opacity: 0, x: xFactor * distance, y: yFactor * distance };
  return <motion.div className={className} initial="hidden" whileInView="visible" viewport={{ once, amount }} variants={{ hidden, visible: { opacity: 1, x: 0, y: 0 } }} transition={{ duration: reduceMotion ? .01 : duration, delay: reduceMotion ? 0 : delay, ease: EASING.smooth }}>{children}</motion.div>;
}
