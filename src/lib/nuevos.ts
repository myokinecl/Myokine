/**
 * Marca "Nuevo" lo que se agregó desde la última visita de esta persona.
 * Se guarda solo en su navegador (localStorage). En la primera visita no marca nada.
 */
const CLAVE = "myokine-vistos-v1";

export function calcularNuevos(ids: string[]): Set<string> {
  try {
    const guardado = localStorage.getItem(CLAVE);
    localStorage.setItem(CLAVE, JSON.stringify(ids));
    if (!guardado) return new Set();
    const vistos = new Set<string>(JSON.parse(guardado));
    return new Set(ids.filter((id) => !vistos.has(id)));
  } catch {
    return new Set();
  }
}
