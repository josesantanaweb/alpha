# Reglas de negocio

Documento vivo contrastado con `prisma/schema.prisma` y los módulos actuales.

## 1. Suscripción Aura

### Estado

Propuesta pendiente de implementación. No existe todavía el módulo, modelo ni flujo de cobro.

### Alcance previsto

- Importe mensual configurable desde administración.
- Renovación mensual y beneficios por definir.
- Integración futura con un proveedor de pagos y relación con `User`.

### Pendiente

- [ ] Definir beneficios y reglas de renovación/cancelación.
- [ ] Elegir proveedor de pagos.
- [ ] Diseñar modelo, administración y experiencia de suscripción.

## 2. Autenticación y sesión

- El JWT se firma con `AUTH_SECRET`; su expiración predeterminada es **1 hora** y puede configurarse con `AUTH_TOKEN_EXPIRATION`.
- Login, registro y Google OAuth devuelven `{ user, token }` y guardan el JWT en la cookie HttpOnly `aura_session`.
- El cliente conserva el token en `aura_auth` para autorización Bearer. Logout elimina cookie, sesión local y carrito local.
- `/login` y `/register` redirigen a usuarios autenticados; cuenta, checkout y pedidos requieren sesión.
- `/admin` requiere rol `ADMIN`: invitados a `/login?redirect=admin`, usuarios `USER` a `/`.
- Un administrador entra por defecto a `/admin`; `redirect=checkout` tiene prioridad.
- El layout de administración verifica cookie, JWT y rol en PostgreSQL antes de renderizar datos.
- Las mutaciones administrativas usan `authenticateAdmin`; los GET públicos de catálogo permanecen disponibles.
- Google OAuth vincula por email y actualiza `googleId`, nombre y avatar. Los usuarios exclusivamente Google tienen `password = null`.
- Refresh tokens, recuperación de contraseña y verificación de email siguen pendientes.

### Favoritos

- Se almacenan en la relación M:N `User ↔ Perfume` llamada `FavoritePerfumes`.
- `GET/POST/DELETE /api/favorites` requiere Bearer token.
- La UI aplica actualizaciones optimistas y redirige a login cuando no hay sesión.

## 3. Carrito

- Cada usuario tiene como máximo un carrito (`Cart.userId` único), eliminado en cascada con el usuario.
- Un item contiene un perfume y opcionalmente un decant; la misma combinación acumula cantidad en la API.
- El invitado usa Zustand persistido en `aura_guest_cart`. Decrementar desde uno elimina el item.
- Login, registro y Google OAuth transfieren los items locales al servidor.
- Un usuario autenticado consulta su carrito remoto; si está vacío, la UI conserva temporalmente los items locales.
- Incrementar, decrementar o eliminar después del login todavía modifica el store local. La sincronización continua con la API está pendiente.
- El cupón aplicado también vive en el store local y se recalcula al cambiar productos.

### API

- `GET /api/cart`: carrito con perfume, diseñador y decant.
- `POST /api/cart/add`: `perfumeId`, `quantity` opcional y `decantId` opcional.
- `DELETE /api/cart/remove/:itemId`: elimina un item propio.
- Todas requieren Bearer token.

## 4. Órdenes y checkout

### Flujo implementado

1. El usuario autenticado revisa productos, entrega, contacto, moneda, pago y cupón.
2. El servidor valida el payload y obtiene precios y stock actuales.
3. Calcula subtotal original, descuento de productos, descuento de cupón, envío y total.
4. Dentro de una transacción consume el cupón, crea `Order` y `OrderItem`, decrementa stock y vacía el carrito remoto.
5. La orden nace en `PENDING` y se devuelve con sus relaciones.
6. Se notifica a los administradores por push; un fallo de notificación no revierte la compra.
7. El checkout muestra confirmación y genera WhatsApp con los importes devueltos por el servidor.

### Precios y stock

- El `OrderItem.price` conserva el precio unitario cobrado al comprar.
- Un frasco usa el precio vigente del perfume; su descuento porcentual se registra en los totales.
- Un decant usa su propio precio y no recibe el descuento del frasco.
- Se valida stock tanto del perfume como del decant según el item y se verifica que el decant pertenezca al perfume.
- Delivery cuesta 5 USD si el total de productos después de cupón es menor a 200 USD; desde 200 USD es gratuito. Pickup siempre tiene envío 0.
- El servidor ignora los totales del cliente al calcular los importes persistidos.

