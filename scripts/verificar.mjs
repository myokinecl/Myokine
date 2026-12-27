// Revisión antes de publicar: corta la publicación si hay enlaces rotos, figuras inexistentes,
// artículos sin "Para usar hoy", categorías sin tema o infografías/artículos sin su página para compartir.
// Uso: npm run verificar
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { cargarDatos } from "./datos.mjs";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const d = await cargarDatos();
const PARA_HOY = d.PARA_HOY;
const errores = [];
const publicados = d.STATIC_ARTICLES.filter((a) => !a.borrador && !d.ARTICULOS_OCULTOS.includes(a.slug));
const slugs = new Set(d.STATIC_ARTICLES.map((a) => a.slug));
const infos = new Set(d.INFOGRAFIAS.map((i) => i.slug));
const catsConTema = new Set(d.TEMAS_JOURNAL.flatMap((t) => t.categorias));

const vistos = new Set();
for (const a of d.STATIC_ARTICLES) {
  if (vistos.has(a.slug)) errores.push(`Slug repetido: ${a.slug}`);
  vistos.add(a.slug);
  for (const [, s] of a.content.matchAll(/\(#\/articulo\/([^)\s#]+)\)/g)) if (!slugs.has(s)) errores.push(`${a.slug}: enlace a artículo inexistente "${s}"`);
  for (const [, s] of a.content.matchAll(/\(#\/infografias\/([^)\s#]+)\)/g)) if (!infos.has(s)) errores.push(`${a.slug}: enlace a infografía inexistente "${s}"`);
  for (const [, f] of a.content.matchAll(/\[\[figura:([^\]]+)\]\]/g)) if (!d.FIGURAS[f]) errores.push(`${a.slug}: figura inexistente "${f}"`);
  for (const [, r] of a.content.matchAll(/\[\[repaso:([^\]]+)\]\]/g)) if (!d.REPASOS[r]) errores.push(`${a.slug}: repaso inexistente "${r}"`);
}
for (const [id, r] of Object.entries(d.REPASOS))
  r.preguntas.forEach((p, i) => { if (!(p.correcta >= 0 && p.correcta < p.opciones.length)) errores.push(`Repaso ${id}, pregunta ${i + 1}: respuesta correcta fuera de rango`); });
for (const a of publicados) {
  if (!catsConTema.has(a.categoryValue)) errores.push(`${a.slug}: la categoría "${a.categoryValue}" no está en ningún tema de la portada`);
  if (!a.paraHoy && !PARA_HOY[a.slug]) errores.push(`${a.slug}: falta "Para usar hoy"`);
  if (!existsSync(join(RAIZ, "public/articulo", `${a.slug}.html`))) errores.push(`${a.slug}: falta su página para compartir (corre python3 scripts/articulos_compartir.py)`);
}
for (const i of d.INFOGRAFIAS) {
  if (!existsSync(join(RAIZ, "public/i", `${i.slug}.html`))) errores.push(`Infografía ${i.slug}: falta public/i/${i.slug}.html (corre python3 scripts/infografias_compartir.py)`);
}

// Kits para pacientes: cada recurso con sus láminas, su página para compartir y fuentes que existan.
let recursosKit = 0;
const slugsKit = new Set();
for (const f of readdirSync(join(RAIZ, "src/data/kits"))) {
  const KIT = JSON.parse(readFileSync(join(RAIZ, "src/data/kits", f), "utf8"));
  for (const r of KIT.recursos) {
    recursosKit++;
    if (slugsKit.has(r.slug)) errores.push(`Kit ${KIT.id}: el slug "${r.slug}" se repite en otro kit`);
    slugsKit.add(r.slug);
    if (!existsSync(join(RAIZ, "public/k", `${r.slug}.html`))) errores.push(`Kit ${r.slug}: falta public/k/${r.slug}.html (corre python3 scripts/kits.py)`);
    r.laminas.forEach((_, i) => {
      if (!existsSync(join(RAIZ, "public/kit", KIT.id, `${r.slug}-${i + 1}.jpg`))) errores.push(`Kit ${r.slug}: falta la lámina ${i + 1} (corre python3 scripts/kits.py)`);
    });
    for (const fu of r.fuentes) if (!KIT.referencias[fu]) errores.push(`Kit ${r.slug}: fuente inexistente "${fu}"`);
  }
}

if (errores.length) {
  console.error(`✗ ${errores.length} problema(s):\n- ` + errores.join("\n- "));
  process.exit(1);
}
console.log(`✓ Todo en orden: ${publicados.length} artículos, ${d.INFOGRAFIAS.length} infografías, ${Object.keys(d.FIGURAS).length} figuras, ${recursosKit} recursos en los kits.`);
