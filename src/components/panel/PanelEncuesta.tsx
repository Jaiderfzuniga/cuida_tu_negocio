import { useEffect, useMemo, useState } from 'react';
import { encuestasDe } from '../../services/store';
import { porId } from '../../data/catalogo';
import { esFacil, esUtil, FACILIDAD, textoDe, UTILIDAD_HERRAMIENTAS, UTILIDAD_PLATAFORMA } from '../../lib/encuesta';
import { exportarEncuesta, type RespuestaEncuesta } from '../../lib/exportarExcel';
import type { Diagnostico, EncuestaUtilidad, Negocio } from '../../types';
import { Barra, Kpi, Seccion, Vacio, td, th } from './ui';

type Fila = { negocio: Negocio; diagnosticos: Diagnostico[] };
const respuestas = (k: number) => `${k} ${k === 1 ? 'respuesta' : 'respuestas'}`;
const fecha = (iso?: string) => (iso ? new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
export const herramientasUsadas = (e: EncuestaUtilidad) =>
  [...e.herramientas.map((id) => porId(id)?.nombre.split(' (')[0] ?? id), ...(e.otra ? [`Otra: ${e.otra}`] : [])].join(', ');

/** Une cada respuesta con su negocio y dice si es la primera del negocio (la que cuenta para el estudio). */
export function unirEncuestas(filas: Fila[], encuestas: EncuestaUtilidad[]): RespuestaEncuesta[] {
  const negocioDe = new Map<string, Negocio>();
  for (const f of filas) for (const d of f.diagnosticos) negocioDe.set(d.id, f.negocio);
  const vistas = new Set<string>();
  return [...encuestas].sort((a, b) => (a.fecha ?? '').localeCompare(b.fecha ?? '')).flatMap((e) => {
    const negocio = negocioDe.get(e.diagnosticoId);
    if (!negocio) return [];
    const primera = !vistas.has(negocio.id!);
    vistas.add(negocio.id!);
    return [{ negocio, encuesta: e, primera }];
  });
}

/** Pestaña «Encuesta de utilidad»: respuestas de la encuesta de la etapa dos y su descarga en Excel. */
export function PanelEncuesta({ filas }: { filas: Fila[] }) {
  const [encuestas, setEncuestas] = useState<EncuestaUtilidad[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => { encuestasDe().then(setEncuestas).catch((e) => setError(e.message)); }, []);

  const todas = useMemo(() => (encuestas ? unirEncuestas(filas, encuestas) : []), [filas, encuestas]);
  // Para los resúmenes cuenta una respuesta por negocio: la primera (regla del estudio).
  const primeras = todas.filter((r) => r.primera).map((r) => r.encuesta);
  const usaron = primeras.filter((e) => e.usoHerramientas);
  const n = primeras.length;

  const usadas = new Map<string, number>();
  for (const e of usaron) {
    for (const id of e.herramientas) usadas.set(id, (usadas.get(id) ?? 0) + 1);
    if (e.otra) usadas.set('otra', (usadas.get('otra') ?? 0) + 1);
  }
  const reparto = <T extends string>(lista: { id: T; texto: string }[], valor: (e: EncuestaUtilidad) => T | undefined, sobre: EncuestaUtilidad[]) =>
    lista.map((o, k) => <Barra key={o.id} texto={o.texto} valor={sobre.filter((e) => valor(e) === o.id).length} total={sobre.length} color={k < 2 ? 'var(--verde)' : k === 2 ? 'var(--ambar)' : 'var(--naranja)'} />);

  if (error) return <p className="mt-5 text-naranja-texto">{error}</p>;
  if (!encuestas) return <p className="mt-5 text-tenue">Cargando…</p>;

  return (
    <div className="mt-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 max-w-[640px] text-sm text-tenue">Respuestas de la encuesta que aparece al terminar el seguimiento. Los resúmenes cuentan una respuesta por negocio: la primera.</p>
        <button type="button" className="btn btn-primario min-h-11 text-sm" disabled={!todas.length} onClick={() => exportarEncuesta(todas)}>Descargar respuestas en Excel</button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi t="Respondieron la encuesta" v={`${n} de ${filas.length}`} />
        <Kpi t="Usaron alguna herramienta" v={`${usaron.length} de ${n}`} />
        <Kpi t="La plataforma les pareció útil" v={`${primeras.filter(esUtil).length} de ${n}`} nota="«Muy útil» o «Útil»" color="var(--verde-texto)" />
        <Kpi t="Les pareció fácil de usar" v={`${primeras.filter(esFacil).length} de ${n}`} nota="«Muy fácil» o «Fácil»" color="var(--verde-texto)" />
      </div>

      {n === 0 ? <Seccion titulo="Sin respuestas todavía"><Vacio>Cuando un negocio termine su seguimiento y responda la encuesta, sus respuestas aparecerán aquí.</Vacio></Seccion> : (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            <Seccion titulo="¿Qué tan útil fue la plataforma?" nota={`Pregunta 4 · ${respuestas(n)}`}>
              <div className="flex flex-col gap-3">{reparto(UTILIDAD_PLATAFORMA, (e) => e.utilidadPlataforma, primeras)}</div>
            </Seccion>
            <Seccion titulo="¿Qué tan fácil fue usarla?" nota={`Pregunta 5 · ${respuestas(n)}`}>
              <div className="flex flex-col gap-3">{reparto(FACILIDAD, (e) => e.facilidad, primeras)}</div>
            </Seccion>
            <Seccion titulo="¿Qué tan útiles fueron las herramientas?" nota={`Pregunta 3 · ${usaron.length === 1 ? 'solo el negocio que usó' : `solo los ${usaron.length} que usaron`} alguna`}>
              {usaron.length === 0 ? <Vacio>Nadie dijo haber usado herramientas.</Vacio>
                : <div className="flex flex-col gap-3">{reparto(UTILIDAD_HERRAMIENTAS, (e) => e.utilidadHerramientas, usaron)}</div>}
            </Seccion>
            <Seccion titulo="¿Cuáles usaron?" nota="Pregunta 2 · podían marcar varias">
              {usadas.size === 0 ? <Vacio>Sin herramientas marcadas.</Vacio> : (
                <div className="flex flex-col gap-3">
                  {[...usadas.entries()].sort((a, b) => b[1] - a[1]).map(([id, c]) => (
                    <Barra key={id} texto={id === 'otra' ? 'Otra' : porId(id)?.nombre.split(' (')[0] ?? id} valor={c} total={usaron.length} />
                  ))}
                </div>
              )}
            </Seccion>
          </div>

          <Seccion titulo="Respuestas por negocio" nota="Lo mismo que trae el Excel: lo que respondió cada negocio y su comentario.">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead><tr>
                  {['Negocio', '1. ¿Usó alguna?', '2. ¿Cuáles?', '3. Herramientas', '4. Plataforma', '5. Facilidad', 'Comentario'].map((h) => <th key={h} className={th}>{h}</th>)}
                </tr></thead>
                <tbody>
                  {todas.map(({ negocio, encuesta: e, primera }) => (
                    <tr key={e.diagnosticoId}>
                      <td className={`${td} font-bold`}>{negocio.nombre}<div className="text-xs font-normal text-tenue">{fecha(e.fecha)}{primera ? '' : ' · respuesta adicional'}</div></td>
                      <td className={td}>{e.usoHerramientas ? 'Sí' : 'No'}</td>
                      <td className={td}>{e.usoHerramientas ? herramientasUsadas(e) : '—'}</td>
                      <td className={td}>{textoDe(UTILIDAD_HERRAMIENTAS, e.utilidadHerramientas) || '—'}</td>
                      <td className={td}>{textoDe(UTILIDAD_PLATAFORMA, e.utilidadPlataforma)}</td>
                      <td className={td}>{textoDe(FACILIDAD, e.facilidad)}</td>
                      <td className={`${td} text-tenue`}>{e.comentario || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Seccion>
        </>
      )}
    </div>
  );
}
