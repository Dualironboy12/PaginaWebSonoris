<p align="center">
  <img src="public/images/logotipo-sonoris.png" alt="SONORIS — Especialistas en Audición y Equilibrio" width="220" />
</p>

# SONORIS — Sitio Web

Sitio web estático e informativo de **SONORIS — Especialistas en Audición y Equilibrio** (Puebla, México), construido con Astro 5, TypeScript, Tailwind CSS 4 y React 19.

![Astro 5](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)

## Características principales

- **Generación 100 % estática (SSG):** configurado con `output: 'static'` en [`astro.config.mjs`](astro.config.mjs), sin adaptador de servidor ni backend.
- **Hidratación mínima:** solo la isla interactiva `ServicesCatalog` en `/servicios` carga JavaScript de React (`client:load`) para filtrar estudios por categoría (`Diagnóstico`, `Tamizaje`, `Tratamiento`) y abrir el modal de detalle.
- **Contenido centralizado y tipado:** datos de clínica, horarios y catálogo de estudios separados en [`src/data/`](src/data/) con TypeScript estricto (`astro/tsconfigs/strict`).
- **Alcance claro:** es un sitio informativo con canales de contacto directo (teléfono, correo y Google Maps); **no incluye** formularios web, base de datos ni sistema de citas en línea.

## Inicio rápido

**Requisitos:** Node.js 22+ y `pnpm`.

```bash
# 1. Instalar dependencias
pnpm install

# 2. Iniciar servidor de desarrollo en http://localhost:4321
pnpm dev
```

## Comandos disponibles

Todos los scripts están definidos en [`package.json`](package.json):

| Comando | Acción |
| --- | --- |
| `pnpm dev` | Levanta el servidor de desarrollo local (`astro dev`) en `localhost:4321`. |
| `pnpm check` | Ejecuta validación de tipos y plantillas Astro (`astro check`). |
| `pnpm build` | Compila el sitio estático en `dist/` (`astro build`). |
| `pnpm preview` | Previsualiza localmente el contenido compilado de `dist/` (`astro preview`). |
| `pnpm cf:preview` | Compila y sirve `dist/` con el runtime local de Cloudflare (`wrangler dev`) en `localhost:8787`, aplicando `_headers` y la página 404. |
| `pnpm run deploy` | Compila y publica el sitio en Cloudflare Workers (`wrangler deploy`). |

## Rutas

| Ruta | Archivo | Descripción |
| --- | --- | --- |
| `/` | [`src/pages/index.astro`](src/pages/index.astro) | Página de inicio. |
| `/servicios` | [`src/pages/servicios.astro`](src/pages/servicios.astro) | Catálogo interactivo de estudios con filtro por categoría y modal de detalle. |
| `/nosotros` | [`src/pages/nosotros.astro`](src/pages/nosotros.astro) | Misión, valores, especialista y horarios. |
| `/contacto` | [`src/pages/contacto.astro`](src/pages/contacto.astro) | Canales de contacto directo, horarios y enlace a Google Maps. |
| `/citas` | [`src/pages/citas.astro`](src/pages/citas.astro) | Información y canales para agendar cita (sin formulario). |
| `/facturacion` | [`src/pages/facturacion.astro`](src/pages/facturacion.astro) | Instrucciones y canales para solicitar CFDI (sin formulario). |
| `/404` | [`src/pages/404.astro`](src/pages/404.astro) | Página de error personalizada (genera `dist/404.html`). |

## Estructura del proyecto

```text
.
├── public/
│   ├── _headers            # Encabezados HTTP de seguridad y caché para Cloudflare
│   └── images/             # Imágenes estáticas y logotipo
├── src/
│   ├── components/
│   │   ├── icons/          # Íconos SVG
│   │   ├── layout/         # Header.astro y Footer.astro
│   │   └── ui/             # Isla React: ServicesCatalog, ServiceCard y ServiceModal
│   ├── data/               # Datos editables (site.ts, services.ts, schedule.ts)
│   ├── layouts/            # BaseLayout.astro
│   ├── pages/              # Rutas estáticas de Astro
│   ├── styles/             # global.css (Tailwind CSS 4)
│   └── types/              # Definiciones de tipos TypeScript
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── wrangler.jsonc          # Configuración de Cloudflare Workers (assets estáticos)
```

> [!TIP]
> Para actualizar teléfonos, correo, horarios o el catálogo de estudios sin tocar plantillas, edita los archivos dentro de [`src/data/`](src/data/).

## Despliegue en Cloudflare Workers

El sitio se publica como **Worker con assets estáticos** (la opción que Cloudflare recomienda para proyectos nuevos en lugar de Pages). No usa adaptador de Astro ni código de servidor: [`wrangler.jsonc`](wrangler.jsonc) solo indica que se sirva `dist/`, con la página 404 personalizada y URLs sin barra final (`/servicios`).

### Desde tu equipo

```bash
pnpm wrangler login   # solo la primera vez
pnpm run deploy
```

Wrangler muestra la URL `https://sonoris-web.<tu-subdominio>.workers.dev` al terminar.

### Con despliegue automático (Workers Builds)

1. Sube el repositorio a GitHub o GitLab.
2. En el panel de Cloudflare, ve a **Workers & Pages → Create application → Import a repository** y elige el repositorio.
3. Configura:
   - **Build command:** `pnpm build`
   - **Deploy command:** `pnpm wrangler deploy`
4. Guarda y despliega. Cada push a la rama principal publica una versión nueva.

Las versiones de las herramientas quedan fijadas en el repositorio: Node.js 24 en [`.node-version`](.node-version) y pnpm 12.16.1 en el campo `packageManager` de `package.json`.

> [!NOTE]
> [`public/_headers`](public/_headers) añade encabezados de seguridad, caché de un año para los archivos con hash de `/_astro/*` y `noindex` en las URLs `*.workers.dev`, para que los buscadores solo indexen tu dominio propio. Para conectar un dominio, ve a **Settings → Domains & Routes** del Worker.
