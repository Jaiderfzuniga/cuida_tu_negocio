import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/** Piezas comunes del panel del investigador (pestañas, cifras, secciones y barras). */
export type PestanaPanel = 'negocios' | 'uso' | 'encuesta';
const PESTANAS: { id: PestanaPanel; texto: string; a: string }[] = [
  { id: 'negocios', texto: 'Negocios', a: '/panel' },
  { id: 'uso', texto: 'Uso de la web', a: '/panel?ver=uso' },
  { id: 'encuesta', texto: 'Encuesta de utilidad', a: '/panel?ver=encuesta' },
];

export function Pestanas({ activa }: { activa: PestanaPanel }) {
  return (
    <nav className="mt-5 flex flex-wrap gap-2.5" aria-label="Secciones del panel">
      {PESTANAS.map((p) => (
        <Link key={p.id} to={p.a} className="chip no-underline" aria-current={activa === p.id ? 'page' : undefined} aria-pressed={activa === p.id}>{p.texto}</Link>
      ))}
    </nav>
  );
}

export function Kpi({ t, v, nota, color }: { t: string; v: ReactNode; nota?: string; color?: string }) {
  return (
    <div className="tarjeta p-4">
      <div className="text-xs font-semibold text-tenue">{t}</div>
      <div className="text-[28px] font-black leading-tight" style={{ color }}>{v}</div>
      {nota && <div className="text-xs text-tenue">{nota}</div>}
    </div>
  );
}

export function Seccion({ titulo, nota, accion, children, className = '' }: { titulo: string; nota?: string; accion?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`tarjeta p-5 ${className}`} aria-label={titulo}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="m-0 font-display text-[17px] font-extrabold uppercase tracking-wide">{titulo}</h2>
          {nota && <p className="m-0 mt-1 text-sm text-tenue">{nota}</p>}
        </div>
        {accion}
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Una fila «texto · barra · x de N». */
export function Barra({ texto, valor, total, color = 'var(--acento)' }: { texto: ReactNode; valor: number; total: number; color?: string }) {
  const pct = total ? Math.round((valor / total) * 100) : 0;
  return (
    <div className="grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] items-center gap-3 text-sm">
      <span className="min-w-0">{texto}</span>
      <div className="h-3 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--texto)_12%,transparent)]">
        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: color }} />
      </div>
      <b className={`min-w-[64px] text-right ${valor ? '' : 'text-tenue'}`}>{valor} de {total}</b>
    </div>
  );
}

export const th = 'border-b border-borde px-3 py-3 text-left text-xs font-bold uppercase tracking-wide text-tenue';
export const td = 'border-b border-borde px-3 py-3 align-top';
export const Vacio = ({ children }: { children: ReactNode }) => <p className="m-0 py-4 text-center text-sm text-tenue">{children}</p>;
