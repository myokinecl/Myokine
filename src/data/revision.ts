/**
 * Artículos ocultos del journal.
 * Agrega aquí el `slug` de los artículos que todavía no están revisados.
 * No se borran: siguen en data.ts y vuelven a aparecer al quitarlos de esta lista.
 */
export const ARTICULOS_OCULTOS: string[] = ["ejercicio-diabetes-pediatrica-ispad-2022"];

// Artículos fusionados: el slug viejo abre el que quedó (links ya compartidos siguen funcionando).
export const REDIRECCIONES: Record<string, string> = {
  "guia-dolor-lumbar-inespecifico-jama-2026": "revision-dolor-lumbar-jama-2026",
  "conceptos-actuales-ejercicio-pliometrico-2015": "pliometria-rehabilitacion-deportiva-davies",
  "ejercicio-diabetes-pediatrica-ispad-2022": "ejercicio-ninos-adolescentes-diabetes",
};
