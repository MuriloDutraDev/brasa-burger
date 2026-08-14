import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import { EASING } from "../constants/animation";
import { createWhatsAppUrl } from "../utils/whatsapp";
import heroFire from "../assets/images/hero/brasa-fire-hero.webp";

export default function FinalCTASection() {
  const reduceMotion = useReducedMotion();
  const item = { hidden: { opacity: 0, y: reduceMotion ? 0 : 20 }, visible: { opacity: 1, y: 0 } };
  return <section aria-labelledby="final-cta-title" className="bg-bg-primary pb-section"><Container><motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .25 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : .08 } } }} className="relative overflow-hidden rounded-[2rem] border border-brand-orange/20 px-6 py-20 text-center sm:px-12 lg:py-28"><motion.img variants={{ hidden: { opacity: 0, scale: reduceMotion ? 1 : 1.04 }, visible: { opacity: .7, scale: 1, transition: { duration: reduceMotion ? .01 : .75, ease: EASING.smooth } } }} src={heroFire} alt="" width="1536" height="864" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[70%_90%]" /><div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(9,9,9,.96),rgba(9,9,9,.52)_55%,rgba(9,9,9,.72))]" /><div className="relative"><motion.p variants={item} className="text-sm font-bold uppercase tracking-[.2em] text-brand-orange">A fome já decidiu</motion.p><h2 id="final-cta-title" className="mx-auto mt-5 max-w-4xl font-display text-[clamp(3.5rem,8vw,7.5rem)] uppercase leading-[.86]"><motion.span variants={item} className="block">A fome bateu?</motion.span><motion.span variants={item} className="block">A brasa está acesa.</motion.span></h2><motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary">Escolha seu hambúrguer favorito e finalize seu pedido em poucos minutos pelo WhatsApp.</motion.p><motion.div variants={item}><Button className="mt-8 hover:shadow-[0_16px_50px_rgba(244,106,31,.16)]" href={createWhatsAppUrl("Olá! Vi o cardápio no site e gostaria de fazer um pedido.")} target="_blank" rel="noopener noreferrer" size="lg" icon={MessageCircle}>Fazer meu pedido</Button></motion.div><motion.p variants={item} className="mx-auto mt-5 max-w-2xl text-xs leading-5 text-text-secondary">O atendimento, a confirmação do pedido e o pagamento são realizados pelo WhatsApp.</motion.p></div></motion.div></Container></section>;
}
