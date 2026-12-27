# Abalorios: publicar y actualizar

## Archivos
- `index.html`: la página. `calc.js`: los cálculos. `ejemplo.js`: datos de muestra.
- `config.js`: **lo único que editás una vez** (los 4 enlaces).
- `plantilla/`: las 4 pestañas para Google Sheets. `fotos/`: tus fotos.

Necesitás una cuenta de Google y una de Cloudflare. Para ver la muestra, descomprimí y abrí `index.html`.

## 1. Planilla
1. Creá una hoja de cálculo con 4 pestañas: `objetos`, `combos`, `ajustes`, `secciones`.
2. En cada una: Archivo > Importar > Subir el CSV > "Reemplazar hoja actual".
3. Archivo > Compartir > Publicar en la web > elegí la pestaña > formato CSV > Publicar. Repetí con las 4.
4. Pegá cada enlace en `config.js`, entre las comillas que correspondan.

Lo publicado lo puede **leer** cualquiera: no pongas datos privados. Nadie puede editarlo salvo quienes vos invites.

### Columnas de `objetos`
- `id`: código único. `nombre`, `descripcion` (opcional).
- `categoria`: chico, mediano o grande. `tipo`: comun o especial.
- `precio`: vacío usa la tarifa de `ajustes`; un número la reemplaza.
- `stock`: unidades. `disponible`: si o no. `foto`: nombre exacto del archivo.

En `combos`, `envio_incluido` admite `no`, `dentro` o `dentro,fuera`.

## 2. Fotos
Vertical 4:5 (ej. 1000 × 1250), fondo y luz parecidos, menos de 300 KB.
Nombres sin espacios ni tildes: `lampara-verde-01.jpg`. Guardalas en `fotos/`.

## 3. Publicar
En Cloudflare: Workers & Pages > Create > Pages > subir archivos (Direct Upload), y arrastrá la carpeta `abalorios`. Te da un enlace `.pages.dev`. Los nombres de los botones pueden variar.

## 4. Actualizar
- Precios, objetos, combos, descuentos, envíos, Instagram: **solo la planilla**. Puede tardar unos minutos.
- Ocultar temporalmente: `disponible` = no. Eliminar: borrá la fila.
- Fotos nuevas: copialas a `fotos/`, volvé a subir la carpeta completa a Cloudflare (conservá tu `config.js`) y escribí el nombre en la planilla. Para cambiar una, usá un nombre nuevo.
- Cambiar qué días cuentan como fin de semana requiere editar `descFinde` en `calc.js`.

## Armado de combos
En `combos`, las columnas `chicos`, `medianos` y `grandes` indican cuántos objetos elige el cliente. `especiales`: si o no permite objetos especiales. Si cambiás las cantidades, actualizá también el texto de `incluye`.

## Secciones
Pestaña `secciones`: una fila por sección, en el orden en que se muestran. Para agregar, sumá una fila. Para sacarla de la página (con sus objetos), poné `visible` = no. En `objetos`, la columna `seccion` debe tener el mismo nombre. Si borrás la fila, sus objetos pasan a "Otros".

## Logo
Guardá tu logo como `fotos/logo.png` y volvé a subir la carpeta.

## Imagen de cada combo (opcional)
Agregá una columna `foto` en `combos` con el nombre de una imagen de `fotos/` (ideal: PNG con los objetos recortados y fondo transparente).
