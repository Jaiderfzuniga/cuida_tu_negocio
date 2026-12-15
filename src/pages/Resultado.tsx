import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Pagina, Cargando } from '../components/Pagina';
import { Anillo3D } from '../components/Anillo3D';
import { Robot } from '../components/Robot';
import { useSesion } from '../hooks/useSesion';
import { useDiagnosticos } from '../hooks/useDiagnostico';
import { useContador } from '../hooks/useContador';
import { COLOR } from '../lib/colores';
import { funcionMasDebil } from '../lib/puntaje';
import { refuerzo, rutaAl100 } from '../lib/motor';
import { calcularInsignias, type InsigniaId } from '../lib/insignias';
import { yaVista, marcarVista } from '../lib/insigniasVistas';
import { InsigniasPanel } from '../components/Insignia';
import { InsigniaLogro } from '../components/InsigniaLogro';
import { Reporte } from '../components/Reporte';
import { FUNCIONES } from '../types';
import { encuestasDe } from '../services/store';

const EXPLICA = {
  Identificar: 'no sabes bien qué equipos y cuentas tienes ni cuáles están en riesgo.',
  Proteger: 'tus cuentas y equipos tienen pocas barreras contra robos y fraudes.',
  Recuperar: 'si pierdes el celular o el computador, perderías pedidos, contactos y comprobantes.',
};

