import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { Pagina, Cargando } from '../components/Pagina';
import { useSesion } from '../hooks/useSesion';
import { useDiagnosticos } from '../hooks/useDiagnostico';
import { rutaAl100 } from '../lib/motor';
import { encuestasDe, guardarEncuesta } from '../services/store';
import { FACILIDAD, PREGUNTAS_ENCUESTA as P, UTILIDAD_HERRAMIENTAS, UTILIDAD_PLATAFORMA } from '../lib/encuesta';
import type { EncuestaUtilidad } from '../types';

const OTRA = 'otra';

/**
 * Encuesta de utilidad (etapa dos): aparece al terminar un diagnóstico de seguimiento, antes del resultado.
 * Las herramientas que se ofrecen son las de la ruta del intento anterior, que es lo que se le recomendó.
 */
export default function Encuesta() {
  const { id } = useParams();
  const nav = useNavigate();
  const { negocio } = useSesion();
  const { lista, actual, cargando } = useDiagnosticos(id);
  const [yaRespondida, setYaRespondida] = useState<boolean | null>(null);
  const [uso, setUso] = useState<boolean | null>(null);
  const [cuales, setCuales] = useState<string[]>([]);
  const [otra, setOtra] = useState('');
  const [utilHerr, setUtilHerr] = useState<EncuestaUtilidad['utilidadHerramientas']>();
  const [utilPlat, setUtilPlat] = useState<EncuestaUtilidad['utilidadPlataforma']>();
  const [facil, setFacil] = useState<EncuestaUtilidad['facilidad']>();
  const [comentario, setComentario] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (actual?.id) encuestasDe([actual.id]).then((e) => setYaRespondida(e.length > 0)).catch(() => setYaRespondida(false));
  }, [actual?.id]);

  const recomendadas = useMemo(() => {
    if (!lista || !actual || !negocio) return [];
    const anterior = lista[lista.findIndex((d) => d.id === actual.id) - 1];
    if (!anterior) return [];
    return rutaAl100(anterior.respuestas, negocio, anterior.niveles).map((p) => p.herramienta);
  }, [lista, actual, negocio]);

  if (cargando || (actual && yaRespondida === null)) return <Cargando />;
  if (!actual) return <Navigate to="/cuestionario" replace />;
  // Solo en la etapa dos y una sola vez por seguimiento.
  if (actual.momento !== 'post' || yaRespondida) return <Navigate to={`/resultado/${actual.id}`} replace />;

  const usoOtra = cuales.includes(OTRA);
  const listo = uso !== null && utilPlat && facil && (!uso || (cuales.length > 0 && utilHerr && (!usoOtra || otra.trim())));
  const alternar = (hid: string) => setCuales((c) => (c.includes(hid) ? c.filter((x) => x !== hid) : [...c, hid]));

  async function enviar() {
    if (!listo || !actual) return;
    setEnviando(true); setError('');
    try {
      await guardarEncuesta({
        diagnosticoId: actual.id, usoHerramientas: !!uso, herramientas: uso ? cuales.filter((c) => c !== OTRA) : [],
        otra: uso && usoOtra ? otra : undefined, utilidadHerramientas: uso ? utilHerr : undefined,
        utilidadPlataforma: utilPlat!, facilidad: facil!, comentario,
      });
      nav(`/resultado/${actual.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'No se pudo enviar. Intenta otra vez.');
      setEnviando(false);
    }
  }

  const pregunta = 'm-0 mt-7 text-[20px] font-extrabold leading-[1.25]';
  const grupo = 'mt-3 flex flex-wrap gap-2.5';

  return (
    <Pagina fantasma="GRACIAS">
      <h1 className="titulo titulo-inicio mt-4 text-[clamp(34px,4.6vw,72px)] pc:mt-5">¡Gracias por volver a revisar tu negocio!</h1>
      <p className="subtitulo">Antes de ver tu resultado, cuéntanos qué tal te fue. Son 5 preguntas rápidas.</p>

      <div className="max-w-[720px]">
        <p className={pregunta}>{P.uso}</p>
        <div className={grupo} role="radiogroup" aria-label={P.uso}>
          <button type="button" role="radio" aria-checked={uso === true} className="chip" aria-pressed={uso === true} onClick={() => setUso(true)}>Sí</button>
          <button type="button" role="radio" aria-checked={uso === false} className="chip" aria-pressed={uso === false} onClick={() => setUso(false)}>No</button>
        </div>

        {uso && (
          <>
            <p className={pregunta}>{P.cuales} <span className="text-[16px] font-semibold text-tenue">Puedes marcar varias.</span></p>
            <div className="mt-3 flex flex-col gap-2.5">
              {recomendadas.map((h) => (
                <button key={h.id} type="button" aria-pressed={cuales.includes(h.id)} className="chip justify-start text-left" onClick={() => alternar(h.id)}>
                  {cuales.includes(h.id) ? '✓ ' : ''}{h.nombre.split(' (')[0]}
                </button>
              ))}
              <button type="button" aria-pressed={usoOtra} className="chip justify-start text-left" onClick={() => alternar(OTRA)}>{usoOtra ? '✓ ' : ''}Otra</button>
              {usoOtra && (
                <label className="etiqueta">
                  <span className="sr-only">¿Cuál otra herramienta usaste?</span>
                  <input className="campo" maxLength={200} value={otra} onChange={(e) => setOtra(e.target.value)} placeholder="¿Cuál otra herramienta usaste?" />
                </label>
              )}
            </div>

            <p className={pregunta}>{P.utilidadHerramientas}</p>
            <div className={grupo} role="radiogroup" aria-label={P.utilidadHerramientas}>
              {UTILIDAD_HERRAMIENTAS.map((o) => (
                <button key={o.id} type="button" role="radio" aria-checked={utilHerr === o.id} aria-pressed={utilHerr === o.id} className="chip" onClick={() => setUtilHerr(o.id)}>{o.texto}</button>
              ))}
            </div>
          </>
        )}

        <p className={pregunta}>{P.utilidadPlataforma}</p>
        <div className={grupo} role="radiogroup" aria-label={P.utilidadPlataforma}>
          {UTILIDAD_PLATAFORMA.map((o) => (
            <button key={o.id} type="button" role="radio" aria-checked={utilPlat === o.id} aria-pressed={utilPlat === o.id} className="chip" onClick={() => setUtilPlat(o.id)}>{o.texto}</button>
          ))}
        </div>

        <p className={pregunta}>{P.facilidad}</p>
        <div className={grupo} role="radiogroup" aria-label={P.facilidad}>
          {FACILIDAD.map((o) => (
            <button key={o.id} type="button" role="radio" aria-checked={facil === o.id} aria-pressed={facil === o.id} className="chip" onClick={() => setFacil(o.id)}>{o.texto}</button>
          ))}
        </div>

        <label className="etiqueta mt-7">
          <span className="text-[20px]">{P.comentario} <span className="text-[16px] font-semibold text-tenue">(opcional)</span></span>
          <textarea className="campo min-h-[110px] py-3" maxLength={1000} value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Escribe aquí tu comentario…" />
        </label>

        {error && <p className="m-0 mt-4 font-bold text-naranja-texto" role="alert">{error}</p>}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button type="button" className="btn btn-primario" disabled={!listo || enviando} onClick={enviar}>{enviando ? 'Enviando…' : 'Enviar y ver mi resultado'}</button>
          <Link to={`/resultado/${actual.id}`} className="font-bold text-texto underline underline-offset-4">Responder después</Link>
        </div>
        <p className="m-0 mt-4 text-[15px] text-tenue">Tus respuestas se usan solo para mejorar Escudo Digital.</p>
      </div>
    </Pagina>
  );
}
