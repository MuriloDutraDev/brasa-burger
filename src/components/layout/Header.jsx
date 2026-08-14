import { Menu } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigation } from "../../data/navigation";
import { createWhatsAppUrl } from "../../utils/whatsapp";
import Button from "../ui/Button";
import Container from "../ui/Container";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);
  const orderUrl = createWhatsAppUrl("Olá! Gostaria de fazer um pedido na Brasa Burger.");
  return <><header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-[250ms] ${scrolled ? "border-b border-border/70 bg-[rgba(9,9,9,.82)] shadow-[0_8px_30px_rgba(0,0,0,.12)] backdrop-blur-2xl" : "border-b border-transparent bg-transparent"}`}><Container className={`flex items-center justify-between transition-[height] duration-[250ms] ${scrolled ? "h-[72px]" : "h-[88px]"}`}><a href="#inicio" className={`font-display uppercase leading-[.72] tracking-[.04em] transition-transform duration-[250ms] ${scrolled ? "scale-90" : "scale-100"}`} aria-label="Brasa Burger, voltar ao início"><span className="block text-white">Brasa</span><span className="block text-brand-orange">Burger</span></a><nav className="hidden lg:block" aria-label="Navegação principal"><ul className="flex items-center gap-7">{navigation.map((item) => <li key={item.href}><a href={item.href} className="nav-link relative block py-3 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary">{item.label}</a></li>)}</ul></nav><div className="hidden lg:block"><Button href={orderUrl} target="_blank" rel="noopener noreferrer" size="sm">Pedir agora</Button></div><button ref={menuButtonRef} type="button" onClick={() => setMenuOpen(true)} className="grid size-11 place-items-center rounded-2xl border border-border lg:hidden" aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="mobile-navigation"><Menu aria-hidden="true" /></button></Container></header><AnimatePresence>{menuOpen && <MobileMenu onClose={closeMenu} orderUrl={orderUrl} />}</AnimatePresence></>;
}
