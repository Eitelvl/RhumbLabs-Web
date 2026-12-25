# Aris en Rhumb Labs

La ficha está en `/aris`. Utiliza el mismo catálogo, navegación y traducciones que las demás páginas de producto. Las tres páginas legales están en el Centro Legal y se generan también como HTML bilingüe con `npm run build:static-legal`.

## Publicar una versión para Mac

1. Genera el `.dmg` de Aris, fírmalo con **Developer ID Application** y completa la notarización de Apple. Adjunta el ticket y valida el archivo final con `xcrun stapler validate /ruta/Aris-VERSION.dmg`. Prueba la descarga y apertura en otro Mac con chip Apple.
2. Sube el archivo a Vercel Blob con acceso público o al alojamiento aprobado para la descarga. Usa un nombre que incluya la versión. Conserva la URL HTTPS directa cuyo nombre de archivo termine en `.dmg`.
3. Actualiza `VITE_ARIS_DOWNLOAD_URL` en el entorno de Vercel que corresponda y vuelve a desplegar para que Vite incorpore el valor. Actualiza la versión y los requisitos de la ficha cuando cambien.
4. Comprueba el enlace desde los dos botones de descarga de `/aris`. Con la variable vacía, la ficha muestra «Muy pronto» y ofrece el correo de soporte. El enlace de Windows abre una consulta al mismo correo.

Antes del lanzamiento quedan por confirmar la RAM mínima, la disponibilidad del instalador notarizado y el alojamiento final. Los documentos legales requieren revisión de un abogado.

## Capturas de la página

Las capturas de Aris están en \`/images/aris/screenshots/en/\`, dentro de \`public\`. La página usa las mismas 16 imágenes en ambos idiomas, con textos alternativos traducidos. Las dos variantes de cada vista son claro y oscuro.

Para la actualización de diciembre, la fuente es la raíz de \`Productos/Aris/Imagenes\` en OneDrive. Copia los 16 WebP de la raíz, verifica que sean idénticos byte por byte y ejecuta \`npm run check:assets\`.

Los scripts de \`scripts/aris-screenshots/\` corresponden a la interfaz de noviembre. Deben actualizarse para la interfaz y la API actuales antes de volver a usarlos.
