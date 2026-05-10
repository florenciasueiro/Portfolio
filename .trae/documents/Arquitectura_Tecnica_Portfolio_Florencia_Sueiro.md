## 1.Architecture design
```mermaid
graph TD
  A["User Browser"] --> B["React Frontend Application"]
  B --> C["Static Assets (Images/Fonts/Video)"]

  subgraph "Frontend Layer"
    B
  end

  subgraph "Asset Layer"
    C
  end
```

## 2.Technology Description
- Frontend: React@18 + TypeScript + vite
- UI/Styles: tailwindcss@3 (o CSS Modules) + diseño tokenizado
- Motion/Scroll: framer-motion (animaciones) + IntersectionObserver (triggers) 
- Calidad: eslint + prettier
- Backend: None (contacto vía mailto/links)

## 3.Route definitions
| Route | Purpose |
|---|---|
| / | One-page con secciones del portfolio y navegación por anclas/scroll |
| /proyectos/:slug | Detalle de proyecto / caso de estudio |

## 6.Data model(if applicable)
No aplica (sin base de datos).