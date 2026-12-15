import type { InsigniaId } from './insignias';

/**
 * Qué insignias ya se celebraron, para no repetir la animación grande al recargar la página.
 * `alcance` es «negocio:diagnóstico» (el último): así cada intento nuevo vuelve a celebrar las
 * insignias que tenga desbloqueadas, sin importar el número de intento (pedido del usuario),
 * pero la misma celebración no se repite al refrescar ese mismo resultado. Se guarda en
 * localStorage (no en Supabase): es solo presentación de este navegador, como useTema.ts.
 */
const clave = (alcance: string, id: InsigniaId) => `insignia-vista:${alcance}:${id}`;

export function yaVista(alcance: string, id: InsigniaId): boolean {
  try {
    return localStorage.getItem(clave(alcance, id)) === '1';
  } catch {
    return true; // si no hay localStorage, no se muestra el efecto (mejor que fallar)
  }
}

export function marcarVista(alcance: string, id: InsigniaId): void {
  try {
    localStorage.setItem(clave(alcance, id), '1');
  } catch {
    // nada que guardar; el efecto simplemente se repetirá
  }
}
