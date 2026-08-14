import { cn } from "../../utils/cn";
import Badge from "./Badge";
import { motion, useReducedMotion } from "framer-motion";
import { EASING } from "../../constants/animation";

export default function SectionHeader({ eyebrow, title, description, alignment = "left", maxWidth = "46rem", titleId }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.header initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: reduceMotion ? .01 : .45, ease: EASING.smooth }} className={cn("mb-10", alignment === "center" && "mx-auto text-center")} style={{ maxWidth }}>
      {eyebrow && <Badge>{eyebrow}</Badge>}
      <h2 id={titleId} className="mt-5 font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-[.92] uppercase tracking-[-.02em]">{title}</h2>
      {description && <p className="mt-5 text-base leading-7 text-text-secondary sm:text-lg">{description}</p>}
    </motion.header>
  );
}
