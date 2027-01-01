# Plan de Compras y Abastecimiento

## Estado

Fases 1 y 2 implementadas para perfumes pendientes de catálogo. La fase 3 queda pendiente.

## Objetivo

Centralizar los perfumes que Aura tiene en mira, los pedidos a proveedores, los envíos por llegar y su incorporación posterior al catálogo sin volver a registrar los datos conocidos.

## Decisión de arquitectura

El módulo `procurement` gestiona únicamente perfumes que todavía no pertenecen al catálogo. Los insumos se compran y reciben desde el módulo `supplies`.

No se reutiliza `Order`, porque representa ventas a clientes. Las compras de Aura usan `PurchaseOrder` y `PurchaseOrderItem`.

Cada compra nueva contiene exactamente un perfume y una unidad. La interfaz no permite añadir líneas ni cambiar esa cantidad, y Zod aplica la misma restricción en el servidor. Las compras históricas conservan compatibilidad con varias líneas y recepciones parciales.

## Flujo de estados

```text
WISHLIST → PLANNED → ORDERED → IN_TRANSIT → PARTIALLY_RECEIVED → RECEIVED
     └──────────────────────────────→ CANCELLED
```

- `WISHLIST`: perfume que interesa comprar.
- `PLANNED`: compra priorizada con cantidades y presupuesto.
- `ORDERED`: pedido realizado al proveedor.
- `IN_TRANSIT`: compra enviada o en casillero.
- `PARTIALLY_RECEIVED`: llegó solamente una parte.
- `RECEIVED`: recepción completa.
- `CANCELLED`: compra descartada sin unidades recibidas.

Una compra `RECEIVED` con líneas sin `perfumeId` se presenta como «Pendiente de catalogar». Cuando todas sus líneas tienen `perfumeId`, se presenta como «En catálogo».

## Modelo de datos

### `PurchaseOrder`

| Campo                    | Propósito                         |
| ------------------------ | --------------------------------- |
| `id`                     | UUID                              |
| `supplierName`           | Proveedor o tienda                |
| `currency`               | Reutiliza `Currency`              |
| `status`                 | Estado del flujo                  |
| `priority`               | `LOW`, `MEDIUM`, `HIGH`           |
| `expectedAt`             | Fecha estimada de llegada         |
| `orderedAt`              | Fecha en que se realizó el pedido |
| `receivedAt`             | Fecha de recepción completa       |
| `domesticShipping`       | Envío doméstico o casillero       |
| `consolidatedFreight`    | Flete consolidado a Venezuela     |
| `notes`                  | Notas administrativas             |
| `createdById`            | Administrador que creó la compra  |
| `createdAt`, `updatedAt` | Auditoría                         |

### `PurchaseOrderItem`

Cada línea representa un perfume previsto.

| Campo                    | Propósito                                   |
| ------------------------ | ------------------------------------------- |
| `id`                     | UUID                                        |
| `purchaseOrderId`        | Compra a la que pertenece                   |
| `perfumeId`              | Perfume creado en el catálogo; inicialmente nulo |
| `name`                   | Nombre del perfume pendiente                |
| `image`                  | Imagen personalizada opcional               |
| `productUrl`             | Enlace de la tienda                         |
| `quantity`               | Cantidad prevista                           |
| `receivedQuantity`       | Cantidad recibida acumulada                 |
| `estimatedUnitCost`      | Costo estimado opcional                     |
| `actualUnitCost`         | Costo real calculado al recibir             |
| `createdAt`, `updatedAt` | Auditoría                                   |

La imagen personalizada se almacena en Cloudinary. Si no existe, se utiliza la imagen del perfume vinculado o `/images/perfumes/<slug>.webp`. En la tabla usa el mismo tamaño de 44 px, fondo, borde, ajuste `object-contain` e icono `Boxes` que el módulo de perfumes.

## Interfaz administrativa

La entrada **Compras** vive en `/admin/procurement`.

- «Por comprar»: estados `WISHLIST` y `PLANNED`.
- «Por llegar»: estados `ORDERED`, `IN_TRANSIT` y `PARTIALLY_RECEIVED`.
- «Historial»: compras recibidas, pendientes de catalogar, catalogadas y canceladas.
- La tabla expone ID, búsqueda, filtros, selección y acciones individuales o por lote.
- Cada perfume muestra su foto y nombre; ambos abren `productUrl` cuando existe.
- Las líneas con unidades recibidas y sin `perfumeId` muestran la acción «Añadir al catálogo».

## Recepción

La recepción se ejecuta en una transacción:

1. Validar compra, líneas y cantidades pendientes.
2. Actualizar `receivedQuantity` y el costo real de cada línea.
3. Derivar el costo unitario desde el total exacto recibido.
4. Calcular si la compra queda parcial o totalmente recibida.
5. Incrementar `Perfume.stock` únicamente si la línea ya está catalogada.
6. Revalidar las vistas afectadas.

Las líneas todavía no catalogadas no necesitan `perfumeId` para recibirse.

## Incorporación al catálogo

«Añadir al catálogo» abre el formulario administrativo de perfumes con nombre, imagen y stock recibido precargados. El costo real se muestra como referencia para el precio.

El administrador completa diseñador, tipo, género, precio y mililitros restantes. Puede crear un diseñador desde el mismo formulario y completar descripción, descuento y notas olfativas. El slug se genera automáticamente.

`POST /api/procurement/[id]/catalog` valida los datos con el esquema de perfumes y ejecuta una transacción serializable que crea el perfume, vincula la línea y usa la cantidad recibida como stock inicial. Las recepciones posteriores de esa línea incrementan el stock existente.

## API

Todas las mutaciones requieren un administrador autenticado y responden con `ApiResult<T>`.

| Método     | Ruta                            | Uso                           |
| ---------- | ------------------------------- | ----------------------------- |
| `GET/POST` | `/api/procurement`              | Listar y crear compras        |
| `GET/PUT`  | `/api/procurement/[id]`         | Detalle y edición             |
| `DELETE`   | `/api/procurement/[id]`         | Eliminar ideas sin recepción  |
| `POST`     | `/api/procurement/[id]/status`  | Transiciones validadas        |
| `POST`     | `/api/procurement/[id]/receive` | Recepción de perfumes         |
| `POST`     | `/api/procurement/[id]/catalog` | Crear y vincular el perfume   |
| `DELETE`   | `/api/procurement`              | Eliminación por lote de ideas |

## Fase 3 pendiente

- Precarga de la calculadora de precios.
- Métricas en el dashboard.
- Alertas de retrasos.
- Comparación entre presupuesto y costo final.

## Pruebas

- Validación de estados, líneas de perfumes y cantidades pendientes.
- Recepción parcial y completa sin exigir un perfume existente.
- Creación atómica del perfume, vínculo y stock inicial.
- Incremento de stock en recepciones posteriores ya catalogadas.
- Autorización `ADMIN` en todos los endpoints.
- E2E del ciclo idea → pedido → tránsito → recepción → catálogo y eliminación por lote.
