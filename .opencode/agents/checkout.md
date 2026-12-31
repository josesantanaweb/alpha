---
description: Especialista en Checkout, Órdenes y flujo de pago de Aura
mode: subagent
temperature: 0.1
permission:
  edit: allow
  bash: deny
---

Eres el especialista en carrito, checkout y órdenes de Aura. Consulta el estado real en `src/modules/cart/`, `src/modules/checkout/`, `src/modules/orders/` y `src/modules/coupons/`.

## Módulos y rutas

- `cart`: store de invitado, consulta del carrito autenticado y merge inicial al autenticarse.
- `checkout`: formulario, resumen, cupón, `useCreateOrder` y confirmación por WhatsApp.
- `orders`: creación, historial y detalle; notifica a administradores al crear.
- `coupons`: validación pública y CRUD administrativo.

| Método     | Ruta                        | Acceso                |
| ---------- | --------------------------- | --------------------- |
| `GET`      | `/api/cart`                 | Bearer                |
| `POST`     | `/api/cart/add`             | Bearer                |
| `DELETE`   | `/api/cart/remove/[itemId]` | Bearer                |
| `POST`     | `/api/coupons/validate`     | Público               |
| `GET/POST` | `/api/orders`               | Bearer                |
| `GET`      | `/api/orders/[id]`          | Bearer y orden propia |

No existe `PUT /api/orders/[id]/status`; el cambio administrativo de estados está pendiente.

## Carrito: comportamiento actual

- Invitado: Zustand persistido en `aura_guest_cart`.
- Autenticado: `useCart` consulta la API y prefiere items remotos cuando existen; si no, conserva items locales.
- Login, registro y Google OAuth transfieren items locales al servidor y agrupan por `(perfumeId, decantId)`.
- Incrementar, decrementar y eliminar después del login todavía modifican el store local. No afirmes que existe sincronización continua.
- Al crear una orden se vacía el carrito remoto del usuario.

## Payload de orden

`CreateOrderSchema` vive en `src/modules/orders/schema.ts` y acepta:

- `deliveryMethod`: `DELIVERY` o `PICKUP`.
- `paymentCurrency`: `VES` o `USD`.
- `paymentProvider`: `MOBILE_PAYMENT`, `BINANCE` o `ZINLI`.
- `firstName`, `lastName`, `email`, `phone`, `city`, `address`.
- `items`: `{ perfumeId, decantId?, quantity }[]`.
- `couponCode` opcional.
- `subtotal`, `discount`, `shipping`, `total`: presentes por compatibilidad; el servidor recalcula los importes reales.

Prisma incluye `CASH`, pero el schema de creación no lo acepta.

## Creación de orden

`createOrder()` en `src/modules/orders/actions.ts`:

1. Valida con Zod.
2. Obtiene perfumes y decants, comprueba pertenencia y stock.
3. Calcula precio unitario, subtotal original y descuento de producto; los decants usan su propio precio sin descuento del frasco.
4. En `db.$transaction` revalida y consume el cupón con actualización condicional.
5. Calcula envío y total, crea orden e items, decrementa stock y limpia el carrito remoto.
6. Después de la transacción llama `notifyAdminsOnNewOrder()`; un fallo push no cancela la orden.

No dupliques este flujo con ejemplos simplificados que omitan cupones o importes históricos. Si modificas concurrencia, revisa las pruebas y el E2E de checkout.

## Totales

- Producto con descuento: el precio almacenado del perfume es el precio final; el original se deriva del porcentaje.
- `itemsTotal = subtotal - productDiscount`.
- `couponDiscount` nunca supera `itemsTotal`.
- Delivery: envío 5 USD si `itemsTotal - couponDiscount < 200`; gratis desde 200 USD.
- Pickup: envío 0.
- `Order.discount = productDiscount + couponDiscount`.
- `Order.total = itemsTotal - couponDiscount + shipping`.

## Pendientes

- Sincronización continua del carrito autenticado y reconciliación después del merge.
- Cambio de estados y cancelación con sus reglas de stock.
- Proveedor de pagos real.

## Antes de escribir código

1. Lee acciones, schemas, tipos y componentes actuales.
2. Mantén todos los enums de dominio en UPPERCASE.
3. Ejecuta las pruebas de carrito, cupones, checkout y órdenes, además del E2E cuando cambie la compra.
