import type { Metadata } from "next";
import Image from "next/image";
import { Lines } from "@/components/scene/Lorem";
import Scene from "@/components/scene/Scene";
import v from "@/components/scene/Views.module.css";
import { BRANDS, LINK_LABEL } from "@/lib/brands";

export const metadata: Metadata = {
  title: "Marcas aliadas | El Reto 500 Kilómetros",
  description: "Las marcas que corren con Manu El Reto 500 Kilómetros.",
};

const COPY = ["La marca que corre esta historia con Manu."];

export default function AliadosPage() {
  return (
    <Scene bg="marcas">
      <div className={v.content}>
        <h1 className={`${v.gothic} ${v.sTitle}`}>Aliados</h1>

        <p className={`${v.copy} ${v.sCopy}`}>
          <Lines lines={COPY} />
        </p>

        <ul className={`${v.allyGrid} ${BRANDS.length === 1 ? v.allySolo : ""}`}>
          {BRANDS.map((b) => {
            const body = (
              <>
                <span className={v.allyLogo}>
                  {b.logo ? (
                    <Image src={b.logo} alt={`Logo de ${b.name}`} width={324} height={140} unoptimized />
                  ) : (
                    <span className={`${v.gothic} ${v.allyInitial}`} aria-hidden="true">{b.name.charAt(0)}</span>
                  )}
                </span>
                <span className={v.allyName}>{b.name}</span>
              </>
            );
            return (
              <li key={b.name} className={v.allyCard}>
                {b.href ? (
                  <a
                    className={v.allyHit}
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${b.name} (se abre en una pestaña nueva)`}
                  >
                    {body}
                  </a>
                ) : (
                  body
                )}
                {!b.href && b.links && b.links.length > 0 && (
                  <span className={v.allyLinks}>
                    {b.links.map((l) => (
                      <a
                        key={l.href}
                        className={v.allyLink}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${b.name} en ${LINK_LABEL[l.type]} (se abre en una pestaña nueva)`}
                      >
                        {LINK_LABEL[l.type]} ↗
                      </a>
                    ))}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Scene>
  );
}
