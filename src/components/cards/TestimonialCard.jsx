import { Star } from "lucide-react";
import { motion } from "framer-motion";

export default function TestimonialCard({ testimonial }) {
  const initials = testimonial.name.replaceAll(".", "").split(" ").map((part) => part[0]).join("");
  return <motion.article variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }} className="group rounded-3xl border border-border bg-card p-7 transition duration-300 hover:-translate-y-1 hover:border-white/20"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-full border border-brand-orange/25 bg-brand-orange/10 text-xs font-bold text-brand-orange transition-transform duration-300 group-hover:scale-105" aria-hidden="true">{initials}</span><div className="flex gap-1 text-brand-mustard transition duration-300 group-hover:drop-shadow-[0_0_8px_rgba(215,163,32,.28)]" aria-label={`${testimonial.rating} de 5 estrelas`}>{Array.from({ length: testimonial.rating }, (_, index) => <Star key={index} size={16} fill="currentColor" aria-hidden="true" />)}</div></div><blockquote className="mt-5 text-base leading-7">“{testimonial.quote}”</blockquote><p className="mt-6 text-sm font-bold text-text-secondary">{testimonial.name}</p></motion.article>;
}
