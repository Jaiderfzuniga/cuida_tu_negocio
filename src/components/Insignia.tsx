import type { CSSProperties } from 'react';
import { useId, useState } from 'react';
import type { Insignia as TInsignia, InsigniaId } from '../lib/insignias';
import { COLOR } from '../lib/colores';

export const Icono = ({ id }: { id: InsigniaId }) => {
  const p = { width: 28, height: 28, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (id) {
    case 'Identificar': return <svg {...p}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>;
    case 'Proteger': return <svg {...p}><path d="M12 3 5 6v6c0 4.5 3 7.7 7 9 4-1.3 7-4.5 7-9V6z" /></svg>;
    case 'Recuperar': return <svg {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M3 21v-5h5" /></svg>;
    case 'general': return <svg {...p}><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>;
    case 'mejora': return <svg {...p}><path d="M3 17 9 11l4 4 8-8" /><path d="M15 7h6v6" /></svg>;
  }
};

/** Tonos del medallón 3D: base/lado/luz, misma técnica que Anillo3D.tsx (Identificar/Proteger/
 *  Recuperar reutilizan los tonos de los anillos grandes, para que combinen). */
const TONOS_3D: Record<InsigniaId, { base: string; lado: string; luz: string }> = {
  Identificar: { base: '#14B866', lado: '#07663A', luz: '#7DFFB2' },
  Proteger: { base: '#2F7BFF', lado: '#123F9E', luz: '#9CCAFF' },
  Recuperar: { base: '#FF5A1F', lado: '#96300A', luz: '#FFB79A' },
  general: { base: '#4A4A57', lado: '#1C1C22', luz: '#C7C5D6' },
  mejora: { base: '#FF7A4D', lado: '#A33D16', luz: '#FFD2B8' },
};
const TONO_APAGADO = { base: '#6B6B76', lado: '#35353D', luz: '#B8B6C2' };

/**
 * Medallón 3D (coin): cara con degradado de luz y un canto oscuro debajo que le da volumen —la
 * misma extrusión que los anillos grandes (Anillo3D.tsx)—, con sombra propia para que se vea
 * «levantado» de la tarjeta. Si está pendiente usa un tono metálico apagado (pedido del usuario).
 */
function Medalla3D({ id, desbloqueada }: { id: InsigniaId; desbloqueada: boolean }) {
  const t = desbloqueada ? TONOS_3D[id] : TONO_APAGADO;
  const gId = useId().replace(/:/g, '');
  const S = 84;
  const R = S / 2 - 6;
  const CX = S / 2;
  const CY = S / 2 - 3;
  const CANTO = 7;
  return (
    <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ filter: 'drop-shadow(0 8px 7px rgb(0 0 0 / 0.32))' }} aria-hidden="true">
      <defs>
        <radialGradient id={gId} cx="34%" cy="28%" r="80%">
          <stop offset="0" stopColor={t.luz} />
          <stop offset=".55" stopColor={t.base} />
          <stop offset="1" stopColor={t.lado} />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY + CANTO} r={R} fill={t.lado} />
      <circle cx={CX} cy={CY} r={R} fill={`url(#${gId})`} />
      <g transform={`translate(${CX - 14} ${CY - 14})`} style={{ color: desbloqueada ? '#fff' : 'var(--tenue)' }}>
        <Icono id={id} />
      </g>
    </svg>
  );
}

/** Color de cada insignia: el de su función (lib/colores.ts), la tinta para «general», y el acento (naranja) para «mejora». */
export function colorDe(id: InsigniaId, funcion?: TInsignia['funcion']) {
  if (funcion) return COLOR[funcion].fuerte;
  if (id === 'general') return 'var(--tinta)';
  return 'var(--acento)'; // «mejora»
}
export function textoOn(id: InsigniaId, funcion?: TInsignia['funcion']) {
  if (funcion) return COLOR[funcion].texto;
  return id === 'general' ? 'var(--tinta-texto)' : '#fff';
}
/**
 * Color de texto para la píldora «Logrado»: a diferencia de textoOn (pensado para texto directo
 * sobre la tarjeta), aquí el fondo es el color fuerte de la función, así que el texto siempre va
 * en blanco para que se distinga (antes usaba textoOn y en Proteger/Identificar/Recuperar
 * quedaba casi del mismo tono que el fondo — pedido del usuario).
 */
function textoPildora(id: InsigniaId, funcion?: TInsignia['funcion']) {
  return funcion ? '#fff' : textoOn(id, funcion);
}

/**
 * Una insignia: medallón 3D (Medalla3D, arriba) con tono metálico apagado si está pendiente, su
 * nombre y un estado (Logrado/Pendiente) — el mismo lenguaje 3D de los anillos grandes
 * (Anillo3D.tsx), a pedido del usuario. La primera vez que se ve una recién lograda, hace un pop
 * con destello en su propio color (insigniasVistas.ts). Es un botón: al tocarla se abre una
 * ficha con qué significa y cómo se desbloquea (pedido del usuario — generaba dudas no saber
 * por qué una insignia estaba lograda o pendiente).
 */
