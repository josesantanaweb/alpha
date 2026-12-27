# Integración de Códigos de Descuento (Cupones)

## Estado

Implementado en el módulo `src/modules/coupons/`.

## Modelo de datos

`Coupon` admite descuentos `PERCENTAGE` y `FIXED`, compra mínima, límite de usos, expiración y estado activo. `Order` conserva la relación opcional, el código utilizado y el monto descontado por el cupón.

La migración está en `prisma/migrations/20261227003019_add_coupons/migration.sql`.

## Backend

- `schema.ts`: validación Zod y normalización del código a mayúsculas.
- `actions.ts`: listado, detalle, creación, edición, eliminación y validación.
- `POST /api/coupons/validate`: valida código y total de productos.
- `GET/POST /api/coupons` y `GET/PUT/DELETE /api/coupons/[id]`: CRUD restringido a administradores.
- `src/modules/orders/actions.ts`: revalida el cupón, incrementa su uso y calcula los totales dentro de la transacción de la orden.

## Frontend

- `/admin/coupons`: gestión de cupones.
- `DiscountCodeForm`: aplica y quita cupones desde carrito y checkout.
- El carrito conserva el cupón aplicado y recalcula el descuento al cambiar los productos.
- El checkout envía solamente el código; el servidor vuelve a calcular todos los importes.
- El mensaje de WhatsApp usa los totales confirmados por la orden e incluye el código aplicado.

## Datos iniciales

El seed incluye `BIENVENIDO10` (10%), `AURA20` (20% con compra mínima de 100 USD) y `AURA50` (50 USD con compra mínima de 200 USD).
