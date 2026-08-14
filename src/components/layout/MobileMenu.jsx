import { X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { navigation } from "../../data/navigation";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import Button from "../ui/Button";

export default function MobileMenu({ onClose, orderUrl }) {
  const firstLinkRef = useRef(null);
  useLockBodyScroll(true);
  useEffect(() => {
    firstLinkRef.current?.focus();
    const closeOnEscape = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);
  return <motion.div id="mobile-navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()} className="fixed inset-0 z-[60] bg-bg-primary/98 px-5 py-6 backdrop-blur-xl lg:hidden" role="dialog" aria-modal="true" aria-label="Menu principal"><motion.div initial={{ opacity: 0, y: -24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }} className="mx-auto flex h-full max-w-[1280px] flex-col"><button type="button" onClick={onClose} className="ml-auto grid size-12 place-items-center rounded-2xl border border-border focus-visible:outline-2 focus-visible:outline-brand-orange" aria-label="Fechar menu"><X aria-hidden="true" /></button><nav className="my-auto" aria-label="Navegação mobile"><motion.ul initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .06, delayChildren: .08 } } }} className="space-y-3">{navigation.map((item, index) => <motion.li key={item.href} variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}><a ref={index === 0 ? firstLinkRef : undefined} href={item.href} onClick={onClose} className="font-display text-[clamp(2.6rem,12vw,5rem)] uppercase leading-none hover:text-brand-orange">{item.label}</a></motion.li>)}</motion.ul></nav><Button href={orderUrl} target="_blank" rel="noopener noreferrer" variant="primary" size="lg">Pedir agora</Button></motion.div></motion.div>;
}
