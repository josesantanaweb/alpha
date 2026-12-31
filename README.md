# Aura

E-commerce de perfumes y decants construido con Next.js 16 App Router, React 19, Prisma 7 y PostgreSQL.

## Requisitos

- Node.js 20+
- pnpm
- PostgreSQL
- Docker para las pruebas E2E, que levantan su propia base de datos con Testcontainers

## Puesta en marcha

```bash
pnpm install
cp .env.example .env
pnpm prisma:generate
pnpm prisma:db:push
pnpm prisma:seed
pnpm dev
```

Configura `DATABASE_URL`, `AUTH_SECRET` y `SITE_URL`. Google OAuth, Cloudinary y Web Push requieren además sus variables correspondientes de `.env.example`.

## Comandos

| Comando                      | Propósito                                                |
| ---------------------------- | -------------------------------------------------------- |
| `pnpm dev`                   | Servidor de desarrollo en :3000                          |
| `pnpm build`                 | Generar Prisma y compilar producción                     |
| `pnpm lint`                  | ESLint                                                   |
| `pnpm test`                  | Vitest en modo interactivo                               |
| `pnpm test:run`              | Pruebas unitarias y de componentes                       |
| `pnpm test:e2e`              | Flujo E2E con Playwright, PostgreSQL temporal y Chromium |
| `pnpm import:perfumes`       | Importar `prisma/data/perfumes.json`                     |
| `pnpm prisma:db:push`        | Sincronizar el schema durante desarrollo                 |
| `pnpm prisma:migrate`        | Crear una migración de desarrollo                        |
| `pnpm prisma:migrate:deploy` | Aplicar migraciones existentes                           |
| `pnpm prisma:seed`           | Ejecutar el seed                                         |
| `pnpm prisma:studio`         | Abrir Prisma Studio                                      |

Para E2E, instala Chromium una vez con `pnpm exec playwright install chromium` y mantén Docker en ejecución.

## Funcionalidades actuales

- Catálogo con búsqueda, filtros, detalle, precios en USD, stock, decants y descubrimiento por acordes o notas.
- Carrito de invitado persistido en Zustand; consulta del carrito autenticado y transferencia de items al iniciar sesión.
- Checkout autenticado con entrega o retiro, cupones, creación transaccional de pedidos y confirmación por WhatsApp.
- Historial de pedidos, favoritos, reseñas, votos de utilidad y métricas comunitarias.
- Panel administrativo con dashboard, catálogo, pedidos, cupones, inventario de insumos y calculadora de margen/precios.
- Blog, banners, vibes, imágenes en Cloudinary y notificaciones push para nuevas órdenes.
- SEO técnico con metadatos, Open Graph, JSON-LD, `robots.txt` y sitemap.

### Sincronización del carrito

Las rutas `GET /api/cart`, `POST /api/cart/add` y `DELETE /api/cart/remove/:itemId` requieren Bearer token. Login, registro y Google OAuth transfieren el carrito de invitado al servidor. Las mutaciones realizadas después del login todavía se aplican al store local; la sincronización bidireccional continúa pendiente.

## Estructura

- `src/app/`: páginas App Router y API routes.
- `src/modules/`: dominios en vertical slices; los barrels se limitan a subcarpetas.
- `src/modules/shared/`: componentes, hooks, stores, tipos y utilidades compartidas.
- `src/constants/`: rutas, configuración y constantes de negocio.
- `src/lib/`: Prisma, autenticación, Cloudinary, Web Push y fetch helpers.
- `prisma/`: schema, migraciones, datos y seed.
- `tests/e2e/`: arnés y escenarios Playwright.

## Documentación

- `AGENTS.md`: arquitectura y convenciones para agentes.
- `docs/overview.md`: referencia técnica y de rutas.
- `docs/business-rules.md`: reglas de negocio vigentes.
- `docs/seo.md`: estado y pendientes de SEO.
- `docs/aura-api.json`: colección de Postman; define `URL_BACKEND` con el prefijo `/api`.
- `TODO.md`: trabajo pendiente e historial resumido.
