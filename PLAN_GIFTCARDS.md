# Plan de integración de gift cards

## Estado

Pendiente de implementación. No existen todavía `GiftCard`, `GiftCardRedemption` ni el módulo `giftCards`.

## Relación con cupones

Los cupones ya están implementados en `src/modules/coupons/` y documentados en `PLAN_DESCUENTOS.md`. Una gift card representa saldo persistente utilizable en varias compras; un cupón representa un descuento. Deben conservar modelos, importes y auditoría separados.

El saldo vivirá en `GiftCard.balance`, sin wallet global en `User`. La redención se integrará en `createOrder`, donde ya se calculan productos, cupón, envío y total.

## Fase 1: Modelo de datos

Modificar `prisma/schema.prisma` y crear una migración con `pnpm prisma:migrate`.

```prisma
model GiftCard {
  id           String               @id @default(uuid())
  code         String               @unique @db.VarChar(50)
  currency     Currency
  initialValue Decimal              @db.Decimal(10, 2)
  balance      Decimal              @db.Decimal(10, 2)
  expiresAt    DateTime?
  isActive     Boolean              @default(true)
  redeemedAt   DateTime?
  redeemedBy   String?
  createdAt    DateTime             @default(now())
  updatedAt    DateTime             @updatedAt
  redemptions  GiftCardRedemption[]
}

model GiftCardRedemption {
  id         String   @id @default(uuid())
  giftCardId String
  giftCard   GiftCard @relation(fields: [giftCardId], references: [id], onDelete: Cascade)
  orderId    String
  order      Order    @relation(fields: [orderId], references: [id], onDelete: Cascade)
  amount     Decimal  @db.Decimal(10, 2)
  createdAt  DateTime @default(now())

  @@unique([giftCardId, orderId])
  @@index([orderId])
}
```

Agregar a `Order`:

```prisma
giftCardAmount      Decimal  @default(0) @db.Decimal(10, 2)
giftCardCode        String?  @db.VarChar(50)
giftCardRedemptions GiftCardRedemption[]
```

No hace falta `giftCardId` directo en `Order`: una orden podría admitir varias tarjetas en el futuro y la relación `GiftCardRedemption` ya conserva la trazabilidad. Si el alcance inicial permite solo una, validarlo en `createOrder`.

## Fase 2: Módulo `giftCards`

Crear:

| Archivo                                                 | Propósito                                  |
| ------------------------------------------------------- | ------------------------------------------ |
| `src/modules/giftCards/types.ts`                        | Tipos de gift card y validación            |
| `src/modules/giftCards/schema.ts`                       | Schemas Zod de validación y administración |
| `src/modules/giftCards/actions.ts`                      | Consulta, validación y CRUD administrativo |
| `src/modules/giftCards/utils/`                          | Cálculo de saldo aplicable y serialización |
| `src/modules/giftCards/hooks/use-validate-gift-card.ts` | React Query                                |
| `src/modules/giftCards/hooks/index.ts`                  | Barrel del subdirectorio                   |

`validateGiftCard(code, currency)` debe comprobar código normalizado, activación, expiración, moneda y saldo positivo. Devolverá el saldo disponible; el importe definitivo siempre se calcula en el servidor.

La redención será una función interna llamada dentro de la transacción de `createOrder`, sin endpoint público independiente.

## Fase 3: API Routes

| Archivo                                    | Método                 | Acceso y propósito                      |
| ------------------------------------------ | ---------------------- | --------------------------------------- |
| `src/app/api/gift-cards/validate/route.ts` | `POST`                 | Público; recibe `{ code, currency }`    |
| `src/app/api/gift-cards/route.ts`          | `GET`, `POST`          | ADMIN; listar y crear                   |
| `src/app/api/gift-cards/[id]/route.ts`     | `GET`, `PUT`, `DELETE` | ADMIN; detalle, edición y desactivación |

