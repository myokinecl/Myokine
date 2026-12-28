/**
 * Medición de visitas con GoatCounter (gratis, sin cookies, sin datos personales).
 *
 * Para activarla: crear la cuenta en goatcounter.com, copiar el código (lo que va
 * antes de ".goatcounter.com") y ponerlo en CODIGO. Vacío = apagada.
 *
 * Cuenta:
 *  - cada página que se abre (artículos, infografías, kits, Pizarra…), por su ruta;
 *  - cada vez que alguien toca un botón para compartir por WhatsApp (evento "whatsapp");
 *  - cada descarga de una imagen o PDF (evento "descarga").
 */
const CODIGO = "myokine";

type GC = { count: (v: { path: string; title?: string; event?: boolean }) => void };
declare global {
  interface Window {
    goatcounter?: GC & { no_onload?: boolean };
  }
}

const ruta = () => {
  const h = window.location.hash.replace(/^#/, "");
  return h && h !== "/" ? h : "/";
};

function contar(path: string, event = false) {
  try {
    window.goatcounter?.count?.({ path, title: event ? path : document.title, event });
  } catch {
    /* sin medición */
  }
}

export function iniciarMedicion() {
  if (!CODIGO || !import.meta.env.PROD || typeof window === "undefined") return;
  window.goatcounter = { no_onload: true } as Window["goatcounter"];
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${CODIGO}.goatcounter.com/count`;
  s.onload = () => contar(ruta());
  document.head.appendChild(s);

  // Las rutas son por hash: se cuenta cada cambio, con un pequeño retraso para tomar el título nuevo.
  window.addEventListener("hashchange", () => setTimeout(() => contar(ruta()), 300));

  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as HTMLElement)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("https://wa.me/")) contar(`whatsapp${ruta()}`, true);
      else if (a.hasAttribute("download")) contar(`descarga${ruta()}`, true);
    },
    true
  );
}