### Pago y estados

- Checkout acepta monedas `VES` y `USD`, y proveedores `MOBILE_PAYMENT`, `BINANCE` y `ZINLI`.
- Prisma incluye `CASH`, pero `CreateOrderSchema` no lo admite actualmente.
- Estados previstos: `PENDING → CONFIRMED → SHIPPED → DELIVERED`, o `CANCELLED`.
- El historial y detalle del usuario están implementados. El endpoint para cambiar estados y la integración con un proveedor de pago real están pendientes.

### Endpoints

- `GET /api/orders`: órdenes del usuario autenticado.
- `POST /api/orders`: crea una orden propia.
- `GET /api/orders/[id]`: detalle solo si pertenece al usuario.

## 5. Cupones

- Tipos: `PERCENTAGE` hasta 100% y `FIXED`.
- El código se normaliza a mayúsculas, es único y admite letras, números, guiones y guiones bajos.
- Puede definir compra mínima, expiración, límite de usos y estado activo.
- El descuento se calcula sobre productos después del descuento propio de los perfumes y nunca supera ese total.
- La compra mínima usa ese mismo neto de productos. El umbral de envío gratis también descuenta el cupón.
- `POST /api/coupons/validate` recibe `code` y `subtotal` como total neto de productos.
- `/admin/coupons` y su CRUD requieren administrador.
- Al crear la orden se revalida y consume el cupón con una actualización condicional dentro de la transacción.
- `Order` conserva `couponId`, `couponCode` y `couponDiscount`; `discount` incluye producto y cupón.

## 6. Descubrimiento por acordes

- El detalle enlaza a `/acordes/[slug]`.
- Se buscan perfumes que compartan al menos un acorde y se excluye el perfume de origen.
- El orden considera cantidad de acordes compartidos, rating y nombre.
- Cada tarjeta indica los acordes coincidentes.

## 7. Descubrimiento por notas

- Cada nota enlaza a `/notas/[id]`; el ID evita depender del nombre visible.
- `getCards` y `GET /api/perfumes` aceptan `noteId` mediante `PerfumeNote`.
- `Note.normalizedName` deduplica nombres; `PerfumeNote` conserva la etapa `TOP`, `HEART` o `BASE`.
- La página muestra total, tarjetas por rating y estado vacío con acceso al catálogo.

## 8. Reseñas y comunidad

- Existe una reseña por `(userId, perfumeId)`.
- Crear, editar o eliminar recalcula `perfume.rating` y `perfume.reviewCount`.
- Solo el autor edita o elimina su reseña.
- `ReviewVote` deduplica por `(reviewId, userId)`; repetir el mismo voto lo retira y cambiarlo actualiza los contadores.
- Los votos de perfume se deduplican por `(userId, perfumeId, category)`.

| Categoría               | Valores                                |
| ----------------------- | -------------------------------------- |
| `season`                | `winter`, `spring`, `summer`, `autumn` |
| `timeOfDay`             | `day`, `night`                         |
| `longevity`             | `weak`, `moderate`, `long`, `veryLong` |
| `sillage`, `projection` | `soft`, `moderate`, `heavy`, `huge`    |
| `feeling`               | `love`, `like`, `dislike`, `hate`      |

## 9. Administración

- El dashboard resume ventas, pedidos, inventario y actividad reciente.
- Hay gestión de perfumes, decants, diseñadores, acordes, notas, cupones e insumos. Tags, banners y posts tienen API, pero no páginas propias en el menú administrativo actual.
- La tabla de pedidos permite consultar y filtrar; todavía no cambia estados.
- Las mutaciones de catálogo y contenido protegidas requieren `ADMIN`.
- Las acciones administrativas muestran toasts y revalidan las vistas afectadas.

## 10. Inventario de insumos

