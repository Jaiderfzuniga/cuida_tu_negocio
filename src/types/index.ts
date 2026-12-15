export type Funcion = 'Identificar' | 'Proteger' | 'Recuperar';
export const FUNCIONES: Funcion[] = ['Identificar', 'Proteger', 'Recuperar'];

export type Dispositivo = 'celular' | 'pc' | 'ambos';
export type Celular = 'android' | 'iphone';
/** «banca» ya no se ofrece en el formulario; se conserva solo para negocios registrados antes. */
export type Plataforma = 'whatsapp' | 'nequi' | 'daviplata' | 'bancolombia' | 'facebook' | 'instagram' | 'tiktok' | 'correo' | 'banca';

export interface Herramienta {
  id: string;
  funcion: Funcion;
  nombre: string;
  dispositivo: Dispositivo;
  url: string;
  /** Texto del botón del enlace principal; si no hay, dice «Abrir <nombre>». */
  textoUrl?: string;
  marca: string;
  /** Dominio del que se toma el logo, si el de la marca no publica su ícono (p. ej. www.bancolombia.com). */
  logo?: string;
  costo: string;
  espanol: boolean;
  accesibilidad: number;
  uso: string;
  subcategoria: string;
  rol: string;
  /** Enlaces oficiales adicionales (por ejemplo, cómo bloquear Nequi si pierdes el celular). */
  enlaces?: { texto: string; url: string }[];
}

export interface Opcion { id: string; texto: string; puntos: number; omitir?: boolean }

export interface Pregunta {
  id: string;
  funcion: Funcion;
  texto: string;
  ayuda: string;
  opciones: Opcion[];
  /** Herramientas que se recomiendan cuando la respuesta no tiene el puntaje máximo. */
  herramientas: string[];
  /** Frase corta para explicar la recomendación: «Porque …». */
  motivo: string;
  /** Solo se muestra si el negocio tiene computador o usa al menos una de las plataformas. */
  requiere?: { plataformas?: Plataforma[]; pc?: boolean };
}

export interface Negocio {
  id?: string;
  nombre: string;
  tipo: string;
  trabajadores: string;
  celular: Celular;
  tienePc: boolean;
  plataformas: Plataforma[];
}

export type Respuestas = Record<string, string>; // preguntaId -> opcionId

export interface Niveles { Identificar: number; Proteger: number; Recuperar: number; general: number }

export interface Diagnostico {
  id: string;
  negocioId: string;
  momento: 'pre' | 'post';
  fecha: string;
  respuestas: Respuestas;
  niveles: Niveles;
}

export interface Perfil { id: string; email: string; rol: 'propietario' | 'investigador' }

/** Encuesta de utilidad: se responde al terminar un diagnóstico de seguimiento (etapa dos). */
export interface EncuestaUtilidad {
  diagnosticoId: string;
  fecha?: string;
  usoHerramientas: boolean;
  /** Ids del catálogo que el dueño dice haber usado. */
  herramientas: string[];
  otra?: string;
  utilidadHerramientas?: 'muy' | 'algo' | 'poco' | 'nada';
  utilidadPlataforma: 'muy' | 'util' | 'poco' | 'nada';
  facilidad: 'muy_facil' | 'facil' | 'dificil' | 'muy_dificil';
  comentario?: string;
}
