# Web Worker + Next.js

Demo local de un Web Worker nativo integrada con Next.js 16 App Router, React 19 y TypeScript 7.

La página calcula PI con la serie original y `100000` iteraciones dentro de un worker. El resultado se muestra inline con un estado accesible, sin bloquear el hilo principal con `alert()`.

## Requisitos

- Node.js `26.14.0`
- npm `12.2.3`

Las versiones están fijadas en `.nvmrc`, `.node-version` y `package.json`.

## Instalación

```bash
nvm install
nvm use
npm install
```

Si usas otra versión compatible de Node, puedes ejecutar npm 12 con:

```bash
npx npm@12.2.3 install
```

## Desarrollo local

```bash
npm run dev
```

Abre <http://localhost:3000>.

## Comandos disponibles

| Comando                | Descripción                                                              |
| ---------------------- | ------------------------------------------------------------------------ |
| `npm run dev`          | Servidor de desarrollo de Next.js.                                       |
| `npm run build`        | Build de producción.                                                     |
| `npm start`            | Sirve el build de producción.                                            |
| `npm run typecheck`    | Genera tipos de rutas y ejecuta TypeScript sin emitir archivos.          |
| `npm run lint`         | Ejecuta Oxlint con reglas de TypeScript, React, Next.js y accesibilidad. |
| `npm run format`       | Formatea el proyecto con Oxfmt.                                          |
| `npm run format:check` | Comprueba el formato sin modificar archivos.                             |
| `npm test`             | Ejecuta las pruebas unitarias y de componente con Vitest.                |
| `npm run test:watch`   | Ejecuta Vitest en modo observador.                                       |
| `npm run test:e2e`     | Compila, inicia producción y ejecuta Playwright en el puerto `3100`.     |
| `npm run check`        | Ejecuta formato, lint, tipos, pruebas unitarias y build.                 |

Para instalar el navegador de Playwright:

```bash
npx playwright install chromium
```

## Estructura

```text
src/
  app/
    layout.tsx          # Layout raíz y metadatos
    page.tsx            # Ruta principal
    globals.css         # Estilos base y temas
    page.module.css     # Estilos de la demo
  components/
    pi-demo.tsx         # Integración cliente y ciclo de vida del worker
  lib/
    pi.ts               # Cálculo puro de PI
  workers/
    pi.worker.ts        # Worker tipado que procesa las peticiones
tests/                  # Pruebas unitarias y de componente
e2e/                    # Pruebas de navegador
```

## Migración realizada

- Pages Router → App Router.
- JavaScript → TypeScript estricto.
- React 17 → React 19.
- Next.js `latest` → versión fijada `16.5.3`.
- Worker clásico → module worker empaquetado por Turbopack.
- `alert()` → resultado inline con `aria-live`.
- Se añadieron pruebas unitarias, pruebas de componente, pruebas E2E, formato, lint y documentación reproducible.

## Límites

Esta es una demo de una sola página. No utiliza variables de entorno, backend, persistencia, pagos ni servicios externos.
