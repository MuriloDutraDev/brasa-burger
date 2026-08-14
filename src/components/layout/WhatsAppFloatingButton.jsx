import { MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export default function WhatsAppFloatingButton() {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.05 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);
  return <AnimatePresence>{visible && <motion.a initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: .85, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: .9, y: 8 }} transition={{ duration: reduceMotion ? .01 : .3 }} href={createWhatsAppUrl("Olá! Gostaria de fazer um pedido na Brasa Burger.")} target="_blank" rel="noopener noreferrer" aria-label="Pedir agora pelo WhatsApp" className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-3 text-[#07150b] shadow-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(37,211,102,.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-5"><MessageCircle aria-hidden="true" className="transition-transform duration-300 group-hover:rotate-[4deg]" /><span className="hidden text-sm font-bold transition-transform duration-300 group-hover:translate-x-0.5 sm:inline">Pedir agora</span></motion.a>}</AnimatePresence>;
}
