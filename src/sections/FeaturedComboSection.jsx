import { MessageCircle } from "lucide-react";
import Reveal from "../components/animation/Reveal";
import Button from "../components/ui/Button";
import Container from "../components/ui/Container";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { createWhatsAppUrl } from "../utils/whatsapp";
import fogoDuplo from "../assets/images/menu/fogo-duplo.webp";

export default function FeaturedComboSection() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const items = ["2 smash burgers", "Batata crocante", "Refrigerante"];
  return <section aria-labelledby="combo-title" className="bg-bg-secondary py-section"><Container><article className="relative overflow-hidden rounded-[2rem] border border-border bg-card"><div className="absolute right-[-8rem] top-[-8rem] size-96 rounded-full bg-brand-orange/10 blur-[100px]" aria-hidden="true" /><div className="relative grid items-center lg:grid-cols-2"><Reveal direction="none" className="h-full"><div className="group h-full overflow-hidden"><img src={fogoDuplo} alt="Combo Brasa com duplo smash, cheddar e bacon" width="1456" height="1088" loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-[1.025]" /></div></Reveal><Reveal direction={isDesktop ? "right" : "up"} distance={isDesktop ? 40 : 24}><div className="p-7 sm:p-10 lg:p-14"><p className="text-sm font-bold uppercase tracking-[.2em] text-brand-orange">O favorito da casa</p><h2 id="combo-title" className="mt-4 font-display text-[clamp(3.5rem,7vw,6.5rem)] uppercase leading-[.88]">Combo Brasa</h2><p className="mt-5 max-w-lg text-lg leading-8 text-text-secondary">Duplo smash, cheddar cremoso, bacon crocante, cebola caramelizada, picles e molho da casa no pão brioche tostado.</p><ul className="mt-7 grid gap-2 text-sm font-semibold">{items.map((item) => <li key={item} className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-brand-orange" />{item}</li>)}</ul><div className="mt-8 flex flex-wrap items-center gap-5"><Reveal delay={.12} distance={16}><strong className="font-display text-4xl font-normal">R$ 49,90</strong></Reveal><Button href={createWhatsAppUrl("Olá! Gostaria de pedir o Combo Brasa. Poderia me informar o prazo de entrega?")} target="_blank" rel="noopener noreferrer" icon={MessageCircle}>Pedir este combo</Button></div></div></Reveal></div></article></Container></section>;
}
