import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import StaggerContainer from "../components/animation/StaggerContainer";
import ProductCard from "../components/cards/ProductCard";
import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import { menuCategories, products } from "../data/products";

export default function MenuSection() {
  const [category, setCategory] = useState("all");
  const filteredProducts = useMemo(
    () => category === "all" ? products : products.filter((product) => product.category === category),
    [category],
  );

  return (
    <section id="cardapio" aria-labelledby="cardapio-title" className="relative overflow-hidden bg-bg-primary py-section">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(244,106,31,.07),transparent_32%)]" aria-hidden="true" />
      <Container className="relative">
        <SectionHeader titleId="cardapio-title" eyebrow="Cardápio" title="Escolha o seu favorito" description="Combinações artesanais feitas para quem não aceita hambúrguer sem personalidade." alignment="center" />
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filtrar cardápio por categoria">
          {menuCategories.map((item) => <motion.button whileTap={{ scale: .98 }} key={item.id} type="button" onClick={() => setCategory(item.id)} aria-pressed={category === item.id} className={`min-h-11 rounded-full border px-5 text-sm font-bold transition duration-200 ${category === item.id ? "scale-[1.01] border-brand-orange bg-brand-orange text-white shadow-[0_8px_24px_rgba(244,106,31,.14)]" : "border-border bg-card text-text-secondary hover:border-brand-orange/50 hover:text-white"}`}>{item.label}</motion.button>)}
        </motion.div>
        <AnimatePresence mode="wait" initial={false}>
          {filteredProducts.length > 0 ? (
            <StaggerContainer key={category} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" delay={.06}>
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
            </StaggerContainer>
          ) : (
            <motion.p key="empty" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="rounded-3xl border border-border bg-card p-10 text-center text-text-secondary">Nenhum item disponível nesta categoria no momento.</motion.p>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
