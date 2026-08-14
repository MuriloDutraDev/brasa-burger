import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { formatCurrency } from "../../utils/formatCurrency";
import { createProductWhatsAppUrl } from "../../utils/whatsapp";

export default function ProductCard({ product }) {
  return (
    <motion.article variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { duration: .25 } }, exit: { opacity: 0, y: 12, transition: { duration: .2 } } }} layout="position" className="group overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1.5 hover:border-brand-orange/40 hover:shadow-[0_16px_50px_rgba(244,106,31,.08)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-bg-secondary">
        <p className="absolute inset-0 grid place-items-center px-5 text-center text-sm text-text-secondary">Imagem temporariamente indisponível</p>
        <img src={product.imageSmall} srcSet={`${product.imageSmall} 640w, ${product.image} 960w`} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" alt={`${product.name}: ${product.description}`} width="960" height="720" loading="lazy" decoding="async" onError={(event) => { event.currentTarget.hidden = true; }} className="relative h-full w-full object-cover transition duration-300 group-hover:scale-[1.04]" />
      </div>
      <div className="p-6">
        {product.badge && <Badge>{product.badge}</Badge>}
        <h3 className="mt-4 font-display text-3xl uppercase">{product.name}</h3>
        <p className="mt-3 min-h-20 leading-6 text-text-secondary">{product.description}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <strong className="text-xl">{formatCurrency(product.price)}</strong>
          <Button href={createProductWhatsAppUrl(product)} target="_blank" rel="noopener noreferrer" variant="secondary" size="sm" icon={MessageCircle}>Pedir no WhatsApp</Button>
        </div>
      </div>
    </motion.article>
  );
}
