import StaggerContainer from "../components/animation/StaggerContainer";
import TestimonialCard from "../components/cards/TestimonialCard";
import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import { testimonials } from "../data/testimonials";

export default function TestimonialsSection() {
  return <section id="avaliacoes" aria-labelledby="avaliacoes-title" className="bg-bg-secondary py-section"><Container><SectionHeader titleId="avaliacoes-title" eyebrow="Quem prova, recomenda" title="Avaliações que abrem o apetite" description="Depoimentos demonstrativos criados para este projeto conceitual." alignment="center" /><StaggerContainer className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{testimonials.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}</StaggerContainer></Container></section>;
}
