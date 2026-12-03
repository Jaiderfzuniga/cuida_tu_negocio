import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type { Negocio, Perfil } from '../types';
import { cargarSesion } from '../services/store';
import { supabase } from '../services/supabase';

interface Ctx { perfil: Perfil | null; negocio: Negocio | null; cargando: boolean; refrescar: () => Promise<void>; setNegocio: (n: Negocio) => void }
const SesionCtx = createContext<Ctx>(null as unknown as Ctx);

export function SesionProvider({ children }: { children: ReactNode }) {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [negocio, setNegocio] = useState<Negocio | null>(null);
  const [cargando, setCargando] = useState(true);

  // Si ya hay una recarga en curso, se reutiliza: al ingresar, la página y el aviso de Supabase
  // pedían la sesión a la vez y se repetían las mismas consultas.
  const enCurso = useRef<Promise<void> | null>(null);
  const refrescar = useCallback(() => {
    if (enCurso.current) return enCurso.current;
    const p = (async () => {
      try {
        const s = await cargarSesion();
        setPerfil(s.perfil);
        setNegocio(s.negocio);
      } finally {
        setCargando(false); // nunca dejar la pantalla en «Cargando…» si algo falla
        enCurso.current = null;
      }
    })();
    enCurso.current = p;
    return p;
  }, []);

  useEffect(() => {
    refrescar();
    // Supabase se bloquea si dentro de este aviso se hacen otras consultas a la base de datos;
    // por eso la recarga de la sesión se hace un instante después (setTimeout).
    const sub = supabase?.auth.onAuthStateChange((evento) => {
      if (evento === 'INITIAL_SESSION') return; // la primera carga ya la hace refrescar()
      setTimeout(() => { refrescar(); }, 0);
    });
    return () => sub?.data.subscription.unsubscribe();
  }, [refrescar]);

  return <SesionCtx.Provider value={{ perfil, negocio, cargando, refrescar, setNegocio }}>{children}</SesionCtx.Provider>;
}

const VACIO: Ctx = { perfil: null, negocio: null, cargando: true, refrescar: async () => {}, setNegocio: () => {} };
/** Nunca devuelve null: si el contexto se pierde (por ejemplo al recargar en desarrollo), muestra «Cargando…». */
export const useSesion = () => useContext(SesionCtx) ?? VACIO;
