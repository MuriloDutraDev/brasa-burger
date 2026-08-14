import baconInferno from "../assets/images/menu/responsive/bacon-inferno-960.webp";
import baconInfernoSmall from "../assets/images/menu/responsive/bacon-inferno-640.webp";
import brasaClassico from "../assets/images/menu/responsive/brasa-classico-960.webp";
import brasaClassicoSmall from "../assets/images/menu/responsive/brasa-classico-640.webp";
import brasaVerde from "../assets/images/menu/responsive/brasa-verde-960.webp";
import brasaVerdeSmall from "../assets/images/menu/responsive/brasa-verde-640.webp";
import cheddarCrispy from "../assets/images/menu/responsive/cheddar-crispy-960.webp";
import cheddarCrispySmall from "../assets/images/menu/responsive/cheddar-crispy-640.webp";
import fogoDuplo from "../assets/images/menu/responsive/fogo-duplo-960.webp";
import fogoDuploSmall from "../assets/images/menu/responsive/fogo-duplo-640.webp";
import frangoCrocante from "../assets/images/menu/responsive/frango-crocante-960.webp";
import frangoCrocanteSmall from "../assets/images/menu/responsive/frango-crocante-640.webp";
import fritasDaCasa from "../assets/images/menu/responsive/fritas-da-casa-960.webp";
import fritasDaCasaSmall from "../assets/images/menu/responsive/fritas-da-casa-640.webp";

export const products = [
  {
    id: "brasa-classico",
    name: "Brasa Clássico",
    category: "burgers",
    description: "Pão brioche, smash de 160 g, queijo, cebola caramelizada, picles e molho da casa.",
    price: 29.9,
    image: brasaClassico,
    imageSmall: brasaClassicoSmall,
    featured: true,
    badge: "Mais pedido",
  },
  {
    id: "bacon-inferno",
    name: "Bacon Inferno",
    category: "burgers",
    description: "Pão brioche, smash de 160 g, cheddar, bacon crocante, cebola e molho picante.",
    price: 34.9,
    image: baconInferno,
    imageSmall: baconInfernoSmall,
    featured: true,
    badge: "Picante",
  },
  {
    id: "duplo-brasa",
    name: "Duplo Brasa",
    category: "burgers",
    description: "Dois smash burgers, cheddar duplo, bacon, picles e molho da casa.",
    price: 39.9,
    image: fogoDuplo,
    imageSmall: fogoDuploSmall,
    featured: true,
    badge: null,
  },
  {
    id: "cheddar-crispy",
    name: "Cheddar Crispy",
    category: "burgers",
    description: "Smash burger, cheddar cremoso, cebola crispy e barbecue artesanal.",
    price: 32.9,
    image: cheddarCrispy,
    imageSmall: cheddarCrispySmall,
    featured: false,
    badge: null,
  },
  {
    id: "frango-crocante",
    name: "Frango Crocante",
    category: "burgers",
    description: "Frango empanado, queijo, alface, picles e molho especial.",
    price: 30.9,
    image: frangoCrocante,
    imageSmall: frangoCrocanteSmall,
    featured: false,
    badge: null,
  },
  {
    id: "veggie-brasa",
    name: "Veggie Brasa",
    category: "burgers",
    description: "Burger vegetal, queijo, cebola caramelizada, alface, tomate e molho da casa.",
    price: 31.9,
    image: brasaVerde,
    imageSmall: brasaVerdeSmall,
    featured: false,
    badge: null,
  },
  {
    id: "fritas-da-casa",
    name: "Fritas da Casa",
    category: "porcoes",
    description: "Batatas crocantes, bacon, cheddar e cebolinha.",
    price: 22.9,
    image: fritasDaCasa,
    imageSmall: fritasDaCasaSmall,
    featured: false,
    badge: null,
  },
  {
    id: "combo-brasa",
    name: "Combo Brasa",
    category: "combos",
    description: "Duplo smash, batata crocante e refrigerante.",
    price: 49.9,
    image: fogoDuplo,
    imageSmall: fogoDuploSmall,
    featured: true,
    badge: "Combo",
  },
];

export const menuCategories = [
  { id: "all", label: "Todos" },
  { id: "burgers", label: "Burgers" },
  { id: "combos", label: "Combos" },
  { id: "porcoes", label: "Porções" },
  { id: "bebidas", label: "Bebidas" },
];
