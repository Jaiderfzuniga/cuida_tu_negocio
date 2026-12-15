import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import type { Insignia } from '../lib/insignias';
import { Icono, colorDe, textoOn } from './Insignia';

/**
 * Celebración de pantalla completa al desbloquear una insignia (pedido del usuario, referencia
 * visual propia): tapa la pantalla primero, con el mismo pop + destello de la insignia en su
 * propio color (más lentos aquí que en el medallón chico, para que se alcancen a ver), y se
 * cierra sola a los ~4 s (o al tocar) dejando ver la pantalla de abajo con la insignia ya
 * marcada «Logrado». `onCerrar` es donde quien la use marca la insignia como vista
 * (insigniasVistas.ts) y, si hay más en cola, muestra la siguiente.
 */
export function InsigniaLogro({ insignia, onCerrar }: { insignia: Insignia; onCerrar: () => void }) {
  const [saliendo, setSaliendo] = useState(false);
  const color = colorDe(insignia.id, insignia.funcion);
  const conColor = { '--c': color } as CSSProperties;

  useEffect(() => {
    const irse = setTimeout(() => setSaliendo(true), 3800);
    return () => clearTimeout(irse);
  }, []);

  useEffect(() => {
    if (!saliendo) return;
    const cerrar = setTimeout(onCerrar, 450);
    return () => clearTimeout(cerrar);
  }, [saliendo, onCerrar]);

  return (
    <div
      role="status"
      onClick={() => setSaliendo(true)}
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center gap-5 bg-[var(--fondo)] px-6 text-center ${saliendo ? 'logro-pantalla-sale' : 'logro-pantalla-entra'}`}
      style={{ opacity: 'var(--fondo-opacidad, 0.96)' }}
    >
      <div
        className="insignia-brillo insignia-logro relative flex h-32 w-32 items-center justify-center rounded-full"
        style={{ ...conColor, background: color, color: insignia.funcion ? '#fff' : textoOn(insignia.id, insignia.funcion), animationDuration: '1s' }}
      >
        <span className="insignia-destello" aria-hidden="true" style={{ ...conColor, animationDuration: '1.5s', animationIterationCount: 1 }} />
        <span style={{ transform: 'scale(1.6)' }}><Icono id={insignia.id} /></span>
      </div>
      <div className="font-display text-[13px] font-extrabold uppercase tracking-[0.14em] text-suave">Insignia desbloqueada</div>
      <div className="w-full max-w-[420px] text-center font-display text-[26px] font-black uppercase leading-tight">{insignia.titulo}</div>
      <div className="text-[13px] text-suave">Toca para continuar</div>
    </div>
  );
}
