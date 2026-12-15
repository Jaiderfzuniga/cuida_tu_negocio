import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { paginaDe, registrar } from '../services/registro';
import { guiaPropiaDe } from '../data/guias';
import type { Herramienta } from '../types';
import { COLOR } from '../lib/colores';
import { Logo } from './Logo';
import { Sitio } from './Sitio';

const DISP = { celular: 'Solo celular', pc: 'Solo PC', ambos: 'PC y celular' };

/** Herramienta como fila: logo, nombre y sitio oficial; al tocarla muestra para qué sirve y el enlace. */
export function TarjetaHerramienta({ h, cabeza, extra, nota, abierta = false, conGuia = true }: {
  h: Herramienta; cabeza?: ReactNode; extra?: ReactNode; nota?: ReactNode; abierta?: boolean; destacada?: boolean;
  /** Muestra el botón a la guía paso a paso de la plataforma (la ruta ya la enlaza aparte). */
  conGuia?: boolean;
}) {
  const [ver, setVer] = useState(abierta);
  const { pathname } = useLocation();
  // Cada clic en un enlace oficial se anota para el panel del investigador (Uso de la web).
  const anotarClic = () => registrar('clic_herramienta', paginaDe(pathname) ?? 'herramientas', h.id);
  const c = COLOR[h.funcion];
  const nombre = h.nombre.split(' (')[0];
  const guia = conGuia ? guiaPropiaDe(h.id) : undefined;
  return (
    <article>
      <div className="flex items-center gap-3 pc:gap-4">
        <button onClick={() => setVer(!ver)} aria-expanded={ver} className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 border-0 bg-transparent p-0 text-left text-texto pc:gap-4">
          {cabeza}
          <Logo h={h} />
          <div className="min-w-0 flex-1">
            <div className="text-[19px] font-extrabold leading-[1.15] pc:text-[20px]">{nombre.replace(' – ', ': ')}</div>
            {nota ?? (
              <div className="mt-1 text-[14px] font-extrabold" style={{ color: c.texto }}>{h.funcion} · {h.costo.split(' (')[0]}</div>
            )}
            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[14px] font-medium text-suave">
              <span>{DISP[h.dispositivo]}</span>
              <Sitio h={h} />
            </div>
          </div>
        </button>
        {extra}
      </div>
      {ver && (
        <div className="aparecer mt-3 flex flex-col items-start gap-3 pc:ml-[68px]">
          <p className="m-0 text-[16px] leading-relaxed text-suave">{h.uso}</p>
          <div className="flex flex-wrap gap-2 text-[13px] font-extrabold">
            <span className="rounded-full px-3 py-1" style={{ border: `2px solid ${c.fuerte}`, color: c.texto }}>{h.funcion}</span>
            <span className="rounded-full border-2 border-borde px-3 py-1">{h.costo}</span>
            {!h.espanol && <span className="rounded-full border-2 border-borde px-3 py-1">En inglés</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={h.url} target="_blank" rel="noopener noreferrer" onClick={anotarClic} className="btn btn-primario btn-chico">{h.textoUrl ?? `Abrir ${nombre}`} ↗</a>
            {h.enlaces?.map((e) => (
              <a key={e.url} href={e.url} target="_blank" rel="noopener noreferrer" onClick={anotarClic} className="btn btn-secundario btn-chico">{e.texto} ↗</a>
            ))}
            {guia && <Link to={`/guias#${guia.id}`} className="btn btn-secundario btn-chico">Ver guía paso a paso</Link>}
          </div>
        </div>
      )}
    </article>
  );
}
