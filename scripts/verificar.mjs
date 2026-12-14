// Revisión antes de publicar: corta la publicación si hay enlaces rotos, figuras inexistentes,
// artículos sin "Para usar hoy", categorías sin tema o infografías/artículos sin su página para compartir.
// Uso: npm run verificar
import { existsSync } from "node:fs";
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
}
for (const a of publicados) {
  if (!catsConTema.has(a.categoryValue)) errores.push(`${a.slug}: la categoría "${a.categoryValue}" no está en ningún tema de la portada`);
  if (!a.paraHoy && !PARA_HOY[a.slug]) errores.push(`${a.slug}: falta "Para usar hoy"`);
  if (!existsSync(join(RAIZ, "public/articulo", `${a.slug}.html`))) errores.push(`${a.slug}: falta su página para compartir (corre python3 scripts/articulos_compartir.py)`);
}
for (const i of d.INFOGRAFIAS) {
  if (!existsSync(join(RAIZ, "public/i", `${i.slug}.html`))) errores.push(`Infografía ${i.slug}: falta public/i/${i.slug}.html (corre python3 scripts/infografias_compartir.py)`);
}

if (errores.length) {
  console.error(`✗ ${errores.length} problema(s):\n- ` + errores.join("\n- "));
  process.exit(1);
}
console.log(`✓ Todo en orden: ${publicados.length} artículos, ${d.INFOGRAFIAS.length} infografías, ${Object.keys(d.FIGURAS).length} figuras.`);
