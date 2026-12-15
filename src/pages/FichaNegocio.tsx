import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Pagina, Cargando } from '../components/Pagina';
import { Seccion, Vacio, td, th } from '../components/panel/ui';
import { todosLosNegocios } from '../services/store';
import { eventosDesde, type Evento } from '../services/registro';
import { preguntasPara, maxPuntos } from '../lib/puntaje';
import { rutaAl100 } from '../lib/motor';
import { calcularInsignias } from '../lib/insignias';
import { COLOR } from '../lib/colores';
import type { Diagnostico, Negocio, Pregunta } from '../types';

type Fila = { negocio: Negocio; diagnosticos: Diagnostico[] };
const PLATAFORMA: Record<string, string> = { whatsapp: 'WhatsApp', nequi: 'Nequi', daviplata: 'DaviPlata', bancolombia: 'Bancolombia', facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', correo: 'Correo', banca: 'Banca en línea' };
const fecha = (iso: string) => new Date(iso).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });

const CHIP = {
  ok: 'bg-[color-mix(in_srgb,var(--verde)_22%,transparent)] text-verde-texto',
  mod: 'bg-[color-mix(in_srgb,var(--ambar)_24%,transparent)] text-[var(--texto)]',
  alta: 'bg-[color-mix(in_srgb,var(--naranja)_22%,transparent)] text-naranja-texto',
  na: 'border border-borde text-tenue',
};
const Chip = ({ tipo, children }: { tipo: keyof typeof CHIP; children: string }) =>
  <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${CHIP[tipo]}`}>{children}</span>;

/** Nivel de una respuesta según la rúbrica: puntaje máximo = aceptable, 0 = alta vulnerabilidad. */
function nivel(p: Pregunta, d?: Diagnostico) {
  if (!d) return <span className="text-tenue">—</span>;
  const o = p.opciones.find((x) => x.id === d.respuestas[p.id]);
  if (!o) return <span className="text-tenue">—</span>;
  if (o.omitir) return <Chip tipo="na">No aplica</Chip>;
  if (o.puntos >= maxPuntos(p)) return <Chip tipo="ok">Aceptable</Chip>;
  return o.puntos === 0 ? <Chip tipo="alta">Alta</Chip> : <Chip tipo="mod">Moderada</Chip>;
}

/** Ficha de un negocio en el panel del investigador: intentos, respuestas, herramientas abiertas e insignias. */
export default function FichaNegocio() {
  const { id } = useParams();
  const [fila, setFila] = useState<Fila | null | undefined>(undefined);
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    todosLosNegocios().then((t) => setFila(t.find((f) => f.negocio.id === id) ?? null)).catch((e) => setError(e.message));
    eventosDesde(null).then((ev) => setEventos(ev.filter((e) => e.negocioId === id))).catch(() => setEventos([]));
  }, [id]);

  const insignias = useMemo(() => calcularInsignias(fila?.diagnosticos ?? []), [fila]);
  if (error) return <Pagina ancho="ancho" titulo="Ficha del negocio"><p className="text-naranja-texto">{error}</p></Pagina>;
  if (fila === undefined) return <Cargando />;
  if (fila === null) return <Pagina ancho="ancho" titulo="Ficha del negocio"><p>No se encontró el negocio. <Link to="/panel">Volver al panel</Link></p></Pagina>;

  const { negocio: n, diagnosticos: ds } = fila;
  const pre = ds.find((d) => d.momento === 'pre');
  const post = ds.find((d) => d.momento === 'post');
  const preguntas = preguntasPara(n);
  const ruta = pre ? rutaAl100(pre.respuestas, n, pre.niveles).map((p) => p.herramienta) : [];
  const clics = (hid: string) => eventos.filter((e) => e.tipo === 'clic_herramienta' && e.detalle === hid).length;
  const abiertas = ruta.filter((h) => clics(h.id) > 0).length;
  const visitas = eventos.filter((e) => e.tipo === 'visita');
  const ultima = eventos.length ? eventos[eventos.length - 1].fecha : null;
  const etiqueta = (d: Diagnostico, k: number) => (d.momento === 'pre' ? 'Inicial' : d === post ? '1.er seguimiento' : `Intento ${k + 1}`);

  return (
    <Pagina ancho="ancho" volver="/panel" titulo={n.nombre}>
      <Link to="/panel" className="mt-2 inline-flex min-h-11 items-center font-bold text-naranja-texto">← Volver a Negocios</Link>
      <p className="m-0 mt-1 text-[15px] text-tenue">
        {n.tipo} · {n.trabajadores} · {n.plataformas.map((p) => PLATAFORMA[p] ?? p).join(', ') || 'sin plataformas'} · {n.celular === 'iphone' ? 'iPhone' : 'Android'}, {n.tienePc ? 'con computador' : 'sin computador'}
      </p>

      <div className="mt-5 flex flex-col gap-4">
        <Seccion titulo="Sus intentos" nota="Para el estudio cuentan el inicial y el primer seguimiento; los demás son evolución.">
          {ds.length === 0 ? <Vacio>Todavía no ha hecho ningún diagnóstico.</Vacio> : (
            <div className="grid gap-3 md:grid-cols-3">
              {ds.map((d, k) => (
                <div key={d.id} className={`rounded-2xl border-2 p-4 ${d === post ? 'border-[var(--acento)]' : 'border-borde'}`}>
                  <div className={`text-xs font-bold ${d === post ? 'text-naranja-texto' : 'text-tenue'}`}>{etiqueta(d, k)} · {fecha(d.fecha)}</div>
                  <div className="font-display text-[30px] font-black">{d.niveles.general} %</div>
                  <div className="text-xs text-tenue">I {d.niveles.Identificar} · P {d.niveles.Proteger} · R {d.niveles.Recuperar}</div>
                </div>
              ))}
            </div>
          )}
        </Seccion>

        <Seccion titulo="Cómo respondió cada pregunta" nota="Nivel de la respuesta en el diagnóstico inicial y en el primer seguimiento.">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead><tr><th className={th}>Pregunta</th><th className={th}>Función</th><th className={th}>Inicial</th><th className={th}>1.er seguimiento</th></tr></thead>
              <tbody>
                {preguntas.map((p) => (
                  <tr key={p.id}>
                    <td className={td}>{p.texto}</td>
                    <td className={td} style={{ color: COLOR[p.funcion].texto }}>{p.funcion}</td>
                    <td className={td}>{nivel(p, pre)}</td>
                    <td className={td}>{nivel(p, post)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Seccion>

        <div className="grid gap-4 md:grid-cols-2">
          <Seccion titulo="Herramientas de su ruta" nota={ruta.length ? `Las de su diagnóstico inicial. Abrió ${abiertas} de ${ruta.length} al menos una vez.` : undefined}>
            {ruta.length === 0 ? <Vacio>Sin ruta: no tiene diagnóstico inicial o ya estaba en 100 %.</Vacio> : (
              <table className="w-full border-collapse text-sm">
                <thead><tr><th className={th}>Herramienta</th><th className={th}>¿La abrió?</th></tr></thead>
                <tbody>
                  {ruta.map((h) => {
                    const c = clics(h.id);
                    return (
                      <tr key={h.id}>
                        <td className={td}>{h.nombre.split(' (')[0]}</td>
                        <td className={td}>{c ? <Chip tipo="ok">{`Sí · ${c} ${c === 1 ? 'vez' : 'veces'}`}</Chip> : <Chip tipo="alta">No</Chip>}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </Seccion>

          <Seccion titulo="Insignias" nota="Según su último intento.">
            {insignias.length === 0 ? <Vacio>Sin diagnósticos todavía.</Vacio> : (
              <div className="flex flex-col gap-2.5">
                {insignias.map((i) => (
                  <div key={i.id} className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold">{i.titulo}</span>
                    <Chip tipo={i.desbloqueada ? 'ok' : 'mod'}>{i.desbloqueada ? 'Lograda' : 'Pendiente'}</Chip>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-5 border-t-2 border-borde pt-4 text-sm">
              <div className="font-bold">Uso de la web</div>
              <div className="mt-2 flex justify-between"><span className="text-tenue">Visitas</span><b>{visitas.length}</b></div>
              <div className="mt-2 flex justify-between"><span className="text-tenue">Guías abiertas</span><b>{eventos.filter((e) => e.tipo === 'guia').length}</b></div>
              <div className="mt-2 flex justify-between"><span className="text-tenue">Última visita</span><b>{ultima ? fecha(ultima) : '—'}</b></div>
            </div>
          </Seccion>
        </div>
      </div>
    </Pagina>
  );
}
