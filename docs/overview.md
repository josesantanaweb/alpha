# Aura — Documentación del proyecto

## Descripción general

Aura es un e-commerce de perfumes y decants de diseñador, nicho y árabes. Incluye catálogo, descubrimiento olfativo, compras, reseñas, votos comunitarios y administración de catálogo, pedidos, cupones e insumos.

## Stack tecnológico

| Capa                 | Tecnología                                                 |
| -------------------- | ---------------------------------------------------------- |
| Framework            | Next.js 16.2.4, App Router                                 |
| UI                   | React 19.2.4, Tailwind CSS 4                               |
| Lenguaje             | TypeScript 5 estricto                                      |
| Base de datos        | PostgreSQL, Prisma 7 y `@prisma/adapter-pg`                |
| Datos de servidor    | Server Components y `@tanstack/react-query` 5              |
| Estado local         | Zustand 5                                                  |
| Validación           | Zod 3                                                      |
| Animaciones e iconos | Framer Motion, Lucide React y Boxicons en iconos puntuales |
| Imágenes             | Cloudinary y `next/image`                                  |
| Notificaciones       | Web Push con VAPID                                         |
| Pruebas              | Vitest, Testing Library, Playwright y Testcontainers       |
| Package manager      | pnpm                                                       |

Las versiones exactas se mantienen en `package.json` y `pnpm-lock.yaml`.

## Arquitectura

```text
src/
├── app/
│   ├── (auth)/               # login y registro
│   ├── (main)/               # tienda, checkout, cuenta y pedidos
│   ├── admin/                # dashboard y gestión administrativa
│   └── api/                  # route handlers REST
├── constants/                # rutas, configuración y constantes
├── lib/
│   ├── api/                  # fetch helpers de cliente
│   ├── auth.ts               # JWT con jose
│   ├── auth-cookie.ts        # cookie HttpOnly aura_session
│   ├── admin-auth.ts         # autorización ADMIN
│   ├── cloudinary.ts         # uploads de imágenes
│   ├── db.ts                 # singleton Prisma
│   └── web-push.ts           # envío Web Push
├── modules/                  # vertical slices por dominio
└── test/                     # setup y fixtures de pruebas
```

Módulos actuales: `accords`, `account`, `admin`, `auth`, `banners`, `blog`, `cart`, `checkout`, `coupons`, `decants`, `designers`, `explorer`, `favorites`, `feelings`, `home`, `longevities`, `notes`, `notifications`, `orders`, `perfumes`, `pricing-calculator`, `reviews`, `seasons`, `shared`, `sillages`, `supplies`, `tags`, `uploads` y `vibes`.

### Patrón de módulo

```text
modules/<name>/
├── components/       # componentes del dominio y barrel local
├── hooks/            # React Query y barrel local
├── utils/            # helpers del dominio
├── actions.ts        # lógica de servidor y Prisma
├── schema.ts         # validación Zod
├── types.ts          # tipos y const objects
└── store.ts          # estado local opcional
```

No se usan `index.ts` en la raíz de un módulo. Los componentes nuevos usan nombres de archivo kebab-case y exportan componentes PascalCase.

### Flujo de datos

```text
Página o Server Component
  → modules/<name>/actions.ts
    → Prisma → PostgreSQL

Cliente
  → hook de React Query
    → src/lib/api/
      → app/api/<name>/route.ts
        → modules/<name>/actions.ts
          → Prisma → PostgreSQL
```

`db.ts` se importa desde acciones de servidor. Las respuestas nuevas deben seguir `ApiResult<T>`; varios handlers anteriores todavía devuelven directamente `data` o `{ message }`, por lo que cada fetch helper debe respetar el contrato real de su ruta.

## Comercio

### Catálogo e imágenes

- Los filtros admiten búsqueda, género, tipo, diseñador, acorde, nota, tag y rango de precios.
- `/acordes/[slug]` ordena perfumes por acordes compartidos; `/notas/[id]` usa el ID porque el nombre visible de una nota no es su identificador único.
- Perfume, decant y nota tienen helpers para derivar sus imágenes. Los decants muestran la medida seleccionada.
- El stock de frascos y decants limita las acciones de compra. Los ratings cero no se presentan como valoraciones reales.
- Las imágenes remotas permitidas son `static.flashscore.com`, `i.ibb.co`, `lh3.googleusercontent.com` y `res.cloudinary.com`.

### Carrito

- Invitado: Zustand persistido en `aura_guest_cart`, incluyendo el cupón aplicado.
- Autenticado: `useCart` consulta `GET /api/cart` y normaliza los items; si el carrito remoto está vacío, conserva los items locales.
- Login, registro y Google OAuth transfieren los items de invitado mediante `POST /api/cart/add`.
- Las mutaciones posteriores al login todavía modifican Zustand localmente; no existe sincronización bidireccional continua.
- Un item representa un frasco (`perfumeId`) o un decant (`perfumeId` + `decantId`).

### Checkout y pedidos

