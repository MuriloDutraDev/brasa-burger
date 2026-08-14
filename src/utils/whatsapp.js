import { BUSINESS } from "../constants/business";

export function createWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(message)}`;
}

export function createProductWhatsAppUrl(product) {
  return createWhatsAppUrl(
    `Olá! Gostaria de pedir o ${product.name}. Poderia me informar o prazo de entrega?`,
  );
}
