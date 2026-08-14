import Header from "./components/layout/Header";
import WhatsAppFloatingButton from "./components/layout/WhatsAppFloatingButton";
import AboutSection from "./sections/AboutSection";
import BrandHighlightsSection from "./sections/BrandHighlightsSection";
import ExperienceSection from "./sections/ExperienceSection";
import FeaturedComboSection from "./sections/FeaturedComboSection";
import FinalCTASection from "./sections/FinalCTASection";
import FooterSection from "./sections/FooterSection";
import HeroSection from "./sections/HeroSection";
import LocationSection from "./sections/LocationSection";
import MenuSection from "./sections/MenuSection";
import TestimonialsSection from "./sections/TestimonialsSection";

export default function App() {
  return <><a href="#conteudo" className="skip-link">Pular para o conteúdo</a><Header /><main id="conteudo"><HeroSection /><BrandHighlightsSection /><FeaturedComboSection /><MenuSection /><AboutSection /><ExperienceSection /><TestimonialsSection /><LocationSection /><FinalCTASection /></main><FooterSection /><WhatsAppFloatingButton /></>;
}