- `/checkout` requiere sesión y admite `DELIVERY` o `PICKUP`.
- El formulario usa `paymentCurrency` (`VES` o `USD`) y `paymentProvider` (`MOBILE_PAYMENT`, `BINANCE` o `ZINLI`). Aunque Prisma conserva `CASH`, el schema de creación no lo acepta.
- El servidor recalcula precios, descuentos, cupón, envío y total. Los totales enviados por el cliente existen en el schema por compatibilidad, pero no determinan el importe guardado.
- El envío cuesta 5 USD para delivery bajo 200 USD después de descuentos; desde 200 USD o con pickup es gratuito.
- La transacción crea la orden y sus items, consume el cupón, decrementa stock y vacía el carrito remoto.
- La orden comienza en `PENDING`. El modelo contempla `CONFIRMED`, `SHIPPED`, `DELIVERED` y `CANCELLED`; el cambio administrativo de estado sigue pendiente.
- Tras crear la orden se notifica a administradores por Web Push y el checkout genera el mensaje de WhatsApp con los importes confirmados.

### Calculadora de precios

- `/admin/pricing-calculator` simula frasco, decants e híbrido con costo puesto, merma, insumos, margen sobre venta, ganancia y ROI.
- La distribución de tamaños suma 100% del volumen usable. Cada precio puede editarse de forma independiente.
- La aplicación al catálogo es opcional, confirmada y protegida; usa `POST /api/pricing-calculator/apply` y una transacción.
- Los contratos `PricingCalculationSnapshot` y `PricingHistoryEntry` preparan un historial futuro sin crear una tabla todavía.

### Cupones

`Coupon` admite `PERCENTAGE` y `FIXED`, compra mínima, expiración, límite de usos y activación. La compra mínima se evalúa sobre los productos con sus descuentos; el cupón nunca excede ese total. La orden conserva `couponId`, `couponCode` y `couponDiscount`.

## Modelo de datos

| Modelo                                                                 | Propósito                                                    |
| ---------------------------------------------------------------------- | ------------------------------------------------------------ |
| `User`                                                                 | Credenciales, Google OAuth, rol y relaciones de cuenta       |
| `Perfume`, `Designer`, `Decant`                                        | Catálogo, marca, precio y stock                              |
| `Accord`, `PerfumeAccord`, `Note`, `PerfumeNote`, `Tag`                | Clasificación y descubrimiento olfativo                      |
| `Cart`, `CartItem`                                                     | Carrito persistido del usuario                               |
| `Order`, `OrderItem`                                                   | Compra, contacto, pago, envío e importes históricos          |
| `Coupon`                                                               | Reglas y consumo de descuentos                               |
| `Supply`, `SupplyMovement`                                             | Inventario, costos y trazabilidad de insumos                 |
| `Review`, `ReviewVote`                                                 | Reseñas y votos de utilidad                                  |
| `Longevity`, `Sillage`, `Projection`, `Season`, `TimeOfDay`, `Feeling` | Agregados comunitarios por perfume                           |
| `UserVote`                                                             | Voto individual deduplicado por usuario, perfume y categoría |
| `Post`, `Banner`, `Vibe`                                               | Contenido editorial y comercial                              |
| `PushSubscription`                                                     | Suscripciones de notificaciones de administradores           |

### Valores comunitarios

| Categoría               | Campos                                 |
| ----------------------- | -------------------------------------- |
| `season`                | `winter`, `spring`, `summer`, `autumn` |
| `timeOfDay`             | `day`, `night`                         |
| `longevity`             | `weak`, `moderate`, `long`, `veryLong` |
| `sillage`, `projection` | `soft`, `moderate`, `heavy`, `huge`    |
| `feeling`               | `love`, `like`, `dislike`, `hate`      |

### Enums Prisma

- `PerfumeType`: `ARABIC`, `DESIGNER`, `NICHE`.
- `Gender`: `MALE`, `FEMALE`, `UNISEX`.
- `NoteStage`: `TOP`, `HEART`, `BASE`.
- `OrderStatus`: `PENDING`, `CONFIRMED`, `SHIPPED`, `DELIVERED`, `CANCELLED`.
- `DeliveryMethod`: `DELIVERY`, `PICKUP`.
- `Currency`: `VES`, `USD`.
- `PaymentMethod`: `MOBILE_PAYMENT`, `BINANCE`, `ZINLI`, `CASH`.
- `Role`: `USER`, `ADMIN`.
- `DiscountType`: `PERCENTAGE`, `FIXED`.
- `SupplyCategory`: `DECANT_BOTTLE`, `GLOVES`, `SYRINGE`, `BOX`, `BAG`, `STICKERS`, `OTHER`.
- `SupplyUnit`: `UNIT`, `PAIR`, `ML`.
- `SupplyMovementType`: `PURCHASE`, `CONSUMPTION`, `ADJUSTMENT`, `RETURN`.

## Autenticación y administración

