import { useState } from "react";
import { ArrowLeft, ArrowRight, Download, Send } from "lucide-react";
import ESPALDA from "../data/kits/espalda.json";
import HOMBRO from "../data/kits/hombro.json";
import RODILLA from "../data/kits/rodilla.json";
import { INFOGRAFIAS } from "../data/infografias";
import { miniatura } from "../data/infografiasImagenes";
import { SITE_URL, whatsappShareUrl } from "./Contacto";

type Lamina = Record<string, unknown>;
export type RecursoKit = {
  slug: string;
  orden: number;
  grupo: "kit" | "estudio";
  titulo: string;
  resumen: string;
  laminas: Lamina[];
  fuentes: string[];
};

export type Kit = {
  id: string;
  zona: string;
  titulo: string;
  para: string;
  bajada: string;
  profundizar: string[];
  recursos: RecursoKit[];
  referencias: Record<string, { cita: string; doi: string }>;
};

/** Los kits, en el orden en que aparecen las pestañas. */
export const KITS = [ESPALDA, HOMBRO, RODILLA] as Kit[];
export const buscarKit = (id: string | null) => KITS.find((k) => k.id === id) ?? KITS[0];

const pasos = (k: Kit) => k.recursos.filter((r) => r.grupo === "kit");
const estudios = (k: Kit) => k.recursos.filter((r) => r.grupo === "estudio");
const imagen = (k: Kit, r: RecursoKit, i: number) => `/kit/${k.id}/${r.slug}-${i}.jpg`;
export const linkRecurso = (slug: string) => `${SITE_URL}/k/${slug}`;

function ir(hash: string) {
  window.location.hash = hash;
}

function Tarjeta({ k, r, numero }: { k: Kit; r: RecursoKit; numero?: number; key?: string }) {
  return (
    <button
      type="button"
      onClick={() => ir(`#/kit/${k.id}/${r.slug}`)}
      className="group w-full text-left grid grid-cols-[88px_1fr] sm:grid-cols-[112px_1fr] gap-4 sm:gap-5 items-center py-4 cursor-pointer"
    >
      <img
        src={imagen(k, r, 1)}
        alt=""
        loading="lazy"
        width={1080}
        height={1350}
        className="w-full aspect-[4/5] object-cover rounded-lg border border-[#E3E5E8]"
      />
      <span>
        {numero && <span className="block text-[14px] font-semibold text-[#0F5C4D] mb-1">Recurso {numero}</span>}
        <span className="block font-display text-[19px] sm:text-[21px] font-bold leading-snug text-[#1D2433] group-hover:text-[#0F5C4D]">
          {r.titulo}
        </span>
        <span className="block font-serif text-[16px] text-[#5A6170] leading-relaxed mt-1">{r.resumen}</span>
      </span>
    </button>
  );
}

function Pestanas({ actual }: { actual: Kit }) {
  return (
    <nav aria-label="Kits" className="flex flex-wrap gap-2 mb-8">
      {KITS.map((k) => (
        <button
          key={k.id}
          type="button"
          onClick={() => ir(`#/kit/${k.id}`)}
          aria-current={k.id === actual.id ? "page" : undefined}
          className={`rounded-full px-4 py-2 min-h-11 text-[15px] font-semibold cursor-pointer border ${
            k.id === actual.id ? "bg-[#1D2433] text-white border-[#1D2433]" : "border-[#1D2433]/20 text-[#1D2433] hover:border-[#1D2433]"
          }`}
        >
          {k.zona}
        </button>
      ))}
    </nav>
  );
}