Usar POST para validación evita exponer códigos en logs de query strings y coincide con `/api/coupons/validate`. Documentar las rutas en `docs/overview.md` y añadirlas a `docs/aura-api.json`.

## Fase 4: Checkout y órdenes

### Schema

Extender `src/modules/orders/schema.ts` con `giftCardCode` opcional. Mantener los campos de totales existentes por compatibilidad, pero no utilizarlos como fuente de verdad.

### Cálculo en `createOrder`

Después de obtener `itemsTotal` y `couponDiscount`:

```ts
const discountedTotal = itemsTotal - couponDiscount;
const shipping = isDelivery && discountedTotal < FREE_SHIPPING_THRESHOLD ? SHIPPING_FEE : 0;
const payableTotal = discountedTotal + shipping;
const giftCardAmount = giftCard ? Math.min(Number(giftCard.balance), payableTotal) : 0;
const total = payableTotal - giftCardAmount;
```

La gift card es un medio de pago con saldo: no reduce `Order.discount` ni altera el umbral de envío gratis. Guardar el importe en `giftCardAmount`, el código histórico y una redención por el monto aplicado.

Dentro de la misma transacción:

1. Releer y validar la gift card.
2. Decrementar con `updateMany` condicionado a saldo suficiente, activación y expiración.
3. Abortar si la actualización no afecta exactamente una fila.
4. Crear `GiftCardRedemption`.
5. Crear la orden, descontar stock, consumir cupón y vaciar carrito con las operaciones existentes.

Si el saldo no cubre todo, el resto conserva el método de pago seleccionado. Definir antes de implementar si una orden totalmente cubierta debe cambiar automáticamente a `CONFIRMED`; hoy todas nacen en `PENDING`.

## Fase 5: UI

Integrar con los archivos actuales:

| Archivo                                                      | Cambio                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `src/modules/checkout/components/checkout.tsx`               | Estado, validación y payload                                                         |
| `src/modules/checkout/components/checkout-order-summary.tsx` | Línea «Gift card» e importe pendiente                                                |
| `src/modules/checkout/components/gift-card-form.tsx`         | Formulario nuevo en kebab-case                                                       |
| `src/modules/checkout/utils/whatsapp.ts`                     | Mostrar saldo aplicado y total final                                                 |
| `src/modules/cart/components/discount-code-form.tsx`         | Mantener cupón separado; extraer un campo compartido solo si reduce duplicación real |

El resumen debe distinguir descuento de producto, cupón, envío, gift card, total y saldo restante estimado. Tras confirmar, WhatsApp usará los importes de la orden devuelta por el servidor.

## Fase 6: Administración y seed

- Añadir `/admin/gift-cards` solo cuando exista el CRUD protegido.
- El menú ya contiene una entrada prevista para gift cards; conectarla a la ruta implementada.
- Seed opcional con códigos explícitamente de prueba como `AURA-GIFT-50` y `AURA-GIFT-20` en USD.
- Evitar fechas de expiración fijas que queden obsoletas; usar `null` o calcular una fecha futura al ejecutar el seed.

## Fase 7: Pruebas

- Validación: moneda, expiración, inactiva, inexistente y saldo cero.
- Aplicación parcial y total, sin exceder productos más envío.
- Concurrencia: dos órdenes no pueden gastar el mismo saldo.
- Conservación de historial y código aunque la tarjeta se desactive.
- Integración con cupón, envío gratis, stock y WhatsApp.
- E2E de checkout con gift card usando el arnés PostgreSQL existente.

## Backlog

- Venta de gift cards como producto.
- Envío por email y diseño imprimible.
- Tarjetas visibles en la cuenta y relación de `redeemedBy` con `User`.
- Uso de varias tarjetas en una orden.
- Conversión entre monedas.

## Orden recomendado

1. Schema y migración.
2. Módulo, utilidades y pruebas unitarias.
3. API administrativa y validación.
4. Integración transaccional con `createOrder`.
5. Checkout y WhatsApp.
6. Administración, seed y E2E.
