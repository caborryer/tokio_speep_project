"use client";

import * as React from "react";
import ClothingRailHero, { type RailGarment } from "@/components/ui/product-rail-gallery";
import s from "./RailWithSkeleton.module.css";

type Props = React.ComponentProps<typeof ClothingRailHero> & { items: RailGarment[] };

const MAX_WAIT_MS = 8000;

/**
 * Muestra un esqueleto (riel + camisetas con brillo) mientras se descargan las imágenes de las
 * camisetas y, cuando están listas, hace un fundido hacia el riel real. Si alguna imagen falla o
 * tarda más de MAX_WAIT_MS, muestra el riel igualmente.
 */
export default function RailWithSkeleton(props: Props) {
  const [ready, setReady] = React.useState(false);
  const { items } = props;

  React.useEffect(() => {
    const srcs = Array.from(new Set(items.flatMap((i) => [i.image, i.backImage, i.sideImage]).filter(Boolean) as string[]));
    let pending = srcs.length;
    let done = false;
    const finish = () => { if (!done) { done = true; setReady(true); } };
    if (!pending) { finish(); return; }
    const timer = window.setTimeout(finish, MAX_WAIT_MS);
    const imgs = srcs.map((src) => {
      const img = new Image();
      const one = () => { if (--pending <= 0) { window.clearTimeout(timer); finish(); } };
      img.onload = one;
      img.onerror = one;
      img.src = src;
      return img;
    });
    return () => { done = true; window.clearTimeout(timer); imgs.forEach((i) => { i.onload = null; i.onerror = null; }); };
  }, [items]);

  if (!ready) {
    return (
      <div className={`${s.wrap} ${s.skel}`} role="status" aria-busy="true" aria-label="Cargando camisetas" data-testid="rail-skeleton">
        <div className={s.bar} />
        <div className={s.row} aria-hidden="true">
          {items.map((it, i) => <span key={it.id} className={s.shirt} style={{ ["--d" as string]: `${i * 0.15}s` }} />)}
        </div>
        <p className={s.label}>Cargando camisetas…</p>
      </div>
    );
  }
  return <div className={`${s.wrap} ${s.in}`}><ClothingRailHero {...props} /></div>;
}
