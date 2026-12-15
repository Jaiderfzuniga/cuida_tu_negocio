import { describe, expect, it } from 'vitest';
import { calcularInsignias, UMBRAL_ACEPTABLE } from '../src/lib/insignias';
import type { Diagnostico, Niveles } from '../src/types';

const diag = (id: string, niveles: Niveles, momento: Diagnostico['momento'] = 'post'): Diagnostico => ({
  id, negocioId: 'n1', momento, fecha: `2026-12-1${id}T10:00:00Z`, respuestas: {}, niveles,
});
const desbloqueadas = (lista: Diagnostico[]) => calcularInsignias(lista).filter((i) => i.desbloqueada).map((i) => i.id);

describe('insignias', () => {
  it('sin diagnósticos no hay insignias', () => {
    expect(calcularInsignias([])).toHaveLength(0);
  });

  it('el umbral es el nivel aceptable de la escala (66 %)', () => {
    expect(UMBRAL_ACEPTABLE).toBe(66);
  });

  it('en el primer diagnóstico se desbloquean las de función y la general, pero nunca «mejora»', () => {
    const lista = [diag('1', { Identificar: 100, Proteger: 100, Recuperar: 100, general: 100 }, 'pre')];
    expect(desbloqueadas(lista)).toEqual(['Identificar', 'Proteger', 'Recuperar', 'general']);
  });

  it('65 % no alcanza y 66 % sí', () => {
    const lista = [diag('1', { Identificar: 65, Proteger: 66, Recuperar: 0, general: 44 }, 'pre')];
    expect(desbloqueadas(lista)).toEqual(['Proteger']);
  });

  it('«mejora» se gana al subir el nivel general frente al primer diagnóstico', () => {
    const lista = [
      diag('1', { Identificar: 40, Proteger: 40, Recuperar: 40, general: 40 }, 'pre'),
      diag('2', { Identificar: 50, Proteger: 50, Recuperar: 50, general: 50 }),
    ];
    expect(desbloqueadas(lista)).toEqual(['mejora']);
  });

  it('el estado lo manda el último diagnóstico', () => {
    const lista = [
      diag('1', { Identificar: 90, Proteger: 90, Recuperar: 90, general: 90 }, 'pre'),
      diag('2', { Identificar: 30, Proteger: 30, Recuperar: 30, general: 30 }),
    ];
    expect(desbloqueadas(lista)).toEqual([]);
  });
});
