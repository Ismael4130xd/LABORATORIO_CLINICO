# Atlas de Laboratorio Clínico

Plataforma educativa para estudiantes de Tecnología Médica, diseñada para explorar equipos, instrumentos y conceptos del laboratorio clínico mediante experiencias visuales e interactivas.

## Versión inicial

Esta primera entrega contiene la interfaz principal: navegación por especialidades, catálogo de equipos, búsqueda, favoritos y fichas informativas de demostración. Los modelos 3D reales y sus fichas técnicas se incorporarán progresivamente.

## Tecnologías

- React 19
- TypeScript
- Vite 8
- CSS responsive

## Requisitos

- Node.js 22.12 o superior
- npm

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar

```bash
npm run build
npm run preview
```

## GitHub Pages

El repositorio utiliza GitHub Actions. En **Settings → Pages**, selecciona **GitHub Actions** como fuente de despliegue.

El workflow determina automáticamente el nombre del repositorio y lo utiliza como ruta base de Vite.

## Próximas etapas

1. Integrar Three.js, React Three Fiber y Drei.
2. Desarrollar un visor 3D reutilizable.
3. Incorporar el primer modelo GLB: microscopio óptico.
4. Vincular componentes seleccionables con fichas técnicas verificadas.
5. Ampliar el catálogo a hematología, bioquímica, microbiología y otras áreas.

