import { supabase } from './supabase';

/**
 * Registro de uso de la web (panel del investigador, pestaña «Uso de la web»):
 * páginas vistas, clics en «Ir a la herramienta» y guías abiertas.
 * No guarda datos personales: solo la página, la herramienta o guía, el negocio (si hay sesión),
 * si se entró desde celular o computador, y la fecha. El investigador no se registra, para que sus
 * propias revisiones no inflen las cifras. Si algo falla, la web sigue igual: el registro nunca la frena.
 */
export type TipoEvento = 'visita' | 'clic_herramienta' | 'guia';

let contexto: { negocioId: string | null; investigador: boolean; conSesion: boolean } = { negocioId: null, investigador: false, conSesion: false };

/** Lo llama `RegistroDeVisitas` cada vez que cambia la sesión. */
export function configurarRegistro(c: typeof contexto) { contexto = c; }

const dispositivo = (): 'celular' | 'computador' => {
  try { return window.matchMedia('(max-width: 899px), (pointer: coarse)').matches ? 'celular' : 'computador'; }
  catch { return 'computador'; }
};

/** Nombre corto de la página a partir de la ruta (sin ids). null = no se registra. */
export function paginaDe(ruta: string): string | null {
  const p = ruta.replace(/\/+$/, '').split('/')[1] ?? '';
  const MAPA: Record<string, string> = {
    '': 'inicio', 'como-funciona': 'como-funciona', catalogo: 'herramientas', guias: 'guias',
    cuestionario: 'cuestionario', resultado: 'resultado', ruta: 'ruta', historial: 'historial',
    negocio: 'negocio', ingresar: 'ingresar', encuesta: 'encuesta',
  };
  return MAPA[p] ?? null; // el panel y el cambio de clave no se cuentan
}

export function registrar(tipo: TipoEvento, pagina: string, detalle?: string) {
  if (!supabase || contexto.investigador) return;
  const fila = {
    tipo, pagina, detalle: detalle ?? null, dispositivo: dispositivo(),
    // Sin sesión la base exige que no vaya negocio; con sesión, solo el propio (reglas de acceso de «evento»).
    negocio_id: contexto.conSesion ? contexto.negocioId : null,
  };
  void supabase.from('evento').insert(fila).then(({ error }) => {
    if (error && import.meta.env.DEV) console.warn('No se pudo registrar el uso:', error.message);
  });
}

// ───────── Lectura (solo investigador) ─────────
export interface Evento { fecha: string; negocioId: string | null; tipo: TipoEvento; pagina: string; detalle: string | null; dispositivo: string | null }

/** Todos los eventos desde una fecha, por tandas de 1000 (el máximo que entrega Supabase por consulta). */
export async function eventosDesde(desde: Date | null): Promise<Evento[]> {
  if (!supabase) return [];
  const todos: Evento[] = [];
  for (let i = 0; ; i += 1000) {
    let q = supabase.from('evento').select('fecha, negocio_id, tipo, pagina, detalle, dispositivo').order('id').range(i, i + 999);
    if (desde) q = q.gte('fecha', desde.toISOString());
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    todos.push(...(data ?? []).map((f) => ({ fecha: f.fecha, negocioId: f.negocio_id, tipo: f.tipo, pagina: f.pagina, detalle: f.detalle, dispositivo: f.dispositivo })));
    if (!data || data.length < 1000) return todos;
  }
}
