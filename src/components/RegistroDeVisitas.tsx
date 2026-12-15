import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useSesion } from '../hooks/useSesion';
import { configurarRegistro, paginaDe, registrar } from '../services/registro';

/**
 * Anota una visita cada vez que se cambia de página. Espera a que cargue la sesión, para saber de qué
 * negocio es la visita y para no contar las del investigador. No dibuja nada.
 */
export function RegistroDeVisitas() {
  const { pathname } = useLocation();
  const { perfil, negocio, cargando } = useSesion();
  const ultima = useRef('');

  useEffect(() => {
    configurarRegistro({ negocioId: negocio?.id ?? null, investigador: perfil?.rol === 'investigador', conSesion: !!perfil });
  }, [perfil, negocio?.id]);

  useEffect(() => {
    if (cargando) return;
    const pagina = paginaDe(pathname);
    // Una sola visita por página aunque React vuelva a montar el componente.
    if (!pagina || ultima.current === pathname) return;
    ultima.current = pathname;
    registrar('visita', pagina);
  }, [pathname, cargando]);

  return null;
}
