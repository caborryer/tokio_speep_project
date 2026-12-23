/**
 * Contacto del reto: WhatsApp e Instagram.
 * Cambia aquí el número o la cuenta y se actualizan todos los botones del sitio.
 */
export const WHATSAPP_NUMBER = "573046259401"; // +57 304 6259401
export const INSTAGRAM_URL = "https://www.instagram.com/42ktokio";
export const DISSENT_URL = "https://dissentrunning.com/";

/** Enlace de WhatsApp con un mensaje ya escrito. */
export const whatsappLink = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