function Medalla({ insignia, nueva, onAbrir }: { insignia: TInsignia; nueva?: boolean; onAbrir: () => void }) {
  const color = colorDe(insignia.id, insignia.funcion);
  const conColor = { '--c': insignia.desbloqueada ? TONOS_3D[insignia.id].base : color } as CSSProperties;
  return (
    <button
      type="button"
      onClick={onAbrir}
      className="flex w-[104px] cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 text-center"
      aria-label={`${insignia.titulo}: ${insignia.desbloqueada ? 'Logrado' : 'Pendiente'}. Toca para ver cómo se desbloquea.`}
    >
      <div
        className={`relative flex h-[84px] w-[84px] items-center justify-center rounded-full ${insignia.desbloqueada ? 'medalla-brillo' : ''} ${nueva ? 'insignia-logro' : ''}`}
        style={conColor}
      >
        {nueva && <span className="insignia-destello" aria-hidden="true" style={conColor} />}
        <Medalla3D id={insignia.id} desbloqueada={insignia.desbloqueada} />
      </div>
      <div className="font-display text-[12px] font-extrabold uppercase leading-tight tracking-wide">{insignia.titulo}</div>
      {insignia.desbloqueada ? (
        <span className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide" style={{ background: color, color: textoPildora(insignia.id, insignia.funcion) }}>
          Logrado
        </span>
      ) : (
        <span className="text-[10px] font-extrabold uppercase tracking-wide text-tenue">Pendiente</span>
      )}
    </button>
  );
}

/** Ficha emergente con el detalle de una insignia: qué significa, cómo se desbloquea y el estado actual. */
function FichaInsignia({ insignia, onCerrar }: { insignia: TInsignia; onCerrar: () => void }) {
  const color = colorDe(insignia.id, insignia.funcion);
  return (
    <div role="dialog" aria-modal="true" onClick={onCerrar} className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--fondo)]/85 p-5">
      <div onClick={(e) => e.stopPropagation()} className="tarjeta ficha-insignia-tarjeta max-w-[360px] px-6 py-6 text-center">
        <div
          className={`mx-auto flex h-[84px] w-[84px] items-center justify-center rounded-full ${insignia.desbloqueada ? 'medalla-brillo' : ''}`}
          style={{ '--c': insignia.desbloqueada ? TONOS_3D[insignia.id].base : color } as CSSProperties}
        >
          <Medalla3D id={insignia.id} desbloqueada={insignia.desbloqueada} />
        </div>
        <h3 className="m-0 mt-3 font-display text-[17px] font-extrabold uppercase leading-tight">{insignia.titulo}</h3>
        {insignia.desbloqueada ? (
          <span className="mt-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide" style={{ background: color, color: textoPildora(insignia.id, insignia.funcion) }}>
            Logrado
          </span>
        ) : (
          <span className="mt-2 inline-block text-[10px] font-extrabold uppercase tracking-wide text-tenue">Pendiente</span>
        )}
        <p className="m-0 mt-4 text-[14px] leading-[1.45]">{insignia.descripcion}</p>
        <div className="mt-4 rounded-[10px] border-2 border-[var(--linea)] px-4 py-3 text-left">
          <p className="m-0 font-display text-[11px] font-extrabold uppercase tracking-wide text-suave">Cómo se desbloquea</p>
          <p className="m-0 mt-1 text-[14px] leading-[1.4]">{insignia.criterio}</p>
        </div>
        <p className="m-0 mt-3 text-[13px] font-semibold" style={{ color: insignia.desbloqueada ? colorDe(insignia.id, insignia.funcion) : 'var(--tenue)' }}>{insignia.detalle}</p>
        <button type="button" className="btn btn-secundario mt-5" onClick={onCerrar}>Cerrar</button>
      </div>
    </div>
  );
}

/**
 * Panel de insignias (sugerencia del jurado, OE3): una fila de medallones, cada uno con su
 * color de función y un estado claro (Logrado/Pendiente), sin párrafos de texto. `nuevas`
 * marca cuáles animar —se maneja con insigniasVistas.ts desde donde se use este panel—. Cada
 * medallón es tocable y abre una ficha con el criterio de desbloqueo.
 */
export function InsigniasPanel({ insignias, nuevas }: { insignias: TInsignia[]; nuevas?: Set<InsigniaId> }) {
  const [abierta, setAbierta] = useState<InsigniaId | null>(null);
  if (!insignias.length) return null;
  const actual = insignias.find((ins) => ins.id === abierta) ?? null;
  return (
    <>
      <div className="flex flex-wrap justify-center gap-5 sm:justify-start">
        {insignias.map((ins) => (
          <Medalla key={ins.id} insignia={ins} nueva={nuevas?.has(ins.id)} onAbrir={() => setAbierta(ins.id)} />
        ))}
      </div>
      {actual && <FichaInsignia insignia={actual} onCerrar={() => setAbierta(null)} />}
    </>
  );
}
