# Plantilla para importar perfumes por lote

Copia el siguiente bloque, sustituye los ejemplos por tus enlaces y envíalo. El precio es opcional; si no lo indicas, se usará `price: 0`.

```text
Importa este lote de perfumes.

Para cada enlace:
- Obtén los datos verificables de Fragrantica.
- Crea un JSON individual en prisma/data/.
- Usa stock: 0 y el precio indicado junto al enlace.
- Si no indiqué precio, usa price: 0.
- Descarga la imagen mediante sourceUrl.

Antes de importar, valida todos los JSON. Después ejecuta el importador para todo el lote y dame un resumen de creados, actualizados y errores.

Enlaces:
https://www.fragrantica.com/perfume/Rasasi/Hawas-Elixir-110808.html | 29.98
https://www.fragrantica.com/perfume/Lattafa-Perfumes/Asad-Elixir-117616.html| 27.98
https://www.fragrantica.com/perfume/Lattafa-Perfumes/Asad-Bourbon-101124.html | 25.98
```
