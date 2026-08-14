import { motion, useReducedMotion } from "framer-motion";
import { STAGGER } from "../../constants/animation";

export default function StaggerContainer({ children, className, delay = STAGGER.normal, amount = 0.15 }) {
  const reduceMotion = useReducedMotion();
  return <motion.div className={className} initial="hidden" whileInView="visible" viewport={{ once: true, amount }} variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : Math.min(delay, .1), delayChildren: reduceMotion ? 0 : .05 } } }}>{children}</motion.div>;
}