- `Supply` define nombre único, categoría, unidad, stock, stock mínimo, costo unitario y activación. El stock mínimo predeterminado para nuevos insumos es 1.
- Categorías: `DECANT_BOTTLE`, `GLOVES`, `SYRINGE`, `BOX`, `BAG`, `STICKERS` (Pegatinas), `OTHER`.
- Unidades: `UNIT`, `PAIR`, `ML`.
- `PURCHASE` suma stock y recalcula el costo promedio ponderado. El formulario recibe cantidad del paquete y costo total; el servidor deriva `unitCost = totalCost / quantity` sin redondear antes el total pagado. Se conserva compatibilidad con `unitCost` directo.
- Crear y editar insumos no permite modificar manualmente el costo unitario: un insumo nuevo inicia en 0, la edición conserva el promedio y las compras lo actualizan.
- `CONSUMPTION` exige stock suficiente, resta cantidad y valora el consumo al costo vigente; puede asociarse a una orden.
- `RETURN` repone stock y valora la devolución al costo vigente.
- `ADJUSTMENT` interpreta `quantity` como el stock final y guarda la diferencia, que puede ser negativa.
- Las métricas incluyen compras, consumo neto de devoluciones, valor del inventario e insumos en o bajo su mínimo.
- La tabla muestra IDs con la tipografía administrativa común, filtros por categoría, estado y stock (agotado, bajo o disponible), selección individual/global y eliminación simple o por lote mediante confirmación. Si un insumo activo tiene movimientos, primero debe desactivarse. Los inactivos se pueden borrar definitivamente: la transacción elimina sus movimientos y después los insumos; el diálogo advierte esta pérdida de historial. Un lote con un activo histórico se rechaza completo.
- Cada insumo puede tener una imagen personalizada. Al crearlo sin imagen, se guarda `/images/supplies/<slug>.png`; por ejemplo, `Envase de 10ml` usa `envase-de-10ml.png`.
- Inventario y calculadora muestran la miniatura. Si el archivo no existe, presentan un icono de respaldo con el nombre accesible del insumo.

## 11. Imágenes y uploads

- `POST /api/uploads` requiere administrador y campos multipart `images`; `prefix` es opcional.
- Cloudinary devuelve URL segura y `public_id` por cada imagen.
- Se aceptan JPEG, PNG, WebP, AVIF y GIF, hasta 10 MB por archivo y con el límite de archivos definido en `uploads/schema.ts`.
- Los helpers de perfume, decant y nota derivan rutas WebP según sus convenciones; los uploads nuevos no usan S3.

## 12. Notificaciones push

- Administradores pueden registrar y eliminar suscripciones mediante `/api/push/subscribe` y `/api/push/unsubscribe` con Bearer token.
- Cada endpoint de suscripción es único y pertenece a un usuario.
- Una nueva orden notifica a todos los administradores suscritos.
- Suscripciones que responden 404 o 410 se eliminan; otros fallos se registran sin impedir la creación de la orden.

## 13. Calculadora de margen y precios

- `/admin/pricing-calculator` calcula referencias en USD sin modificar datos hasta confirmar una aplicación explícita.
- El costo puesto por frasco suma costo base, envío doméstico/casillero y flete consolidado.
- El margen objetivo es margen sobre venta: `precio = costo / (1 - margen / 100)`, no un recargo sobre costo.
- La merma se descuenta de la capacidad antes de calcular el costo por ml y las unidades vendibles.
- Cada medida recibe una distribución del volumen usable; la suma debe ser 100% para evitar duplicar el frasco entre tamaños.
- El costo unitario de un decant combina frasco prorrateado, insumos activos seleccionados y costo manual adicional. Los remanentes por redondeo conservan su costo en el escenario.
- La comparativa incluye una botella completa, una botella en decants y un lote híbrido configurable.
- Los precios sugeridos pueden reemplazarse manualmente por frasco y por decant; margen, ganancia y ROI se recalculan.
- `POST /api/pricing-calculator/apply` requiere `ADMIN`, validación Zod y decants pertenecientes al perfume. Actualiza solo los precios marcados dentro de una transacción.
- Los decants conservan precios independientes y no heredan el descuento porcentual del frasco.
- `PricingCalculationSnapshot` y `PricingHistoryEntry` definen el contrato para un historial futuro; todavía no existe persistencia de simulaciones.
