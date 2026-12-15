import type { EncuestaUtilidad } from '../types';

/**
 * Preguntas y opciones de la encuesta de utilidad (etapa dos). Las usan la encuesta, el panel del
 * investigador y el Excel, para que el texto sea siempre el mismo.
 */
export const UTILIDAD_HERRAMIENTAS: { id: NonNullable<EncuestaUtilidad['utilidadHerramientas']>; texto: string }[] = [
  { id: 'muy', texto: 'Muy útiles' }, { id: 'algo', texto: 'Algo útiles' }, { id: 'poco', texto: 'Poco útiles' }, { id: 'nada', texto: 'No me sirvieron' },
];
export const UTILIDAD_PLATAFORMA: { id: EncuestaUtilidad['utilidadPlataforma']; texto: string }[] = [
  { id: 'muy', texto: 'Muy útil' }, { id: 'util', texto: 'Útil' }, { id: 'poco', texto: 'Poco útil' }, { id: 'nada', texto: 'Nada útil' },
];
export const FACILIDAD: { id: EncuestaUtilidad['facilidad']; texto: string }[] = [
  { id: 'muy_facil', texto: 'Muy fácil' }, { id: 'facil', texto: 'Fácil' }, { id: 'dificil', texto: 'Difícil' }, { id: 'muy_dificil', texto: 'Muy difícil' },
];

export const PREGUNTAS_ENCUESTA = {
  uso: '1. ¿Usaste alguna de las herramientas que te recomendó la plataforma?',
  cuales: '2. ¿Cuáles usaste?',
  utilidadHerramientas: '3. De las que usaste, ¿qué tan útiles te parecieron?',
  utilidadPlataforma: '4. En general, ¿qué tan útil te pareció la plataforma para la seguridad de tu negocio?',
  facilidad: '5. ¿Qué tan fácil fue usarla?',
  comentario: '¿Algo que quieras agregar?',
};

export const textoDe = <T extends string>(lista: { id: T; texto: string }[], id?: T) => lista.find((o) => o.id === id)?.texto ?? '';

/** Respuestas que cuentan como favorables en los resúmenes del panel. */
export const esUtil = (e: EncuestaUtilidad) => e.utilidadPlataforma === 'muy' || e.utilidadPlataforma === 'util';
export const esFacil = (e: EncuestaUtilidad) => e.facilidad === 'muy_facil' || e.facilidad === 'facil';
