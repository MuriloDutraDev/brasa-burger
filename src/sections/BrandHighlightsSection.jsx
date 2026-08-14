import StaggerContainer from "../components/animation/StaggerContainer";
import HighlightCard from "../components/cards/HighlightCard";
import Container from "../components/ui/Container";
import { highlights } from "../data/highlights";

export default function BrandHighlightsSection() {
  return <section id="diferenciais" aria-labelledby="diferenciais-title" className="bg-bg-primary py-14"><Container><h2 id="diferenciais-title" className="sr-only">Diferenciais da Brasa Burger</h2><StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{highlights.map((highlight) => <HighlightCard key={highlight.id} highlight={highlight} />)}</StaggerContainer></Container></section>;
}
