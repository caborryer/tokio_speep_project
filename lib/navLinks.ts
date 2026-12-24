import { whatsappLink } from "./contact";

/**
 * Menú principal del sitio (etiquetas amarillas). ÚNICO lugar donde se define:
 * lo usa el componente <SiteNav /> en la home y en todas las vistas.
 * Para agregar, quitar o renombrar un botón, edita solo esta lista.
 * (Si pasas de 9 botones, revisa que quepan sin chocar con el contenido de cada vista.)
 */
export type NavLink = { href: string; label: string };

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Inicio" },
  { href: "/reto", label: "El Reto" },
  { href: "/dona", label: "Compra un km" },
  { href: "/manu", label: "Manu" },
  { href: "/marcas", label: "Marcas" },
  { href: "/aliados", label: "Aliados" },
  { href: "/road-to-500", label: "Road to 500" },
  { href: "/tienda", label: "Tienda" },
  { href: "/juego", label: "Juego" },
];

/** Botón amarillo grande de arriba a la derecha: abre WhatsApp (externo, pestaña nueva). */
export const CTA_LINK: NavLink = {
  href: whatsappLink("Hola, quiero comprar y hacer parte de El Reto 500 Kilómetros. ¿Me das más información?"),
  label: "Compra ahora",
};
