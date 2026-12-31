# Estrategia SEO de Aura

## Objetivo

Hacer que el catálogo, los perfumes y los artículos sean rastreables, indexables y comprensibles para buscadores, manteniendo las interacciones del ecommerce en el cliente.

## Arquitectura de datos

Aura usa una arquitectura híbrida:

- Server Components y funciones de `actions.ts` para el contenido público inicial.
- Componentes cliente para búsqueda, favoritos, selector de tamaño, carrito, votos y reseñas interactivas.
- React Query para datos privados, mutaciones y actualizaciones posteriores a la carga inicial.

Las páginas públicas no dependen de una petición HTTP del navegador para mostrar su contenido principal. Los datos se consultan en el servidor y se pasan como props serializables a los componentes interactivos.

## Configuración

Definir la URL pública del sitio en cada entorno:

```env
SITE_URL="https://www.ejemplo.com"
```

`SITE_URL` se utiliza para canonicals, Open Graph, JSON-LD, `robots.txt` y `sitemap.xml`. En desarrollo se utiliza `http://localhost:3000` como valor alternativo.

La moneda predeterminada para mostrar precios y `Offer.priceCurrency` es USD con locale `es-ES`.

## SEO técnico implementado

### Contenido renderizado en servidor

- [x] Inicio: perfumes, banners, marcas, vibras y artículos presentes en el HTML inicial.
- [x] Explorador: resultados presentes en el HTML inicial.
- [x] Blog: listado y artículos presentes en el HTML inicial.
- [x] Perfumes: ficha y productos relacionados presentes en el HTML inicial.
- [x] Descubrimiento: resultados por acordes y notas presentes en el HTML inicial.

### Metadatos

- [x] `metadataBase`, título predeterminado y plantilla `%s | Aura`.
- [x] Descripciones específicas por página.
- [x] `generateMetadata()` para perfumes, artículos, acordes y notas.
- [x] Canonicals absolutos.
- [x] Open Graph y Twitter Cards.
- [x] Imágenes sociales generadas para el sitio, cada perfume y cada artículo.
- [x] Respuesta HTTP 404 para perfumes y artículos inexistentes.

### Rastreo e indexación

- [x] `src/app/robots.ts` con la URL del sitemap.
- [x] `src/app/sitemap.ts` con inicio, explorador, blog, perfumes y artículos.
- [x] `lastModified` basado en `updatedAt` cuando está disponible.
- [x] `noindex` en administración, autenticación, checkout, cuenta, favoritos y pedidos.
- [x] `noindex, follow` en `/acordes/[slug]` y `/notas/[id]`: son páginas de descubrimiento interno, todavía no páginas editoriales indexables.
- [x] Búsquedas internas y filtros no editoriales fuera del índice.

### Datos estructurados

- [x] `Organization` y `WebSite` en el layout principal.
- [x] `Product` y `Offer` en las fichas.
- [x] `AggregateRating` solamente cuando existen reseñas.
- [x] `BreadcrumbList` en fichas y artículos.
- [x] `BlogPosting` en artículos.
- [x] Precio, moneda y disponibilidad coherentes con el contenido visible.

El componente `JsonLd` escapa `<` como `\u003c` antes de insertar los datos en el documento.

## Semántica y enlazado interno

- [x] Un `h1` descriptivo por página pública principal.
- [x] `h2` para secciones y `h3` para nombres de productos.
- [x] Precios marcados como texto, no como encabezados.
- [x] Textos alternativos con nombre y marca del perfume.
- [x] Breadcrumbs visibles en las páginas de detalle.
- [x] Enlaces a perfumes similares, acordes, notas y artículos.
- [ ] Páginas editoriales de marcas, géneros y acordes para ampliar el enlazado interno indexable.

## Rendimiento y calidad de datos implementados

- Consultas ligeras para las tarjetas del catálogo.
- Consultas independientes ejecutadas en paralelo.
- Inicio revalidado cada 5 minutos y sitemap cada hora.
- Precio y stock obtenidos dinámicamente en las fichas.
- Imagen principal de la ficha priorizada y con `sizes`.
- “Novedades” ordenado por fecha de creación.
- “Similares” excluye el perfume actual y relaciona por marca, tipo, género y acordes.
- “Más vendidos” usa cantidades de pedidos no cancelados y completa la selección con productos destacados cuando hace falta.

Como mejora futura se puede añadir invalidación inmediata por etiquetas al crear o editar contenido.

## Contenido comercial pendiente

La base técnica permite indexar el catálogo, pero el crecimiento orgánico también necesita páginas editoriales con intención de búsqueda propia:

- `/perfumes/hombre`, `/perfumes/mujer` y `/perfumes/unisex`.
- `/marcas/[slug]` con descripción de la maison y sus productos.
- Versiones editoriales de acordes y notas con contenido útil; las rutas actuales de descubrimiento permanecen `noindex, follow` hasta definir esa estrategia.
- Guías de compra, notas olfativas, duración, ocasiones y comparativas.

Cada página indexable necesita título, descripción, texto útil, canonical y enlazado interno. Las combinaciones arbitrarias de filtros deben permanecer fuera del índice.

## Verificación técnica

Ejecutar después de cambios que afecten SEO:

```bash
pnpm test:run
pnpm lint
pnpm build
```

Con una base local y el servidor en ejecución, comprobar:

- HTML inicial con productos, artículos, encabezados y canonicals.
- HTTP 200 en inicio, fichas y artículos existentes; HTTP 404 en slugs inexistentes.
- `robots.txt`, sitemap e imágenes Open Graph.
- JSON-LD de perfume y artículo como JSON válido.
- `noindex` en búsqueda, checkout, acordes y notas.

Los resultados y cantidades dependen de los datos del entorno; no se fijan aquí como cifras permanentes.

## Verificación al publicar

1. Configurar `SITE_URL` con el dominio definitivo.
2. Confirmar moneda, precios, disponibilidad y datos comerciales.
3. Revisar que el entorno de producción permita el rastreo.
4. Validar JSON-LD con [Rich Results Test](https://search.google.com/test/rich-results) y [Schema Markup Validator](https://validator.schema.org/).
5. Revisar Core Web Vitals con PageSpeed Insights.
6. Registrar el dominio en Google Search Console y enviar el sitemap.
7. Medir impresiones, clics, páginas indexadas y consultas por categoría.
