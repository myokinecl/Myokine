import React from "react";
import type { Article } from "../data";
import { TEMAS_JOURNAL, KIT_POR_TEMA } from "../data/temas";
import { whatsappContactUrl } from "./Contacto";

/** Tres entradas a la app según quién llega: paciente, clínico o estudiante. */
export type CaminoId = "dolor" | "clinicos" | "estudiantes";

type Lista = { titulo: string; bajada?: string; slugs: string[] };

const CAMINOS: Record<CaminoId, { titulo: string; corto: string; bajada: string; listas: Lista[] }> = {
  dolor: {
    titulo: "Tengo dolor",
    corto: "Entender qué te pasa, qué puedes hacer y cuándo consultar.",
    bajada:
      "Si te duele algo y no sabes qué creer, empieza por aquí. Son lecturas cortas, en simple, que puedes mostrarle a tu familia o a quien te atiende.",
    listas: [
      {
        titulo: "Empieza aquí",
        slugs: [
          "explicar-el-dolor-1-el-dolor-protege",
          "cuando-preocuparte-senales-de-alarma",
          "dolor-persistente-fisiologia-no-anatomia",
          "como-saber-si-recibes-una-buena-atencion",
        ],
      },
      {
        titulo: "Lo que también influye en el dolor",
        slugs: [
          "cabeza-que-no-para-sueno-dolor",
          "autoeficacia-sentirse-capaz-dolor",
          "aceptacion-dolor-no-es-resignarse",
          "ejercicio-hipoalgesia-una-sesion-y-regular-vaegter-2020",
        ],
      },
    ],
  },
  clinicos: {
    titulo: "Atiendo pacientes",
    corto: "Evidencia resumida y herramientas para explicar en la consulta.",
    bajada:
      "Lo que necesitas para decidir y explicar: resúmenes de guías y revisiones, y material para usar con el paciente en la misma sesión.",
    listas: [
      {
        titulo: "Decisiones frecuentes en la consulta",
        slugs: [
          "revision-dolor-lumbar-jama-2026",
          "dolor-hombro-atencion-primaria-haas-2026",
          "guia-holandesa-tendinopatia-aquiles-de-vos-2021",
          "esguince-de-tobillo-que-hacer",
          "cuando-preocuparte-senales-de-alarma",
          "chequeo-cardiovascular-antes-de-entrenar",
        ],
      },
      {
        titulo: "Para explicar el dolor",
        slugs: [
          "lenguaje-confianza-en-la-consulta",
          "educacion-neurociencia-dolor-pne-metanalisis-louw",
          "patologizacion-narrativa-adaptacion",
          "explicar-el-dolor-1-el-dolor-protege",
        ],
      },
    ],
  },
  estudiantes: {
    titulo: "Estoy estudiando",
    corto: "Rutas de lectura para pasar del paper a la decisión clínica.",
    bajada:
      "Rutas ordenadas para estudiar un tema de principio a fin. Cada una parte por lo básico y termina en cómo se usa con un paciente.",
    listas: [
      {
        titulo: "Neurociencia del dolor, paso a paso",
        bajada: "La serie de Morten Hoegh en JOSPT, en ocho partes.",
        slugs: ["neurociencia-dolor-practica-parte-"],
      },
      {
        titulo: "Razonamiento clínico y sesgos",
        slugs: [
          "sesgo-confirmacion-camilla-clinica",
          "riesgo-de-confundir-correlacion-causalidad-deporte",
          "maquina-de-creer-alcock",
          "nuevo-modelo-clinico-triangulacion-radar",
          "fuerza-no-es-todo-rehabilitacion",
          "modelo-transteorico-cambio-adherencia",
        ],
      },
      {
        titulo: "Carga, tejido y retorno al deporte",
        slugs: [
          "guia-mecanobiologia-biologia-fisica-2015",
          "tendinopatia-rotuliana-carga-progresiva-breda-2021",
          "biomecanica-injerto-lca-ejercicio-seguro",
          "pliometria-rehabilitacion-deportiva-davies",
          "aspetar-hamstring-injury-pathway-2026",
          "aspetar-rectus-femoris-injury-pathway-2026",
        ],
      },
      {
        titulo: "Columna lumbar en profundidad",
        slugs: [
          "revision-dolor-lumbar-jama-2026",
          "paradoja-imagenologia-lumbar",
          "cambios-estructurales-funcionales-musculos-espalda-2019",
          "cambios-control-motor-dolor-lumbar-2019",
          "musculos-espalda-dolor-lumbar-cronico-matheve-2023",
        ],
      },
      {
        titulo: "Fisiología del ejercicio aplicada",
        slugs: [
          "fitness-cardiorrespiratorio-signo-vital",
          "pasos-diarios-cambio-minimo-relevante",
          "chequeo-cardiovascular-antes-de-entrenar",
          "evaluacion-preparticipativa-ecg-deportista",
          "nutricion-ejercicio-ninos-adolescentes",
          "obesidad-cirugia-bariatrica-ejercicio",
          "nutricion-persona-mayor",
        ],
      },
    ],
  },
};

export const CAMINOS_IDS = Object.keys(CAMINOS) as CaminoId[];

/** Un slug que termina en "-" toma todos los artículos que empiezan así (una serie), en orden. */
function resolver(slugs: string[], articulos: Article[]): Article[] {
  const out: Article[] = [];
  for (const s of slugs) {
    if (s.endsWith("-")) {
      out.push(...articulos.filter((a) => a.slug.startsWith(s)).sort((a, b) => a.slug.localeCompare(b.slug, "es", { numeric: true })));
    } else {
      const a = articulos.find((x) => x.slug === s) ?? articulos.find((x) => x.slug.startsWith(s));
      if (a) out.push(a);
    }
  }
  return out.filter((a, i) => out.indexOf(a) === i);
}

