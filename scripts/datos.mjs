// Carga los datos reales de la app (artículos, infografías, figuras) para los scripts de revisión.
// Uso: node scripts/datos.mjs > datos.json   o   import { cargarDatos } from "./datos.mjs"
import { build } from "esbuild";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");

export async function cargarDatos() {
  const dir = mkdtempSync(join(tmpdir(), "myokine-datos-"));
  const entrada = join(dir, "entrada.ts");
  writeFileSync(
    entrada,
    `export { STATIC_ARTICLES, BORRADORES, CATEGORIES } from ${JSON.stringify(join(RAIZ, "src/data.ts"))};
export { INFOGRAFIAS } from ${JSON.stringify(join(RAIZ, "src/data/infografias.ts"))};
export { FIGURAS } from ${JSON.stringify(join(RAIZ, "src/figuras/datos.ts"))};
export { TEMAS_JOURNAL } from ${JSON.stringify(join(RAIZ, "src/data/temas.ts"))};
export { ARTICULOS_OCULTOS } from ${JSON.stringify(join(RAIZ, "src/data/revision.ts"))};
export { PARA_HOY } from ${JSON.stringify(join(RAIZ, "src/data/paraHoy.ts"))};
export { REPASOS } from ${JSON.stringify(join(RAIZ, "src/data/repaso.ts"))};`
  );
  const salida = join(dir, "datos.mjs");
  await build({
    entryPoints: [entrada],
    bundle: true,
    format: "esm",
    platform: "node",
    outfile: salida,
    logLevel: "error",
    loader: { ".jpg": "file", ".jpeg": "file", ".png": "file", ".webp": "file", ".svg": "file" },
  });
  return import(pathToFileURL(salida).href);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const d = await cargarDatos();
  process.stdout.write(JSON.stringify({ articulos: d.STATIC_ARTICLES, infografias: d.INFOGRAFIAS.map(({ image, ...r }) => r), temas: d.TEMAS_JOURNAL, ocultos: d.ARTICULOS_OCULTOS }));
}
