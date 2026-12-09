import type { TemaJournal } from "../data/temas";

/** Íconos de línea propios, un trazo y un grosor, para los temas de la portada. */
export function IconoTema({ icono }: { icono: TemaJournal["icono"] }) {
  const p = { fill: "none", stroke: "#1D2433", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" className="w-14 h-14 sm:w-16 sm:h-16" aria-hidden="true">
      {icono === "dolor" && (
        <g {...p}>
          <path d="M24 8a10 10 0 0 0-10 10c0 7 4 9 4 14h12c0-5 4-7 4-14A10 10 0 0 0 24 8Z" />
          <path d="M19 38h10M21 42h6" />
          <path d="M24 14l-3 6h6l-3 6" stroke="#c0392b" />
        </g>
      )}
      {icono === "espalda" && (
        <g {...p}>
          {[8, 15, 22, 29, 36].map((y) => (
            <rect key={y} x="18" y={y} width="12" height="5" rx="2" />
          ))}
          <path d="M24 6v36" strokeDasharray="1 6" />
        </g>
      )}
      {icono === "articulaciones" && (
        <g {...p}>
          <path d="M18 6l4 16M30 42l-4-16" />
          <circle cx="24" cy="24" r="5" />
          <path d="M14 6h8M26 42h8" />
        </g>
      )}
      {icono === "tendones" && (
        <g {...p}>
          <path d="M20 6v22c0 6-6 8-6 12h22c0-3-3-5-7-6-3-1-5-3-5-7V6" />
          <path d="M23 12v14" />
        </g>
      )}
      {icono === "fuerza" && (
        <g {...p}>
          <rect x="6" y="17" width="5" height="14" rx="1.5" />
          <rect x="11" y="14" width="5" height="20" rx="1.5" />
          <rect x="32" y="14" width="5" height="20" rx="1.5" />
          <rect x="37" y="17" width="5" height="14" rx="1.5" />
          <path d="M16 24h16" />
        </g>
      )}
      {icono === "mente" && (
        <g {...p}>
          <path d="M32 30a13 13 0 1 1-6-24 10 10 0 0 0 6 24Z" />
          <path d="M34 10h6l-6 7h6" />
        </g>
      )}
      {icono === "nutricion" && (
        <g {...p}>
          <path d="M24 14c-4-4-14-3-14 8 0 9 6 18 10 18 2 0 3-1 4-1s2 1 4 1c4 0 10-9 10-18 0-11-10-12-14-8Z" />
          <path d="M24 14c0-4 2-7 5-8" />
        </g>
      )}
      {icono === "clinicos" && (
        <g {...p}>
          <path d="M14 6v10a8 8 0 0 0 16 0V6" />
          <path d="M22 24v6a8 8 0 0 0 16 0v-4" />
          <circle cx="38" cy="22" r="4" />
        </g>
      )}
    </svg>
  );
}
