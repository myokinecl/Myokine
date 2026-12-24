import { useEffect, useState } from "react";

type EventoInstalar = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const esIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent);
const instalada = () =>
  window.matchMedia?.("(display-mode: standalone)").matches || (navigator as unknown as { standalone?: boolean }).standalone === true;

/** Botón "Instalar la app": usa el aviso del navegador en Android/Chrome y explica los pasos en iPhone. */
export default function InstalarApp({ className = "" }: { className?: string }) {
  const [evento, setEvento] = useState<EventoInstalar | null>(null);
  const [ayudaIOS, setAyudaIOS] = useState(false);
  const [lista, setLista] = useState(false);

  useEffect(() => {
    if (instalada()) {
      setLista(true);
      return;
    }
    const antes = (e: Event) => {
      e.preventDefault();
      setEvento(e as EventoInstalar);
    };
    const hecho = () => setLista(true);
    window.addEventListener("beforeinstallprompt", antes);
    window.addEventListener("appinstalled", hecho);
    return () => {
      window.removeEventListener("beforeinstallprompt", antes);
      window.removeEventListener("appinstalled", hecho);
    };
  }, []);

  if (lista || (!evento && !esIOS())) return null;

  const instalar = async () => {
    if (evento) {
      await evento.prompt();
      const r = await evento.userChoice;
      if (r.outcome === "accepted") setLista(true);
      setEvento(null);
    } else {
      setAyudaIOS((v) => !v);
    }
  };

  return (
    <div className={className}>
      <button
        type="button"
        onClick={instalar}
        className="inline-flex items-center gap-2 rounded-xl border border-[#1D2433]/20 hover:border-[#1D2433] bg-white font-semibold text-[15px] text-[#1D2433] px-4 py-2.5 min-h-11 cursor-pointer"
      >
        <img src="/icon-192.png" alt="" width={22} height={22} className="rounded-md" />
        Instalar la app en tu celular
      </button>
      {ayudaIOS && (
        <p className="mt-3 text-[15px] leading-relaxed text-[#5A6170] max-w-[30em]">
          En iPhone: toca el botón <strong className="text-[#1D2433]">Compartir</strong> de Safari (el cuadrado con la flecha hacia arriba) y elige{" "}
          <strong className="text-[#1D2433]">Agregar a inicio</strong>. MyoKine queda con su ícono, como una app.
        </p>
      )}
    </div>
  );
}
