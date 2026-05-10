# Diseño de páginas — Portfolio premium Florencia Sueiro (desktop-first)

## Global Styles (tokens)

* Fondo: #0B0D12 (dark) / opcional modo claro #F7F5F0

* Texto: #EAE7DF; Muted: #A7A298; Acento: #7CF6D3 (tech)

* Tipografía: Display serif (editorial) para H1–H2 + Sans moderna para UI/body

* Escala: H1 56–72, H2 36–44, H3 22–26, Body 16–18, Small 13–14

* Grid: contenedor 1200–1280px, 12 columnas, gutter 24px; secciones con padding 96–140px

* Botones/links: subrayado animado; hover con cambio de acento; foco visible (outline 2px acento)

* Motion: 200–350ms micro; 600–900ms transiciones sección; respetar `prefers-reduced-motion`

## Página: Inicio (One-page)

### Meta

* Title: “Florencia Sueiro — Portfolio”

* Description: “Portfolio editorial/tech con proyectos, experiencia y contacto.”

* OG: título + imagen hero optimizada

### Layout

* Estructura apilada (stacked sections) + navegación fija; CSS Grid para composición editorial.

* Responsive: desktop-first; a <1024px simplificar grillas a 1–2 columnas y reducir motion.

### Estructura y componentes

1. Header fijo

   * Logo/nombre, links a secciones, CTA “Contacto”.

   * “Skip to content” visible on focus.
2. Hero

   * H1 con statement + subtítulo; 1 CTA primario (Ver proyectos) + 1 secundario (Contactar).

   * Visual editorial (imagen/arte) con carga diferida.
3. Sobre mí

   * Texto breve + highlights en lista; bloque lateral con foto o “bio card”.
4. Experiencia

   * Timeline vertical; cada item: rol/empresa/fecha + logros.

   * Interacción: expand/collapse accesible (button, aria-expanded).
5. Proyectos

   * Grid de cards; cada card: título, resumen impacto, tags stack, thumb.

   * Interacción: hover sutil; click navega a /proyectos/:slug; soporte teclado.
6. Skills

   * Chips por categoría; si hay niveles, expresarlos con texto (p.ej. “Avanzado”).
7. Educación

   * Lista/timeline compacta con institución, programa, fecha.
8. Contacto

   * Email con botón “Copiar”; botón “Abrir correo” (mailto); links a redes.
9. Footer

   * Créditos mínimos + enlaces repetidos.

### Motion/Scroll (rendimiento + accesibilidad)

* Triggers por sección con IntersectionObserver; animar opacidad/translate leves.

* Evitar animar propiedades costosas (layout); preferir transform/opacity.

* `prefers-reduced-motion`: desactivar parallax/scroll effects; dejar fade mínimo o sin animación.

## Página: Detalle de proyecto (/proyectos/:slug)

### Meta

* Title: “Proyecto — {Nombre} | Florencia Sueiro”

* OG: imagen principal del proyecto

### Layout

* Hero del caso + contenido en 2 columnas (desktop): narrativa izquierda, datos derecha.

### Secciones

1. Header (igual que Inicio) + breadcrumb “Proyectos / {Nombre}”.
2. Hero del proyecto

   * Título, rol, año, links (Demo/Repo), métricas destacadas.
3. Caso de estudio

   * Bloques: Contexto → Objetivo → Solución → Resultados → Aprendizajes.
4. Galería

   * Carrusel/stack con controles; navegación teclado; captions.
5. CTA final

   * “Ver más proyectos” + “Contactar”.

### Estados y a11y

* Focus management al abrir lightbox; cerrar con Esc.

* Contraste AA; headings jerárquicos; landmarks (header/main/footer).

* Skeletons ligeros si hay carga diferida de imágenes.