function Portada({ k }: { k: Kit }) {
  const PASOS = pasos(k);
  const ESTUDIOS = estudios(k);
  const infos = k.profundizar.map((s) => INFOGRAFIAS.find((i) => i.slug === s)).filter(Boolean) as typeof INFOGRAFIAS;
  return (
    <div className="max-w-[720px] mx-auto">
      <Pestanas actual={k} />
      <span className="text-[#0F5C4D] text-sm font-bold block mb-3">{k.para}</span>
      <h1 className="font-display text-[40px] sm:text-[52px] font-extrabold tracking-[-0.025em] leading-[1.02] text-[#1D2433]">
        Kit de <mark className="hl">{k.zona.toLowerCase()}</mark>
      </h1>
      <p className="font-serif text-[19px] text-[#3A4152] leading-relaxed mt-5">{k.bajada}</p>
      <p className="font-serif text-[17px] text-[#5A6170] leading-relaxed mt-3">
        Si eres profesional, cada recurso tiene su propio link y sus imágenes, para mandar uno por vez.
      </p>
      <a
        href={whatsappShareUrl(`Te comparto el ${k.titulo} de MyoKine: recursos cortos para entender y manejar el dolor. ${linkRecurso(k.id)}`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0F5C4D] hover:bg-[#0B4A3E] text-white font-semibold text-[15px] px-5 py-3"
      >
        <Send className="w-4 h-4" /> Compartir el kit completo
      </a>

      <h2 className="font-display text-[24px] font-bold text-[#1D2433] mt-12 mb-1">El kit, en orden</h2>
      <p className="text-[15px] text-[#5A6170] mb-2">Pensado para leer uno por vez, de a poco.</p>
      <div className="divide-y divide-[#E3E5E8] border-y border-[#E3E5E8]">
        {PASOS.map((r, i) => (
          <Tarjeta key={r.slug} k={k} r={r} numero={i + 1} />
        ))}
      </div>

      <h2 className="font-display text-[24px] font-bold text-[#1D2433] mt-12 mb-1">Para quienes les gusta la evidencia</h2>
      <p className="text-[15px] text-[#5A6170] mb-2">Un estudio explicado en una página.</p>
      <div className="divide-y divide-[#E3E5E8] border-y border-[#E3E5E8]">
        {ESTUDIOS.map((r) => (
          <Tarjeta key={r.slug} k={k} r={r} />
        ))}
      </div>

      {infos.length > 0 && (
        <>
          <h2 className="font-display text-[24px] font-bold text-[#1D2433] mt-12 mb-1">Para profundizar</h2>
          <p className="text-[15px] text-[#5A6170] mb-4">Infografías más largas sobre el tema.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {infos.map((inf) => (
              <button
                key={inf.slug}
                type="button"
                onClick={() => ir(`#/infografias/${inf.slug}`)}
                className="text-left cursor-pointer group"
              >
                <img
                  src={miniatura(inf)}
                  alt=""
                  loading="lazy"
                  className="w-full aspect-[4/5] object-cover object-top rounded-lg border border-[#E3E5E8]"
                />
                <span className="block font-display text-[15px] font-semibold leading-snug text-[#1D2433] mt-2 group-hover:text-[#0F5C4D]">
                  {inf.title}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Recurso({ k, r }: { k: Kit; r: RecursoKit }) {
  const [estado, setEstado] = useState<string>("");
  const PASOS = pasos(k);
  const REFS = k.referencias;
  const lista = r.grupo === "kit" ? PASOS : estudios(k);
  const idx = lista.findIndex((x) => x.slug === r.slug);
  const anterior = idx > 0 ? lista[idx - 1] : null;
  const siguiente = idx < lista.length - 1 ? lista[idx + 1] : null;
  const urls = r.laminas.map((_, i) => imagen(k, r, i + 1));
  const nombre = (i: number) => `MyoKine-${r.slug}-${i + 1}.jpg`;

  const puedeCompartirArchivos =
    typeof navigator !== "undefined" &&
    typeof navigator.canShare === "function" &&
    (() => {
      try {
        return navigator.canShare({ files: [new File([""], "a.jpg", { type: "image/jpeg" })] });
      } catch {
        return false;
      }
    })();

  const enviarImagenes = async () => {
    try {
      setEstado("Preparando…");
      const files = await Promise.all(
        urls.map(async (u, i) => new File([await (await fetch(u)).blob()], nombre(i), { type: "image/jpeg" }))
      );
      await navigator.share({ files, title: r.titulo, text: `${r.titulo} · ${linkRecurso(r.slug)}` });
      setEstado("");
    } catch {
      setEstado("");
    }
  };

  const descargarTodas = () => {
    urls.forEach((u, i) => {
      const a = document.createElement("a");
      a.href = u;
      a.download = nombre(i);
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  };

  return (
    <div className="max-w-[720px] mx-auto">
      <button
        type="button"
        onClick={() => ir(`#/kit/${k.id}`)}
        className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#5A6170] hover:text-[#1D2433] min-h-11 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" /> {k.titulo}
      </button>
      <span className="text-[#0F5C4D] text-sm font-bold block mt-4 mb-2">
        {r.grupo === "kit" ? `Recurso ${idx + 1} de ${PASOS.length}` : "Para quienes les gusta la evidencia"}
      </span>
      <h1 className="font-display text-[34px] sm:text-[44px] font-extrabold tracking-[-0.02em] leading-[1.05] text-[#1D2433]">{r.titulo}</h1>
      <p className="font-serif text-[18px] text-[#3A4152] leading-relaxed mt-4">{r.resumen}</p>

      <div className="flex flex-wrap gap-3 mt-6">
        <a
          href={whatsappShareUrl(`${r.titulo}: ${linkRecurso(r.slug)}`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F5C4D] hover:bg-[#0B4A3E] text-white font-semibold text-[15px] px-5 py-3"
        >
          <Send className="w-4 h-4" /> Enviar link por WhatsApp
        </a>
        {puedeCompartirArchivos && (
          <button
            type="button"
            onClick={enviarImagenes}
            className="inline-flex items-center gap-2 rounded-xl border border-[#1D2433]/20 hover:border-[#1D2433] font-semibold text-[15px] px-5 py-3 cursor-pointer"
          >
            <Send className="w-4 h-4" /> {estado || (urls.length > 1 ? "Enviar las imágenes" : "Enviar la imagen")}
          </button>
        )}
        <button
          type="button"
          onClick={descargarTodas}
          className="inline-flex items-center gap-2 rounded-xl border border-[#1D2433]/20 hover:border-[#1D2433] font-semibold text-[15px] px-5 py-3 cursor-pointer"
        >
          <Download className="w-4 h-4" /> {urls.length > 1 ? `Descargar (${urls.length})` : "Descargar"}
        </button>
      </div>

      <div className="mt-8 space-y-6">
        {urls.map((u, i) => (
          <figure key={u} className="max-w-[540px]">
            <img
              src={u}
              alt={`${r.titulo}, lámina ${i + 1} de ${urls.length}`}
              width={1080}
              height={1350}
              loading={i === 0 ? "eager" : "lazy"}
              className="w-full h-auto rounded-xl border border-[#E3E5E8]"
            />
            <figcaption className="flex justify-between items-center mt-2 text-[14px] text-[#5A6170]">
              <span>
                Lámina {i + 1} de {urls.length}
              </span>
              <a href={u} download={nombre(i)} className="inline-flex items-center gap-1.5 font-semibold text-[#0F5C4D] min-h-11">
                <Download className="w-4 h-4" /> Descargar esta
              </a>
            </figcaption>
          </figure>
        ))}
      </div>

      {r.fuentes.length > 0 && (
        <div className="mt-10 pt-6 border-t border-[#E3E5E8]">
          <h2 className="font-display text-[18px] font-bold text-[#1D2433] mb-3">Fuentes</h2>
          <ul className="space-y-2">
            {r.fuentes.map((k) => (
              <li key={k} className="text-[14px] leading-relaxed text-[#5A6170]">
                {REFS[k]?.cita}{" "}
                {REFS[k]?.doi && (
                  <a href={`https://doi.org/${REFS[k].doi}`} target="_blank" rel="noopener noreferrer" className="text-[#0F5C4D] underline">
                    DOI
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <nav className="mt-10 grid grid-cols-2 gap-4" aria-label="Recursos del kit">
        <div>
          {anterior && (
            <button type="button" onClick={() => ir(`#/kit/${k.id}/${anterior.slug}`)} className="text-left cursor-pointer group">
              <span className="text-[13px] text-[#5A6170] inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Anterior
              </span>
              <span className="block font-display font-semibold text-[16px] text-[#1D2433] group-hover:text-[#0F5C4D]">{anterior.titulo}</span>
            </button>
          )}
        </div>
        <div className="text-right">
          {siguiente && (
            <button type="button" onClick={() => ir(`#/kit/${k.id}/${siguiente.slug}`)} className="text-right cursor-pointer group">
              <span className="text-[13px] text-[#5A6170] inline-flex items-center gap-1">
                Siguiente <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <span className="block font-display font-semibold text-[16px] text-[#1D2433] group-hover:text-[#0F5C4D]">{siguiente.titulo}</span>
            </button>
          )}
        </div>
      </nav>
    </div>
  );
}

export default function Kits({ kit, slug }: { kit: string | null; slug: string | null }) {
  const k = buscarKit(kit);
  const r = slug ? k.recursos.find((x) => x.slug === slug) : null;
  return r ? <Recurso k={k} r={r} /> : <Portada k={k} />;
}
