import { motion } from "framer-motion";
import IconBox from "../ui/IconBox";

export default function HighlightCard({ highlight }) {
  return <motion.article variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} className="group rounded-3xl border border-border bg-card/70 p-6 transition duration-200 hover:-translate-y-1 hover:border-brand-orange/35 hover:shadow-[0_16px_50px_rgba(244,106,31,.08)]"><div className="transition-transform duration-200 group-hover:-translate-y-0.5"><IconBox icon={highlight.icon} /></div><h3 className="mt-5 text-lg font-bold transition group-hover:text-white">{highlight.title}</h3><p className="mt-2 leading-6 text-text-secondary">{highlight.description}</p></motion.article>;
}
