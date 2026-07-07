# Design Review: Feyzant Habana — Landing

Reviewed against: dirección implícita "Dermatología clínica con alma cubana" (no existe `DESIGN_BRIEF.md` formal)
Philosophy: Clínico-editorial + terroir cubano (verde pino · oro · crema · vino)
Date: 2026-07-07

## Screenshots Captured

| Screenshot | Breakpoint | Description |
| --- | --- | --- |
| `screenshots/review-home-desktop-1280.png` | Desktop (1280×800) | Página completa |
| `screenshots/review-home-tablet-768.png` | Tablet (768×1024) | Página completa |
| `screenshots/review-home-mobile-375.png` | Mobile (375×812) | Página completa |

> Capturas en `.design/feyzant-landing/screenshots/` (Playwright + Chromium, full-page).

## Summary

La landing cumple con solidez la dirección clínico-editorial: la paleta verde/oro/crema/vino es coherente y distintiva, la jerarquía tipográfica funciona y el responsive reorganiza bien (no solo encoge). El hallazgo más serio es un **solapamiento del titular del hero con la foto en desktop**; el resto son mejoras de pulido y un menú móvil ausente.

## Must Fix

1. **Solapamiento hero (desktop ≥981px)**: el `<h1>` "con *alma cubana*" queda por debajo de la foto de portada. Causa: `.hero-photo` en `position:absolute; right:0` mientras el texto se ancla a la izquierda; a distintos anchos las cajas se cruzan. Ver `screenshots/review-home-desktop-1280.png`. _Fix aplicado: hero convertido a grid de 2 columnas (texto | foto), imposible solaparse._

## Should Fix

2. **Sin navegación en móvil**: bajo 860px los enlaces de sección (Tratamientos/Ingredientes/Productos/Ubicación) se ocultan con `display:none` y no hay menú hamburguesa; solo queda "Reservar". El usuario móvil no puede saltar a secciones. Ver `screenshots/review-home-mobile-375.png`. _Fix: añadir menú móvil o una fila de anclas._
3. **Foto del Body Scrub con fondo negro sobre la tarjeta vino**: se lee como un rectángulo oscuro pegado, no como producto integrado (`components/Terroir.js` → `.jar-photo`). Ver `screenshots/review-home-tablet-768.png`. _Fix: usar el producto real recortado en PNG transparente, o una toma con fondo neutro/vino._

## Could Improve

4. **Tipografía display no garantizada**: `--serif: Didot/Bodoni → Georgia`. En equipos sin Didot/Bodoni (Windows, Linux) cae a Georgia; se pierde el alto contraste "editorial". Considerar incrustar una fuente vía `@font-face` data-URI para consistencia.
5. **Hero 768–980px**: la foto se oculta y el lado derecho queda vacío. Podría mostrarse la foto antes o rellenar ese espacio.
6. **Color-grading de las fotos de producto**: los thumbnails mezclan tonos cálidos y fríos; una leve homogenización daría más cohesión de catálogo.
7. **Lazy-load**: imágenes bajo el pliegue cargan al hacer scroll (correcto para usuarios); solo afectó a las primeras capturas.

## Accessibility

- Semántica correcta: `header/nav/main/section/article/footer`, headings en orden (h1→h2→h3). ✓
- Imágenes con `alt`; SVG decorativos con `aria-hidden`. ✓
- `:focus-visible` definido en botones; `prefers-reduced-motion` respetado. ✓
- Revisar contraste del oro `#C6A461` en texto pequeño sobre verde y de la inicial vino sobre el blush del avatar (parece cumplir AA, verificar).

## What Works Well

- Paleta y atmósfera: el verde pino con oro comunica "clínico + premium" y el vino/guayaba aporta el sello cubano. Distintivo, no genérico.
- Sección de tratamientos: la rejilla oscura con íconos dorados replica fielmente el material original de la marca.
- Manifiesto en oro con la frase real de marca: fuerte y memorable.
- Reorganización responsive real (grids que cambian de columnas, no solo escalado).
