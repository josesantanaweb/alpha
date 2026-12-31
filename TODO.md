# Aura — Roadmap y tareas

## Diseño y frontend

### Cuenta y contenido

- [ ] Edición de perfil: nombre y avatar.
- [ ] Formulario de cambio de contraseña.
- [ ] Direcciones guardadas.
- [ ] Página 404 personalizada.
- [ ] Página de error global.
- [ ] Términos y condiciones y política de privacidad.

### Catálogo

- [ ] Scroll infinito o «cargar más» en el explorador; actualmente muestra la página inicial completa sin paginación incremental en cliente.
- [ ] Completar accesibilidad: navegación por teclado, foco y anuncios de estados dinámicos.
- [ ] Añadir placeholders de carga difuminada donde falten.

### Carrito y checkout

- [ ] Sincronizar en el servidor las mutaciones realizadas después del login; hoy incrementar, decrementar y eliminar modifican el store local.
- [ ] Resolver la reconciliación cuando el carrito local y el remoto contienen items después del merge inicial.
- [ ] Conectar un proveedor de pagos real.

## Backend

### Pedidos y administración

- [ ] Endpoint y acción para cambiar estados de pedidos desde administración.
- [ ] Permitir cancelación con las reglas de autorización correspondientes.
- [ ] Restaurar stock al cancelar cuando corresponda.

### Auth

- [ ] Recuperación de contraseña por email.
- [ ] Verificación de email al registrarse.
- [ ] Refresh tokens para sesiones persistentes.

### Infraestructura

- [ ] Rate limiting en votaciones y endpoints sensibles.
- [ ] Búsqueda full-text con PostgreSQL o un servicio especializado.
- [ ] Limpieza periódica de carritos abandonados.
- [ ] Logs estructurados para producción.

## Completado

### Diciembre de 2026

- [x] Checkout funcional con validación, creación de orden y confirmación por WhatsApp.
- [x] Historial de pedidos del usuario y tabla administrativa con filtros.
- [x] Creación transaccional de orden, items y decremento de stock.
- [x] Cupones porcentuales y fijos integrados en carrito, checkout y órdenes.
- [x] Dashboard y CRUD administrativo de perfumes, decants, diseñadores, acordes y notas.
- [x] Inventario de insumos con compras, consumos, ajustes, devoluciones, costos y alertas.
- [x] Páginas de descubrimiento por acorde (`/acordes/[slug]`) y nota (`/notas/[id]`).
- [x] Carrito de invitado persistente y merge inicial al autenticarse.
- [x] Reseñas, rating agregado y votos de utilidad.
- [x] Protección de administración con rol `ADMIN`, cookie de sesión y verificación en servidor.
- [x] Uploads con Cloudinary e imágenes derivadas para perfumes, decants y notas.
- [x] Notificaciones push administrativas para nuevas órdenes.
- [x] SEO técnico, Open Graph, JSON-LD, robots y sitemap.
- [x] Vitest, Testing Library y Playwright con PostgreSQL temporal para E2E.

### Julio y agosto de 2026

- [x] Integración de notas, estelas, estaciones y métricas comunitarias.
- [x] Login, registro y Google OAuth.
- [x] Favoritos y selección de tamaños.
- [x] Carrito drawer y endpoints iniciales del carrito.
- [x] Filtros por medida, tipo, género, diseñador y otros atributos del catálogo.
