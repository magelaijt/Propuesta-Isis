'use client';

import { useState } from 'react';

/**
 * Muestra una imagen desde /public. Si el archivo todavía no existe (o falla al
 * cargar), renderiza `fallback` en su lugar, así el diseño nunca se ve roto
 * mientras aún no has copiado las fotos reales.
 */
export default function SmartImage({ src, alt, className = '', fallback = null, ...props }) {
  const [failed, setFailed] = useState(false);
  if (failed) return fallback;
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
