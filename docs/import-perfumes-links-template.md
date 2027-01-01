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
https://www.fragrantica.com/perfume/Afnan/9-PM-Night-Out-123313.html | 39.98
https://www.fragrantica.com/perfume/Lattafa-Perfumes/Yara-Moi-80722.html | 19.98
https://www.fragrantica.com/perfume/Lattafa-Perfumes/Yara-Elixir-117615.html | 29.98
```