- Login, registro y callback de Google devuelven `{ user, token }` y establecen la cookie HttpOnly `aura_session`.
- El token también se conserva en Zustand bajo `aura_auth` para los requests Bearer. Su expiración predeterminada es una hora y se configura con `AUTH_TOKEN_EXPIRATION`.
- `POST /api/auth/logout` elimina la cookie; el cliente limpia sesión y carrito local.
- `AuthGuard` protege cuenta, checkout y pedidos; `GuestGuard` controla login y registro.
- `/admin` exige `ADMIN`. El layout de servidor valida cookie, JWT y rol en base de datos, además del guard de cliente.
- Las mutaciones administrativas usan `authenticateAdmin`. Los GET públicos de catálogo permanecen abiertos.

## API REST

La colección `docs/aura-api.json` usa `{{URL_BACKEND}}`; su valor debe incluir `/api`, por ejemplo `http://localhost:3000/api`.

| Recurso            | Rutas y acceso                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- |
| Auth               | `POST /auth/register`, `/auth/login`, `/auth/logout`; `GET /auth/me` con Bearer; `GET /auth/google` y `/auth/google/callback` |
| Catálogo           | CRUD de `accords`, `banners`, `decants`, `designers`, `notes`, `perfumes`, `posts` y `tags`; GET públicos y mutaciones ADMIN  |
| Catálogo adicional | `GET /banners/active`, `GET /posts/slug/[slug]`, `POST /perfumes/favoritos`, `GET/POST /perfumes/[id]/vote`                   |
| Votos agregados    | CRUD de `feelings`, `longevities`, `seasons` y `sillages`                                                                     |
| Favoritos          | `GET/POST/DELETE /favorites` con Bearer                                                                                       |
| Carrito            | `GET /cart`, `POST /cart/add`, `DELETE /cart/remove/[itemId]` con Bearer                                                      |
| Órdenes            | `GET/POST /orders` y `GET /orders/[id]` con Bearer; cada usuario solo consulta sus órdenes                                    |
| Cupones            | `POST /coupons/validate` público; `GET/POST /coupons` y `GET/PUT/DELETE /coupons/[id]` con ADMIN                              |
| Reseñas            | `GET/POST /reviews`, `PUT/DELETE /reviews/[id]`, `POST /reviews/[id]/vote`; las mutaciones requieren Bearer                   |
| Insumos            | `GET/POST/DELETE /supplies`, `PUT/DELETE /supplies/[id]`, `GET/POST /supplies/[id]/movements` con ADMIN                       |
| Calculadora        | `POST /pricing-calculator/apply` con ADMIN para actualizar precios seleccionados                                              |
| Uploads            | `POST /uploads` con ADMIN, campos `images` y `prefix` opcional                                                                |
| Push               | `POST /push/subscribe` y `DELETE /push/unsubscribe` con Bearer                                                                |
| Vibes              | `GET /vibes`                                                                                                                  |

No existe actualmente `PUT /api/orders/[id]/status`.

## Rutas frontend

| Ruta                                                              | Contenido                        |
| ----------------------------------------------------------------- | -------------------------------- |
| `/`, `/explorer`                                                  | Inicio y catálogo con filtros    |
| `/perfume/[slug]`                                                 | Detalle de perfume               |
| `/acordes/[slug]`, `/notas/[id]`                                  | Descubrimiento por acorde o nota |
| `/blog`, `/blog/[slug]`                                           | Contenido editorial              |
| `/favorites`                                                      | Favoritos del usuario            |
| `/checkout`                                                       | Creación del pedido              |
| `/account`, `/orders`                                             | Cuenta e historial               |
| `/login`, `/register`                                             | Autenticación                    |
| `/admin`                                                          | Dashboard protegido              |
| `/admin/perfumes`, `/decants`, `/designers`, `/accords`, `/notes` | Gestión de catálogo              |
| `/admin/orders`, `/coupons`, `/supplies`                          | Pedidos, descuentos e insumos    |
| `/admin/pricing-calculator`                                       | Calculadora de margen y precios  |

## Insumos

`/admin/supplies` registra compras, consumos, ajustes y devoluciones. Cada insumo admite imagen propia o una ruta derivada de su nombre mediante `getSupplyImagePath`, con miniaturas también en la calculadora de precios. Las compras recalculan el costo unitario promedio ponderado; los consumos validan stock y usan el costo vigente. Un ajuste fija el stock al valor indicado. Los insumos con movimientos se desactivan para conservar el historial en lugar de eliminarse.

## Pruebas

- `pnpm test:run`: Vitest con jsdom; incluye `src/**/*.test.{ts,tsx}` y `src/test/setup.ts`.
- `pnpm test:e2e`: inicia PostgreSQL 16 con Testcontainers, aplica el schema, levanta Next.js en `.next-e2e` y ejecuta Playwright Chromium.
- `pnpm build`: Prisma Generate y build de producción.
- `pnpm lint`: ESLint con Next.js, TypeScript y Prettier.

## Configuración

Las variables disponibles están en `.env.example`: base de datos, `SITE_URL`, Cloudinary, auth, VAPID y Google OAuth. No se deben commitear secretos ni archivos `.env` locales.