export default function Resultado() {
  const { id } = useParams();
  const { negocio } = useSesion();
  const { lista, actual, cargando } = useDiagnosticos(id);
  const general = useContador(actual?.niveles.general ?? 0, 1600, 450);
  // Insignias (RF sugerido por el jurado, OE3): reflejan el estado del negocio con el
  // último diagnóstico, así que solo se muestran al ver ese resultado (esUltimo más abajo).
  const insignias = useMemo(() => calcularInsignias(lista ?? []), [lista]);
  // Insignias recién logradas que aún no se han mostrado (InsigniaLogro.tsx): se recalcula cada
  // vez que cambian los datos reales (insignias/negocio), en vez de armarse una sola vez en un
  // momento fijo — antes, si `lista` todavía no había cargado en ese instante, la cola quedaba
  // vacía para siempre y la celebración nunca aparecía (bug reportado por el usuario). `mostradas`
  // evita que una insignia reaparezca en esta misma visita mientras `marcarVista` surte efecto.
  // Alcance = negocio + último diagnóstico: cada intento nuevo celebra de nuevo sus insignias.
  const ultimoId = lista?.length ? lista[lista.length - 1].id : null;
  const alcance = negocio?.id && ultimoId ? `${negocio.id}:${ultimoId}` : null;
  const [mostradas, setMostradas] = useState<Set<InsigniaId>>(new Set());
  const cola = useMemo(
    () => (alcance ? insignias.filter((ins) => ins.desbloqueada && !mostradas.has(ins.id) && !yaVista(alcance, ins.id)) : []),
    [insignias, alcance, mostradas],
  );
  const nuevas = useMemo(() => new Set<InsigniaId>(cola.map((i) => i.id)), [cola]);
  const cerrarLogro = () => {
    const primero = cola[0];
    if (!primero) return;
    if (alcance) marcarVista(alcance, primero.id);
    setMostradas((m) => new Set(m).add(primero.id));
  };
  // Etapa dos: si el dueño dejó la encuesta de utilidad «para después», se le recuerda aquí.
  const [encuestaPendiente, setEncuestaPendiente] = useState(false);
  useEffect(() => {
    if (actual?.momento !== 'post') { setEncuestaPendiente(false); return; }
    encuestasDe([actual.id]).then((e) => setEncuestaPendiente(e.length === 0)).catch(() => setEncuestaPendiente(false));
  }, [actual?.id, actual?.momento]);
  if (cargando) return <Cargando />;
  if (!actual) return <Navigate to="/cuestionario" replace />;
  const n = actual.niveles;
  const debil = funcionMasDebil(n);
  // Intento anterior: si el nuevo diagnóstico queda igual o más bajo, se ofrece repetirlo.
  // Todos los intentos quedan guardados en la base de datos (el investigador los ve en el panel).
  const pos = lista!.findIndex((d) => d.id === actual.id);
  const anterior = pos > 0 ? lista![pos - 1] : null;
  const esUltimo = pos === lista!.length - 1;
  const repetir = esUltimo && anterior && n.general <= anterior.niveles.general;
  // Justo después del primer diagnóstico: empuja hacia la ruta al 100 % (pedido del asesor/jurado).
  const motivar = esUltimo && actual.momento === 'pre' && n.general < 100;
  const pasos = negocio ? rutaAl100(actual.respuestas, negocio, n) : [];
  const extra = negocio ? refuerzo(negocio, pasos.flatMap((p) => [p.herramienta.id, ...p.alternativas.map((a) => a.id)]), pasos.length ? 1 : 2) : [];
  const fecha = new Date(actual.fecha).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <>
    {cola[0] && <InsigniaLogro key={cola[0].id} insignia={cola[0]} onCerrar={cerrarLogro} />}
    <Pagina fantasma="RESULTADO" panel={
      <div className="flex flex-col gap-6 pc:mt-[3vh] pc:gap-[3.4vh]">
        <Robot alto={120} className="self-end" autoMostrar={motivar} consejos={motivar
          ? ["¡Bien hecho con tu primer diagnóstico! Ahora mira cómo llegar al 100 % con el botón de abajo.", "Tu ruta al 100 % empieza por tu punto más débil.", "Aunque saques 100 %, revisa la ruta: hay herramientas para mantener tu protección."]
          : ["Tu ruta al 100 % empieza por tu punto más débil.", "Aunque saques 100 %, revisa la ruta: hay herramientas para mantener tu protección."]} />
        {FUNCIONES.map((f, k) => <Anillo3D key={f} funcion={f} valor={n[f]} retraso={k * 150} />)}
      </div>
    }>
      <div className="mt-5 text-[clamp(18px,1.55vw,24px)] font-extrabold pc:mt-9">
        {negocio?.nombre} · {actual.momento === 'pre' ? 'Diagnóstico inicial' : 'Nuevo diagnóstico'} · {fecha}
      </div>
      <div className="mt-2 font-display text-[clamp(110px,14vw,210px)] font-black leading-[0.92] tracking-[-0.05em]" aria-label={`${n.general} por ciento`}>{general} %</div>
      <h1 className="subtitulo mt-3 text-[clamp(26px,2.3vw,34px)]">Nivel general de protección</h1>
      {n.general < 100 && (
        <p className="m-0 mt-3 max-w-[640px] text-[clamp(18px,1.45vw,21px)] leading-[1.38]">
          Tu punto más débil es <strong style={{ color: COLOR[debil].texto }}>{debil}</strong>: {EXPLICA[debil]}
        </p>
      )}
      {encuestaPendiente && (
        <div className="tarjeta mt-5 max-w-[640px] px-5 py-4">
          <p className="m-0 text-[clamp(17px,1.35vw,20px)] font-bold leading-[1.35]">Te falta contarnos qué tal te fue con la plataforma.</p>
          <p className="m-0 mt-1 text-[16px] leading-[1.38]">Son 5 preguntas rápidas y nos ayudan mucho.</p>
          <Link to={`/encuesta/${actual.id}`} className="btn btn-primario mt-3">Responder la encuesta</Link>
        </div>
      )}
      {repetir && (
        <div className="aviso-repetir mt-5 max-w-[640px]">
          <p className="m-0 text-[clamp(17px,1.35vw,20px)] font-bold leading-[1.35]">
            Tu nivel {n.general === anterior!.niveles.general ? 'quedó igual que' : 'bajó frente a'} tu diagnóstico anterior ({anterior!.niveles.general} %).
          </p>
          <p className="m-0 mt-1 text-[16px] leading-[1.38]">Este intento queda guardado. Si quieres, aplica las herramientas de tu ruta y vuelve a intentarlo.</p>
          <Link to="/cuestionario" className="btn btn-primario mt-3">Volver a intentar</Link>
        </div>
      )}
      {esUltimo && (
        <div className="tarjeta mt-6 max-w-[640px] px-5 py-4">
          <h2 className="m-0 text-[17px] font-extrabold">Insignias</h2>
          <div className="mt-3"><InsigniasPanel insignias={insignias} nuevas={nuevas} /></div>
          <p className="m-0 mt-3 text-[13px] text-suave"><Link to="/historial" className="underline">Ver todas en Mi avance</Link>.</p>
        </div>
      )}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link to={`/ruta/${actual.id}`} className={`btn btn-primario ${cola.length ? '' : 'cta-llamada'}`}>{n.general < 100 ? 'Ver cómo llegar al 100 %' : 'Ver mis herramientas'}</Link>
        <Link to="/historial" className="btn btn-secundario">Ver mi avance</Link>
        <button className="btn btn-secundario" onClick={() => window.print()}>Descargar o imprimir</button>
      </div>
      {negocio && <Reporte d={actual} negocio={negocio} pasos={pasos} extra={extra} />}
    </Pagina>
    </>
  );
}
