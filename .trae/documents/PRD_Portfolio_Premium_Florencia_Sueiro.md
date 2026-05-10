## 1. Product Overview
Portfolio premium de Florencia Sueiro con estética editorial/tech, storytelling y motion/scroll avanzado.
Enfocado en mostrar experiencia y proyectos con alto rendimiento y accesibilidad.

## 2. Core Features

### 2.2 Feature Module
El portfolio se compone de estas páginas esenciales:
1. **Inicio (One-page)**: navegación a secciones, hero, sobre mí, experiencia, proyectos, skills, educación, contacto, footer.
2. **Detalle de proyecto**: caso de estudio con contenido ampliado, galería y links.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|---|---|---|
| Inicio (One-page) | Header + navegación | Navegar a secciones con “scroll to”; mostrar estado activo; incluir “Skip to content”. |
| Inicio (One-page) | Hero | Presentar nombre/rol, propuesta de valor, CTA a proyectos/contacto. |
| Inicio (One-page) | Sobre mí | Contar bio breve + enfoque; mostrar foto/visual editorial (optimizada). |
| Inicio (One-page) | Experiencia | Mostrar timeline por roles; resaltar logros; permitir expand/collapse por item. |
| Inicio (One-page) | Proyectos (grid) | Listar proyectos como cards; abrir detalle; mostrar stack/impacto en resumen. |
| Inicio (One-page) | Skills | Mostrar skills por categorías; indicar nivel de forma accesible (texto + visual). |
| Inicio (One-page) | Educación | Mostrar estudios/certificaciones con fechas e institución. |
| Inicio (One-page) | Contacto | Ofrecer mail directo (mailto), copiar email, links (LinkedIn/GitHub) y CTA final. |
| Inicio (One-page) | Motion/Scroll | Animar entradas/salidas por sección; micro-interacciones; mantener FPS alto. |
| Inicio (One-page) | Accesibilidad | Respetar `prefers-reduced-motion`; foco visible; navegación teclado; semántica/ARIA mínima. |
| Inicio (One-page) | Performance | Lazy-load de imágenes; code-splitting; reducir JS; evitar jank en scroll. |
| Detalle de proyecto | Contenido de caso | Mostrar overview, rol, objetivos, solución, métricas, stack, aprendizajes. |
| Detalle de proyecto | Galería | Navegar capturas con teclado; usar imágenes responsivas; abrir en lightbox accesible. |
| Detalle de proyecto | Links | Enlazar a demo/repositorio; volver a Inicio manteniendo contexto. |

## 3. Core Process
- Flujo principal: Entrás a Inicio → explorás secciones con scroll/atajos → revisás Proyectos → abrís un Detalle → volvés y contactás por email o redes.
- Accesibilidad: Si tenés “reducir movimiento”, el sitio reemplaza animaciones por transiciones mínimas y conserva legibilidad y navegación por teclado.

```mermaid
graph TD
  A["Inicio (One-page)"] --> B["Secciones (Hero/Sobre mí/Experiencia/Proyectos/Skills/Educación/Contacto)"]
  B --> C["Detalle de proyecto"]
  C --> A
  B --> D["mailto / Links externos"]
```