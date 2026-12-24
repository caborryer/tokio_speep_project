"use client";

import type { ReactNode } from "react";

/**
 * Envoltorio del escenario de cada vista.
 *
 * - Escritorio / tablet horizontal: el escenario 1920x1080 se ajusta con CSS (alto y ancho) y no hay scroll.
 * - Móvil vertical (composición apilada): el contenido conserva su tamaño natural y la vista se desplaza
 *   verticalmente; el scroll lo hace este contenedor (ver `.fit` en Scene.module.css y Home.module.css).
 *   Antes el contenido se reducía hasta "caber", lo que dejaba la página fija y diminuta.
 */
export default function FitStage({ className, children }: { className: string; children: ReactNode }) {
  return <div className={className}>{children}</div>;
}
