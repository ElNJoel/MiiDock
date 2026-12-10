# Changelog / Historial de versiones
## 0.9.4
- Native FSDEX export, including legacy palette conversion and CRC16; independent of MiiJS. / Exportación FSDEX nativa con conversión de colores y CRC16.
- Versioned application modules to reduce stale browser caching. / Módulos versionados para evitar caché antigua.

## 0.9.3
- Switch 2 FEDEX / FSDEX support targets MiiJS 3.1.1 or its upstream source.
- Validate 144-byte FEDEX and 104-byte FSDEX exports; verify Switch 2 QR bytes by scanning the generated image.
- Check the real browser bundle before publishing.

## 0.9.2
- Fixed export actions referencing a removed UI element. / Corregida la referencia a un elemento eliminado.
- Persistent download links and export status. / Enlaces de descarga y estado de exportación.
- Deployment creates `.nojekyll`. / El despliegue crea `.nojekyll`.

## 0.9.1

- Load pinned MiiJS browser build automatically if the local copy is missing. / Carga automática de MiiJS si falta la copia local.

## 0.9

- Flat, Switch-inspired layout and shorter interface copy. / Interfaz plana inspirada en Switch y textos más breves.
- Concise bilingual README. / README bilingüe simplificado.


## 0.8 · Bilingual / Bilingüe
- English and Spanish UI, automatic browser-language selection, persistent language selector, no reload. / Interfaz EN/ES, detección automática, selector persistente sin recarga.
- Translated UI messages, export names, appearance fields and app-owned errors. / Traducción de mensajes, opciones de exportación, campos y errores propios.
- English default README and Spanish companion, bilingual credits, updated Pages workflow. / README principal en inglés, versión española, créditos y flujo Pages actualizado.


- 17 automated tests passed; Chromium navigation blocked by environment policy. / 17 pruebas automatizadas correctas; navegación en Chromium bloqueada por el entorno.

## 0.7 · MiiDock
- Identidad propia, icono SVG original y diseño responsive inspirado en Nintendo Switch.
- Tema claro/oscuro persistente, navegación y acceso directo a importación, Mii y exportación.
- Créditos destacados en README y aplicación; archivo de atribuciones independiente.
- Biblioteca con búsqueda y ordenación sin cambiar el formato de respaldo previo.
- Selección múltiple y ZIP local de archivos disponibles, con CRC32 y sin dependencias nuevas.
- Corrección de la actualización de catálogo durante la carga de claves y vista previa al exportar.
- GitHub Actions actualizado para publicar recursos y documentación.
- 13 pruebas automatizadas; hardware WebHID, render remoto y MiiJS real siguen pendientes de verificación.

## 0.6 · Mii & amiibo Studio
- Adaptador opcional MiiJS, QR, formatos entre consolas y biblioteca local.
- Validación de la extensión moderna y exportaciones individuales.

## 0.5 · Web Edition
- Primera web estática con WebHID, Web Crypto y visualización remota.
