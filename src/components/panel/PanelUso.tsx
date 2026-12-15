import { useEffect, useMemo, useState } from 'react';
import { eventosDesde, type Evento } from '../../services/registro';
import { porId } from '../../data/catalogo';
import { rutaAl100 } from '../../lib/motor';
import { COLOR } from '../../lib/colores';
import { FUNCIONES, type Diagnostico, type Negocio } from '../../types';
import { Barra, Kpi, Seccion, Vacio, td, th } from './ui';

type Fila = { negocio: Negocio; diagnosticos: Diagnostico[] };
type Periodo = '7' | '30' | 'todo';
const DIA = 86_400_000;

export const PAGINAS: Record<string, string> = {
  inicio: 'Inicio', 'como-funciona': 'Cómo funciona', herramientas: 'Herramientas', guias: 'Guías', cuestionario: 'Cuestionario',
  resultado: 'Resultado', ruta: 'Mi ruta', historial: 'Mi avance', negocio: 'Datos del negocio', ingresar: 'Ingresar', encuesta: 'Encuesta',
};
const nombreHerramienta = (id: string) => porId(id)?.nombre.split(' (')[0] ?? id;
const corta = (d: Date) => d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });

/** Agrupa las visitas por día (7 días) o por semana (30 días o desde el inicio, máximo 12 semanas). */
function serie(eventos: Evento[], periodo: Periodo) {
  const visitas = eventos.filter((e) => e.tipo === 'visita').map((e) => new Date(e.fecha).getTime());
  const hoy = new Date(); hoy.setHours(23, 59, 59, 999);
  const paso = periodo === '7' ? DIA : 7 * DIA;
  const primero = visitas.length ? Math.min(...visitas) : hoy.getTime();
  const cuantos = periodo === '7' ? 7 : periodo === '30' ? 5 : Math.min(12, Math.max(1, Math.ceil((hoy.getTime() - primero) / paso)));
  return Array.from({ length: cuantos }, (_, k) => {
    const fin = hoy.getTime() - (cuantos - 1 - k) * paso;
    const ini = fin - paso;
    return { etiqueta: periodo === '7' ? corta(new Date(fin)) : `Sem. del ${corta(new Date(ini + 1))}`, valor: visitas.filter((t) => t > ini && t <= fin).length };
  });
}

