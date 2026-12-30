# Portfolio — Antonio Jesus Lopez Hidalgo

Portfolio web profesional de Antonio Jesus Lopez Hidalgo (La Carlota, Córdoba): desarrollo web con JavaScript y React, webs y reservas online para negocios locales, y soporte IT.

[![License: MIT](https://img.shields.io/badge/License-MIT-teal.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61dafb.svg?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646cff.svg?logo=vite&logoColor=white)](https://vitejs.dev)

> 🌐 **En vivo:** https://developez-ai.github.io/portfolio-antonio/

## Qué incluye

- **Presentación**: técnico de sistemas microinformáticos y redes (SMR) con matrícula, cursando el Grado Superior de DAW online en ILERNA desde febrero de 2026.
- **Proyectos**:
  - **ReservaLocal** — reservas y citas online para negocios locales (producto propio).
    [Demo en vivo](https://developez-ai.github.io/reservalocal/) ·
    [Código en GitHub](https://github.com/developez-ai/reservalocal)
  - **Gym Rutinas** — rutinas, progreso y citas de fisioterapia para gimnasios (producto propio).
  - **Demo Taberna El Molino** y **demo Clínica Dental Hidalgo Roldán** — páginas de demostración/práctica para negocios de la zona, etiquetadas como demos.
  - **Macro examen ILERNA** — test interactivo de estudio con versión sin conexión.
- **Servicios para negocios locales**: web sencilla, reservas online, presencia en Google y reseñas, mantenimiento y soporte.
- **Sobre mí**: formación, habilidades y trayectoria.
- **Contacto**: correo y GitHub. Sin teléfono ni datos sensibles publicados.

## Tecnología

React + Vite, CSS propio, diseño responsive pensado primero para el móvil. Sin backend: es una página estática lista para desplegar en cualquier hosting gratuito (GitHub Pages, Cloudflare Pages, Vercel o Netlify).

## Probar en local

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev
```

## Compilar para producción

```bash
npm run build
npm run preview
```

El resultado queda en `dist/`. La base de Vite es configurable con la variable
`VITE_BASE` (p. ej. `VITE_BASE=/portfolio-antonio/` para la subruta de GitHub
Pages); sin ella usa base relativa, válida en local y en cualquier hosting.

## Despliegue (GitHub Pages)

El workflow [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
compila y publica en GitHub Pages en cada push a `main` (o manualmente desde la
pestaña **Actions** con *Run workflow*). Solo hay que activarlo una vez en
**Settings → Pages → Build and deployment → Source: GitHub Actions**.
La URL resultante es https://developez-ai.github.io/portfolio-antonio/

## Contacto

- Correo: developez@hotmail.com
- GitHub: https://github.com/developez-ai

## Licencia

[MIT](LICENSE) © Antonio Jesus Lopez Hidalgo
