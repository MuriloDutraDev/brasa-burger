import { Check, ChefHat, MessageCircle, UtensilsCrossed } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import StaggerContainer from "../components/animation/StaggerContainer";
import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";

const steps = [
  { number: "01", title: "Escolha", text: "Encontre no cardápio a combinação que combina com a sua fome.", icon: UtensilsCrossed },
  { number: "02", title: "Chame no WhatsApp", text: "Envie o pedido e confirme entrega, pagamento e prazo.", icon: MessageCircle },
  { number: "03", title: "Preparo", text: "Seu hambúrguer é preparado somente depois da confirmação.", icon: ChefHat },
  { number: "04", title: "Aproveite", text: "Receba tudo quente e pronto para a primeira mordida.", icon: Check },
];

export default function ExperienceSection() {
  const reduceMotion = useReducedMotion();
  return <section aria-labelledby="experiencia-title" className="bg-bg-primary py-section"><Container><SectionHeader titleId="experiencia-title" eyebrow="Do pedido à primeira mordida" title="Da chapa até a sua mesa" description="Um processo simples, direto e feito para o hambúrguer chegar no ponto certo." alignment="center" /><StaggerContainer className="relative grid gap-5 md:grid-cols-4"><motion.div variants={{ hidden: { scaleX: reduceMotion ? 1 : 0, opacity: 0 }, visible: { scaleX: 1, opacity: 1, transition: { duration: reduceMotion ? .01 : .65 } } }} className="absolute left-[12.5%] right-[12.5%] top-8 hidden h-px origin-left bg-gradient-to-r from-transparent via-brand-orange/45 to-transparent md:block" aria-hidden="true" />{steps.map(({ number, title, text, icon: Icon }) => <motion.article variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 24 }, visible: { opacity: 1, y: 0 } }} key={number} className="group relative border-l border-border pl-6 md:border-l-0 md:px-3 md:pt-20 md:text-center"><motion.div variants={{ hidden: { opacity: 0, scale: reduceMotion ? 1 : .8 }, visible: { opacity: 1, scale: 1 } }} className="absolute -left-5 top-0 grid size-10 place-items-center rounded-full border border-brand-orange/35 bg-bg-primary text-brand-orange transition group-hover:border-brand-orange md:left-1/2 md:size-16 md:-translate-x-1/2"><Icon size={21} aria-hidden="true" /></motion.div><span className="text-xs font-bold tracking-[.2em] text-brand-orange">{number}</span><h3 className="mt-3 text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-text-secondary">{text}</p></motion.article>)}</StaggerContainer></Container></section>;
}