/** Las tres tarjetas de la portada. */
export function CaminosPortada() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {CAMINOS_IDS.map((id) => (
        <a
          key={id}
          href={`#/para/${id}`}
          className="rounded-[14px] border-[1.5px] border-[#1D2433] bg-white px-4 py-4 no-underline hover:bg-[#F6F7F8] transition-colors"
        >
          <span className="block font-display text-[19px] font-bold text-[#1D2433]">{CAMINOS[id].titulo}</span>
          <span className="block text-[15px] leading-snug text-[#5A6170] mt-1">{CAMINOS[id].corto}</span>
        </a>
      ))}
    </div>
  );
}

function Fila({ a, n }: { a: Article; n?: number; key?: React.Key }) {
  return (
    <li>
      <a href={`#/articulo/${a.slug}`} className="flex gap-4 py-4 border-b border-[#E3E5E8] no-underline group">
        {n !== undefined && <span className="font-display text-[18px] font-bold text-[#5A6170] w-6 shrink-0 tabular-nums">{n}</span>}
        <span>
          <span className="block font-display text-[18px] font-semibold leading-snug text-[#1D2433] group-hover:underline">{a.title}</span>
          <span className="block text-[15px] text-[#5A6170] mt-1">{a.readingTime} min de lectura</span>
        </span>
      </a>
    </li>
  );
}

export default function Camino({ id, articulos }: { id: CaminoId; articulos: Article[] }) {
  const c = CAMINOS[id];
  const esRuta = id === "estudiantes";
  const temasZona = TEMAS_JOURNAL.filter((t) => ["lumbar-pelvis-cadera", "hombro", "rodilla-tobillo-pie"].includes(t.id));
  return (
    <section className="max-w-3xl mx-auto">
      <a href="#/" className="inline-block mb-3 text-[15px] font-semibold text-[#0F5C4D] underline underline-offset-4">← Volver a la portada</a>
      <h1 className="font-display text-[34px] sm:text-[44px] font-bold leading-[1.08] tracking-[-0.025em] text-[#1D2433]">{c.titulo}</h1>
      <p className="font-serif text-[19px] leading-relaxed text-[#5A6170] mt-4 mb-10">{c.bajada}</p>

      {id === "clinicos" && (
        <div className="grid gap-3 sm:grid-cols-3 mb-12">
          {[
            { href: "#/pizarra", t: "Pizarra de consulta", d: "Dibuja y explica con gráficos listos." },
            { href: "#/kit/espalda", t: "Kits para pacientes", d: "Recursos en orden, para mandar uno por vez." },
            { href: "#/infografias", t: "Infografías", d: "Láminas por tema para enviar por WhatsApp." },
          ].map((h) => (
            <a key={h.href} href={h.href} className="rounded-[14px] bg-[#F6F7F8] px-4 py-4 no-underline hover:bg-[#ECEEF0]">
              <span className="block font-display text-[18px] font-bold text-[#1D2433]">{h.t}</span>
              <span className="block text-[15px] text-[#5A6170] mt-1">{h.d}</span>
            </a>
          ))}
        </div>
      )}

      {c.listas.map((l) => {
        const arts = resolver(l.slugs, articulos);
        if (!arts.length) return null;
        return (
          <div key={l.titulo} className="mb-12">
            <h2 className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#1D2433] pb-2 border-b-[1.5px] border-[#1D2433]">
              {l.titulo}
            </h2>
            {l.bajada && <p className="text-[15px] text-[#5A6170] mt-2">{l.bajada}</p>}
            <ol>{arts.map((a, i) => <Fila key={a.slug} a={a} n={esRuta ? i + 1 : undefined} />)}</ol>
          </div>
        );
      })}

      {id === "dolor" && (
        <div className="mb-12">
          <h2 className="font-display text-[24px] sm:text-[26px] font-bold tracking-[-0.015em] text-[#1D2433] pb-2 border-b-[1.5px] border-[#1D2433]">
            Según dónde te duele
          </h2>
          <div className="grid gap-3 sm:grid-cols-3 mt-4">
            {temasZona.map((t) => (
              <a key={t.id} href={`#/temas/${t.id}`} className="rounded-[14px] bg-[#F6F7F8] px-4 py-4 no-underline hover:bg-[#ECEEF0]">
                <span className="block font-display text-[18px] font-bold text-[#1D2433]">{t.nombre}</span>
                <span className="block text-[15px] text-[#5A6170] mt-1">
                  Artículos, láminas{KIT_POR_TEMA[t.id] ? " y kit" : ""}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}

      {id === "estudiantes" && (
        <div className="rounded-[18px] bg-[#F6F7F8] px-5 py-6 sm:px-7">
          <h2 className="font-display text-[22px] font-bold text-[#1D2433]">¿Quieres acompañamiento?</h2>
          <p className="font-serif text-[18px] leading-relaxed text-[#1D2433] mt-2 mb-4">
            Hago mentorías para estudiantes y kinesiólogos que quieren integrar la biomecánica con el dolor en su razonamiento clínico.
          </p>
          <a
            href={whatsappContactUrl("Hola Lukas, vi MyoKine y me interesa la mentoría para ")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center px-5 rounded-[12px] bg-[#0F5C4D] text-white text-[16px] font-semibold no-underline hover:bg-[#0B4A3E]"
          >
            Escríbeme por WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}
