import type { Metadata } from "next";
import InfoPopup from "@/components/InfoPopup";
import Icon from "@/components/scene/Icon";
import { Lines } from "@/components/scene/Lorem";
import Scene from "@/components/scene/Scene";
import v from "@/components/scene/Views.module.css";
import { whatsappLink } from "@/lib/contact";

const DONA_COPY = [
  "Tu aporte se convierte en kilómetros reales para llevar a Manu a la meta.",
];

export const metadata: Metadata = {
  title: "Compra ahora / Compra un KM | El Reto 500 Kilómetros",
  description: "Compra kilómetros de la ruta y ayuda a Manuel a llegar a Las Vegas.",
};

/** Avance actual del reto (km completados de 500). */
const DONE_KM = 250;
const GOAL_KM = 500;

/**
 * Opciones de compra: kilómetros y su valor en pesos colombianos (COP).
 * `includes` es el texto de ejemplo que se ve en el pop-up de la moneda: reemplázalo por el real.
 */
const TIERS = [
  { km: "0.1", cop: 50_000, label: "$ 50K", includes: ["0.1 km de la ruta de Manu", "Tu nombre en el muro de compradores"] },
  { km: "0.5", cop: 100_000, label: "$ 100K", includes: ["0.5 km de la ruta de Manu", "Tu nombre en el muro de compradores", "Sticker oficial del reto"] },
  { km: "1", cop: 250_000, label: "$ 250K", includes: ["1 km de la ruta de Manu", "Tu nombre en el muro de compradores", "Sticker oficial del reto"] },
  { km: "5", cop: 1_000_000, label: "$ 1M", includes: ["5 km de la ruta de Manu", "Tu nombre en el muro de compradores", "Camiseta oficial del reto", "Póster firmado por Manu"] },
  { km: "10", cop: 2_000_000, label: "$ 2M", includes: ["10 km de la ruta de Manu", "Tu nombre en el muro de compradores", "Camiseta y póster firmados", "Tu marca o nombre en el vehículo de apoyo"] },
];

/** WhatsApp con el mensaje de la opción elegida. */
const buyLink = (t: (typeof TIERS)[number]) =>
  whatsappLink(
    `Quiero hacer parte de esta historia comprando ${t.km} ${t.km === "1" ? "kilómetro" : "kilómetros"} por valor de $${t.cop.toLocaleString("es-CO")} COP, dame más información`,
  );
const ROW_Y = [226, 305, 388, 469, 557];

export default function DonaPage() {
  const pct = Math.min(100, Math.round((DONE_KM / GOAL_KM) * 100));
  return (
    <Scene
      bg="dona"
      map={{ star: { l: 720, t: 845 }, bubble: { l: 677, t: 706, w: 151 } }}
      stats={{
        km: { icon: "semaforo", value: "15" },
        temp: { icon: "helado" },
        goal: { icon: "carta" },
      }}
    >
      <div className={v.content}>
        <h1 className={`${v.gothic} ${v.dTitle}`}>
          <span className={v.dT1}>Compra ahora</span>
          <span className={v.dT2}>Compra un KM</span>
        </h1>

        <p className={`${v.copy} ${v.dCopy}`}>
          <Lines lines={DONA_COPY} />
        </p>

        <div className={v.progress}>
          <div className={v.progressRow}>
            <div className={v.dHead}><Icon name="manu-pixel" className={v.img} /></div>
            <div
              className={v.bar}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={GOAL_KM}
              aria-valuenow={DONE_KM}
              aria-label="Kilómetros completados"
              style={{ "--p": `${pct}%` } as React.CSSProperties}
            >
              <div className={v.barFill} />
            </div>
          </div>
          <div className={v.barText}>{DONE_KM} km/{GOAL_KM} Km</div>
        </div>

        <ul className={v.coins}>
          {TIERS.map((t, i) => (
            <li key={t.km} className={v.coin} style={{ "--y": ROW_Y[i] - 188 } as React.CSSProperties}>
              <InfoPopup
                trigger={<Icon name="moneda" className={v.coinImg} />}
                triggerLabel={`Ver qué incluye el pago de ${t.label}`}
                title={`Qué incluye ${t.label}`}
                subtitle={`Equivale a ${t.km} km de la ruta`}
                cta={{ href: buyLink(t), label: "Comprar por WhatsApp" }}
              >
                <ul>
                  {t.includes.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </InfoPopup>
              <a
                className={`${v.yTag} ${v.price}`}
                href={buyLink(t)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Comprar ${t.km} km por ${t.label} por WhatsApp`}
              >
                {t.label}
              </a>
              <span className={v.coinKm}>{t.km} Km</span>
            </li>
          ))}
        </ul>
      </div>
    </Scene>
  );
}
