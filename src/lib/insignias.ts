import type { Diagnostico, Funcion } from '../types';
import { FUNCIONES } from '../types';

/**
 * Insignias (sugerencia del jurado, OE3): reconocen cuando una función —o el negocio en
 * general— llega a un nivel «Aceptable», y cuando el negocio mejora frente a su primer
 * diagnóstico. No agregan datos nuevos: se calculan a partir de los niveles que ya guarda
 * cada Diagnostico (RF-03), así que no requieren cambios en Supabase.
 *
 * El umbral de 66 % es una propuesta provisional: divide la escala de 0 a 100 en tres partes
 * iguales y la insignia se gana en la parte más alta. Falta revisarlo con el asesor y
 * documentarlo en sustento-puntaje.md; queda aquí para ajustarlo en un solo lugar.
 */
export const UMBRAL_ACEPTABLE = 66;

export type InsigniaId = Funcion | 'general' | 'mejora';

export interface Insignia {
  id: InsigniaId;
  titulo: string;
  /** Qué representa la insignia, siempre visible (antes solo iba oculto en un title). */
  descripcion: string;
  /** Regla de desbloqueo en palabras, siempre la misma sin importar el estado (ficha emergente). */
  criterio: string;
  /** Si es una insignia de función, su color sigue el de COLOR[funcion] (lib/colores.ts). */
  funcion?: Funcion;
  desbloqueada: boolean;
  /** Texto corto para el estado actual: cuánto falta, o desde cuándo está desbloqueada. */
  detalle: string;
}

const TITULOS: Record<InsigniaId, string> = {
  Identificar: 'Identificación al día',
  Proteger: 'Protegido',
  Recuperar: 'Preparado para recuperar',
  general: 'Negocio protegido',
  mejora: 'Mejoraste tu seguridad',
};

const DESCRIPCIONES: Record<InsigniaId, string> = {
  Identificar: 'Sabes qué cuentas y equipos tiene tu negocio, y cuáles corren riesgo.',
  Proteger: 'Tus cuentas y equipos tienen barreras contra robos y fraudes.',
  Recuperar: 'Si pierdes el celular o el computador, puedes recuperar tu información.',
  general: 'Tu negocio llegó a un nivel aceptable en Identificar, Proteger y Recuperar.',
  mejora: 'Subiste tu nivel general frente a tu primer diagnóstico.',
};

const CRITERIOS: Record<InsigniaId, string> = {
  Identificar: `Se desbloquea cuando tu nivel en Identificar llega a ${UMBRAL_ACEPTABLE} % o más.`,
  Proteger: `Se desbloquea cuando tu nivel en Proteger llega a ${UMBRAL_ACEPTABLE} % o más.`,
  Recuperar: `Se desbloquea cuando tu nivel en Recuperar llega a ${UMBRAL_ACEPTABLE} % o más.`,
  general: `Se desbloquea cuando tu nivel general llega a ${UMBRAL_ACEPTABLE} % o más.`,
  mejora: 'Se desbloquea al repetir el diagnóstico, si tu nivel general quedó más alto que en el primero.',
};

/** Insignias del negocio según su historial de diagnósticos (el más reciente manda el estado). */
export function calcularInsignias(lista: Diagnostico[]): Insignia[] {
  if (!lista.length) return [];
  const actual = lista[lista.length - 1];
  const primero = lista[0];

  const deFuncion: Insignia[] = FUNCIONES.map((f) => {
    const nivel = actual.niveles[f];
    const desbloqueada = nivel >= UMBRAL_ACEPTABLE;
    return {
      id: f,
      titulo: TITULOS[f],
      descripcion: DESCRIPCIONES[f],
      criterio: CRITERIOS[f],
      funcion: f,
      desbloqueada,
      detalle: desbloqueada ? `Nivel aceptable: estás en ${nivel} %.` : `Estás en ${nivel} %. Te falta${UMBRAL_ACEPTABLE - nivel === 1 ? '' : 'n'} ${UMBRAL_ACEPTABLE - nivel} % para desbloquearla.`,
    };
  });

  const generalDesbloqueada = actual.niveles.general >= UMBRAL_ACEPTABLE;
  const general: Insignia = {
    id: 'general',
    titulo: TITULOS.general,
    descripcion: DESCRIPCIONES.general,
    criterio: CRITERIOS.general,
    desbloqueada: generalDesbloqueada,
    detalle: generalDesbloqueada
      ? `Nivel aceptable: estás en ${actual.niveles.general} %.`
      : `Estás en ${actual.niveles.general} %. Te falta${UMBRAL_ACEPTABLE - actual.niveles.general === 1 ? '' : 'n'} ${UMBRAL_ACEPTABLE - actual.niveles.general} % para desbloquearla.`,
  };

  const mejoro = lista.length > 1 && actual.niveles.general > primero.niveles.general;
  const mejora: Insignia = {
    id: 'mejora',
    titulo: TITULOS.mejora,
    descripcion: DESCRIPCIONES.mejora,
    criterio: CRITERIOS.mejora,
    desbloqueada: mejoro,
    detalle: mejoro
      ? `Subiste ${actual.niveles.general - primero.niveles.general} puntos desde tu primer diagnóstico (de ${primero.niveles.general} % a ${actual.niveles.general} %).`
      : lista.length > 1
        ? `Tu nivel sigue igual o más bajo que tu primer diagnóstico (${primero.niveles.general} %). Repite el diagnóstico después de usar tus herramientas.`
        : 'Todavía tienes un solo diagnóstico. Haz uno nuevo más adelante para poder desbloquearla.',
  };

  return [...deFuncion, general, mejora];
}