/** Pestaña «Uso de la web»: visitas, clics en herramientas y guías abiertas (registro de services/registro.ts). */
export function PanelUso({ filas }: { filas: Fila[] }) {
  const [periodo, setPeriodo] = useState<Periodo>('30');
  const [eventos, setEventos] = useState<Evento[] | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setEventos(null);
    const desde = periodo === 'todo' ? null : new Date(Date.now() - Number(periodo) * DIA);
    eventosDesde(desde).then(setEventos).catch((e) => setError(e.message));
  }, [periodo]);

  // Herramientas que más se recomendaron: la ruta del diagnóstico inicial de cada negocio.
  const recomendadas = useMemo(() => {
    const conInicial = filas.filter((f) => f.diagnosticos.some((d) => d.momento === 'pre'));
    const cuenta = new Map<string, number>();
    for (const f of conInicial) {
      const pre = f.diagnosticos.find((d) => d.momento === 'pre')!;
      for (const p of rutaAl100(pre.respuestas, f.negocio, pre.niveles)) cuenta.set(p.herramienta.id, (cuenta.get(p.herramienta.id) ?? 0) + 1);
    }
    return { total: conInicial.length, lista: [...cuenta.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8) };
  }, [filas]);

  const r = useMemo(() => {
    if (!eventos) return null;
    const visitas = eventos.filter((e) => e.tipo === 'visita');
    const clics = eventos.filter((e) => e.tipo === 'clic_herramienta' && e.detalle);
    const negocios = new Set(eventos.map((e) => e.negocioId).filter(Boolean));
    const paginas = new Map<string, number>();
    for (const v of visitas) paginas.set(v.pagina, (paginas.get(v.pagina) ?? 0) + 1);
    const porHerr = new Map<string, { clics: number; negocios: Set<string> }>();
    for (const c of clics) {
      const x = porHerr.get(c.detalle!) ?? { clics: 0, negocios: new Set<string>() };
      x.clics += 1; if (c.negocioId) x.negocios.add(c.negocioId);
      porHerr.set(c.detalle!, x);
    }
    return {
      visitas: visitas.length, clics: clics.length, guias: eventos.filter((e) => e.tipo === 'guia').length, negocios: negocios.size,
      serie: serie(eventos, periodo),
      porFuncion: FUNCIONES.map((f) => ({ f, n: clics.filter((c) => porId(c.detalle!)?.funcion === f).length })),
      paginas: [...paginas.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5),
      herramientas: [...porHerr.entries()].sort((a, b) => b[1].clics - a[1].clics).slice(0, 10),
    };
  }, [eventos, periodo]);

  const filtro = (p: Periodo, t: string) => (
    <button type="button" className="chip" aria-pressed={periodo === p} onClick={() => setPeriodo(p)}>{t}</button>
  );
  const maxSerie = r ? Math.max(1, ...r.serie.map((s) => s.valor)) : 1;

  return (
    <div className="mt-5 flex flex-col gap-4">
      <div className="flex flex-wrap gap-2.5" aria-label="Periodo">
        {filtro('7', 'Últimos 7 días')}{filtro('30', 'Últimos 30 días')}{filtro('todo', 'Desde el inicio')}
      </div>
      {error && <p className="m-0 text-naranja-texto">{error}</p>}
      {!r ? <p className="m-0 text-tenue">Cargando…</p> : (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Kpi t="Visitas" v={r.visitas} nota="páginas vistas" />
            <Kpi t="Negocios que entraron" v={`${r.negocios} de ${filas.length}`} nota="con su cuenta" />
            <Kpi t="Clics en herramientas" v={r.clics} nota="enlaces oficiales abiertos" />
            <Kpi t="Guías abiertas" v={r.guias} nota="paso a paso" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Seccion titulo={periodo === '7' ? 'Visitas por día' : 'Visitas por semana'} nota="Páginas vistas en el periodo elegido.">
              {r.visitas === 0 ? <Vacio>Todavía no hay visitas en este periodo.</Vacio> : (
                <div className="flex h-[200px] items-end gap-2 border-b-2 border-borde px-1">
                  {r.serie.map((s) => (
                    <div key={s.etiqueta} className="flex min-w-0 flex-1 flex-col items-center gap-1">
                      <span className="text-xs font-bold">{s.valor}</span>
                      <div className="w-full max-w-[52px] rounded-t-lg bg-[var(--acento)]" style={{ height: `${Math.round((s.valor / maxSerie) * 160)}px` }} />
                    </div>
                  ))}
                </div>
              )}
              {r.visitas > 0 && (
                <div className="mt-2 flex gap-2 px-1">
                  {r.serie.map((s) => <span key={s.etiqueta} className="min-w-0 flex-1 text-center text-[11px] leading-tight text-tenue">{s.etiqueta}</span>)}
                </div>
              )}
            </Seccion>

            <Seccion titulo="Clics en herramientas por función" nota={`De los ${r.clics} clics en enlaces oficiales.`}>
              <div className="flex flex-col gap-3">
                {r.porFuncion.map(({ f, n }) => <Barra key={f} texto={<b style={{ color: COLOR[f].texto }}>{f}</b>} valor={n} total={r.clics} color={COLOR[f].fuerte} />)}
              </div>
              <div className="mt-5 border-t-2 border-borde pt-4">
                <div className="text-sm font-bold">Páginas más vistas</div>
                {r.paginas.length === 0 ? <Vacio>Sin visitas todavía.</Vacio> : r.paginas.map(([p, n]) => (
                  <div key={p} className="mt-2 flex justify-between text-sm"><span className="text-tenue">{PAGINAS[p] ?? p}</span><b>{n}</b></div>
                ))}
              </div>
            </Seccion>
          </div>

          <Seccion titulo="Herramientas con más clics" nota="Cuántas veces se abrió cada una y cuántos negocios distintos la abrieron.">
            {r.herramientas.length === 0 ? <Vacio>Todavía nadie ha abierto una herramienta en este periodo.</Vacio> : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead><tr><th className={th}>#</th><th className={th}>Herramienta</th><th className={th}>Función</th><th className={th}>Clics</th><th className={th}>Negocios</th></tr></thead>
                  <tbody>
                    {r.herramientas.map(([id, x], k) => {
                      const h = porId(id);
                      return (
                        <tr key={id}>
                          <td className={`${td} text-tenue`}>{k + 1}</td>
                          <td className={`${td} font-semibold`}>{nombreHerramienta(id)}</td>
                          <td className={td} style={{ color: h ? COLOR[h.funcion].texto : undefined }}>{h?.funcion ?? '—'}</td>
                          <td className={`${td} font-bold`}>{x.clics}</td>
                          <td className={td}>{x.negocios.size} de {filas.length}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Seccion>

          <Seccion titulo="Herramientas más recomendadas" nota="Cuántos negocios recibieron cada herramienta en la ruta de su diagnóstico inicial.">
            {recomendadas.lista.length === 0 ? <Vacio>Todavía no hay diagnósticos iniciales.</Vacio> : (
              <div className="flex flex-col gap-3">
                {recomendadas.lista.map(([id, n]) => {
                  const h = porId(id);
                  return <Barra key={id} texto={nombreHerramienta(id)} valor={n} total={recomendadas.total} color={h ? COLOR[h.funcion].fuerte : undefined} />;
                })}
              </div>
            )}
          </Seccion>
        </>
      )}
    </div>
  );
}
