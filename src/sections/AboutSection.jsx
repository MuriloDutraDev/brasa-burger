import Reveal from "../components/animation/Reveal";
import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import fireGrill from "../assets/images/gallery/fire-grill-real.webp";

const stats = [
  ["100%", "preparado na hora"],
  ["160 g", "de carne por smash"],
  ["Todo dia", "ingredientes selecionados"],
  ["1 objetivo", "entregar sabor"],
];

export default function AboutSection() {
  return <section id="sobre" aria-labelledby="sobre-title" className="relative overflow-hidden bg-bg-secondary py-section"><span className="pointer-events-none absolute -right-8 top-8 font-display text-[clamp(7rem,20vw,20rem)] uppercase leading-none text-white/[.018]" aria-hidden="true">Brasa</span><Container className="relative"><div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]"><Reveal><div className="overflow-hidden rounded-[2rem] border border-border"><img src={fireGrill} alt="Smash burgers sendo preparados sobre a grelha" width="1456" height="1088" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover lg:aspect-[4/3]" /></div></Reveal><div><SectionHeader titleId="sobre-title" eyebrow="Nossa essência" title="Não é apenas carne e pão" /><div className="space-y-5 leading-7 text-text-secondary"><p>A Brasa Burger nasceu da ideia de transformar ingredientes simples em combinações marcantes. Cada hambúrguer é preparado na hora, com atenção à textura, ao equilíbrio e ao sabor.</p><p>Não trabalhamos com atalhos. A carne é prensada na chapa, o pão é tostado e cada ingrediente entra no momento certo para criar uma experiência completa.</p></div></div></div><div className="mt-14 grid border-y border-border sm:grid-cols-2 lg:grid-cols-4">{stats.map(([value, label], index) => <div key={label} className={`py-7 sm:px-6 ${index > 0 ? "sm:border-l sm:border-border" : ""}`}><strong className="font-display text-4xl font-normal text-brand-orange">{value}</strong><p className="mt-1 text-sm text-text-secondary">{label}</p></div>)}</div></Container></section>;
}
