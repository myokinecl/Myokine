import type { Infografia } from "./infografias";

// Versiones livianas de cada infografía (las genera scripts/infografias_compartir.py):
//   mini/NN.webp  480 px para las grillas
//   web/NN.webp   tamaño completo para verla en la app
// El JPG original queda solo para descargar y compartir.
const MINIS = import.meta.glob("../assets/images/infografias/mini/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const WEBS = import.meta.glob("../assets/images/infografias/web/*.webp", { eager: true, import: "default" }) as Record<string, string>;

const num = (i: Infografia) => i.id.replace("inf-", "").padStart(2, "0");

export const miniatura = (i: Infografia) => MINIS[`../assets/images/infografias/mini/${num(i)}.webp`] ?? i.image;
export const imagenWeb = (i: Infografia) => WEBS[`../assets/images/infografias/web/${num(i)}.webp`] ?? i.image;
