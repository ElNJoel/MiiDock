<p align="center"><img src="assets/mark.svg" width="88" alt="MiiDock"></p>

# MiiDock · v0.8

**Tus Miis. Más allá de las consolas.**

[English](README.md) · **Español**

Interfaz EN/ES: detecta el idioma del navegador (inglés como alternativa), permite cambiarlo sin recargar y recuerda la elección.

[InfiniMii](https://github.com/Stewared/InfiniMii) · [MiiJS](https://github.com/Stewared/MiiJS) · [Créditos completos](CREDITS.md) · [Cambios](CHANGELOG.md)

## Reconocimiento al trabajo original

Un agradecimiento especial a **Stewared y a todos los colaboradores de InfiniMii y MiiJS**. InfiniMii es la inspiración directa para la colección de Miis y las opciones de importación, conversión y exportación. MiiJS es el motor opcional que hace posibles las conversiones multiplataforma, los QR y la extracción alternativa de Miis. Esas capacidades no son un motor original de MiiDock. Visita [InfiniMii](https://infinimii.com/) y los repositorios originales para conocer y apoyar su trabajo.

MiiDock desarrolla una interfaz independiente centrada en Joy-Con, WebHID y archivos locales; no reproduce el backend ni pretende sustituir o hacerse pasar por InfiniMii. Consulta [CREDITS.es.md](CREDITS.es.md) para las atribuciones y licencias de terceros.

## Qué es MiiDock

Web estática independiente, inspirada en el menú de Nintendo Switch. Funciona en el navegador; no utiliza Python, MongoDB ni un backend propio. Mantiene la lectura NFC de solo lectura y la importación de BIN. No es una copia de InfiniMii ni una aplicación oficial.

## Publicar en GitHub Pages

1. Crea un repositorio público `miidock`.
2. Descomprime el ZIP y sube **todos los archivos y carpetas**, incluidos `.github/workflows/pages.yml`, `.nojekyll` y `tests/`, a la raíz de la rama `main`.
3. Settings → Pages → Build and deployment → Source: **GitHub Actions**. Abre Actions → Deploy MiiDock → Run workflow. La acción ejecuta los tests y prepara el sitio con el paquete de navegador `miijs@3.1.0` desde npm; no instala un servidor en producción.
4. Cuando finalice, abre `https://TU-USUARIO.github.io/miidock/`.

Alternativa sin MiiJS: Settings → Pages → Deploy from a branch → main → / (root). La lectura, descifrado con tus claves, exportaciones nativas y biblioteca local no necesitan MiiJS. Para activar la conversión en ese modo, consulta `vendor/README.md`. No hay claves reales, volcados personales ni fuentes de Nintendo incluidos en este ZIP. El paquete externo MiiJS puede contener material criptográfico publicado por sus autores; su licencia de software no implica necesariamente permiso de redistribución de ese material. Revisa sus avisos antes de publicar; puedes omitir MiiJS y emplear claves locales.

## Lectura y descifrado

- Empareja el Joy-Con derecho por Bluetooth, cierra Steam/BetterJoy/emuladores, usa Chrome o Edge de escritorio en HTTPS, pulsa Conectar Joy-Con, selecciona el mando y pulsa Leer amiibo. WebHID es experimental, no se ha probado con hardware físico en navegador. Si falla, importa el BIN extraído con la aplicación de escritorio v0.3.
- Importación de volcados NTAG215 de 532/540 bytes. AmiiboAPI recibe solo el identificador de figura para obtener nombre e imagen. Puedes desactivar la consulta.
- Descifrado local Web Crypto: importa `key_retail.bin` compatible (160 bytes) y se verifican los dos HMAC. Puedes recordar las claves opcionalmente en localStorage sin cifrar, para no tener que seleccionarlas cada vez. No uses esa opción en un equipo compartido.
- Mi Mii → Extraer con MiiJS: alternativa sin seleccionar archivo de claves si está instalado el motor opcional. Usa su API `extractMiiFromAmiibo`. La implementación de referencia recalcula HMAC pero no necesariamente los compara con el original; esta ruta se identifica como **no verificada**, no se habilitan datos de juego ni ajustes descifrados. Para validación y extensión exacta usa la ruta de claves propias.
- La extensión moderna de 8 bytes se extrae solo si el CRC32 del área de ajustes del Mii coincide. Si no coincide, se conserva el Ver3 de 96 bytes. Se respeta el indicador de propietario registrado en la ruta verificada.

## Visualización

Mii Studio utiliza los 46 parámetros reales de apariencia, con la extensión de colores y gafas cuando existe. Se solicita una imagen al servicio de Nintendo solo con autorización. No se envía el nombre, el UID, las claves o el BIN. Cuerpo/rostro, giro y expresión configurables. Guardar imagen PNG usa descarga directa si el proveedor admite CORS; si no, el enlace permite abrir y guardar la imagen. Sin avatar inventado. El modelo de Mii Studio no garantiza equivalencia píxel a píxel con Switch: iluminación, pose y cuerpo pueden variar. No se incluyen modelos de firmware ni la fuente propietaria UD Shin Go NT. La interfaz usa Yu Gothic UI/Noto Sans/Segoe UI.

## Guardado y exportaciones

La nueva interfaz ofrece búsqueda por nombre, orden alfabético o reciente, contador de resultados, selección de todos los archivos disponibles y descarga de la selección en un único ZIP sin dependencias. Conserva el esquema de almacenamiento de la v0.6, de modo que la colección existente se mantiene si se publica en el mismo origen y navegador. El tema claro/oscuro se recuerda localmente.


- Original BIN, ID, ficha AmiiboAPI JSON, FFSD (96 B), FFCD (92 B), FSDEX (104 B, si presente), MNMS (46 B), código Studio hexadecimal, apodo, ajustes, datos del juego y volcado interno descifrado (según disponibilidad). FSDEX conserva los colores modernos; FFSD/FFCD no.
- Mis Miis: almacenamiento local de hasta 250 Miis, conserva los bytes exactos de cada Mii normalizado, sin almacenar el BIN ni las claves en la biblioteca. Abrir, descargar, eliminar, respaldo JSON e importación del respaldo. No sincroniza entre dispositivos ni crea una cuenta.
- MiiJS opcional: formatos CharInfo, NFSD, NFCD, FEDEX, CFSD, CFCD, CFED, FFSD, FFCD, FFED, RSD, RCD, NSD, NCD, MNMS, EMNMS y FSDEX; solo si el motor instalado ofrece el formato. Exportación JSON, QR para 3DS/Wii U/Switch 2 según compatibilidad, instrucciones para Switch. Importación de archivos de otras consolas y QR mediante conversión a Ver3/FSDEX; guarda tu original porque la normalización puede perder datos específicos de juegos. No se implementan perfiles LTD ni se inventan datos de Tomodachi Life. Las conversiones a consolas anteriores pueden perder detalles modernos. No se modifica el amiibo físico ni se incluye la función de insertar Miis en él.

## Pruebas y límites

`node --test tests/*.test.mjs` (Node.js 22). 17 pruebas superadas (incluye ZIP, CRC de ZIP, nombres de entrada seguros y filtro/orden de biblioteca): descifrado de prueba y rechazo de alteraciones, CRC8, CRC32, extensión moderna, conversión Studio de referencia, WebHID simulado, respaldo de biblioteca y adaptador de MiiJS con un motor simulado. Se verificó con un volcado real (no incluido) que ambos HMAC y el CRC32 son correctos, y que la extracción devuelve el Mii de 104 bytes exactamente. La v0.8 añade cuatro pruebas de idioma y mantiene las 13 anteriores. En la versión anterior no fue posible descargar MiiJS (red bloqueada), desplegar GitHub Actions, navegar a localhost en Chromium (ERR_BLOCKED_BY_ADMINISTRATOR), comprobar el render remoto ni probar WebHID con un mando. En la v0.8 Chromium volvió a bloquear la navegación de prueba; los mensajes de proveedores externos pueden permanecer en su idioma original. Las opciones MiiJS son una integración con API documentada, no una prueba de extremo a extremo con la dependencia real.

## Referencias técnicas

- [InfiniMii](https://github.com/Stewared/InfiniMii), Stewared y colaboradores (GPL-3.0): referencia de funciones de biblioteca y exportación. No se han copiado sus páginas o backend.
- [MiiJS](https://github.com/Stewared/MiiJS) (licencia ISC declarada en package.json): motor opcional de conversión/QR/extracción, documentación de API y validación CRC de extensión. Respeta los avisos de la distribución que instales.
- [amiitool](https://github.com/socram8888/amiitool): referencia para descifrado, ver AMIITOOL_NOTICE.txt.
- [Joy-Con NFC](https://gist.github.com/CTCaer/69ce224521d1ee4b153b250d9cbbb6a9), [Mii Ver3](https://3dbrew.org/wiki/Mii), [Mii Studio](https://gist.github.com/ariankordi/e6e66b8b03b1424d6e4e489fd9dd83bf), [AmiiboAPI](https://www.amiiboapi.org/), [WebHID](https://developer.mozilla.org/en-US/docs/Web/API/HID/requestDevice).

Nintendo, Switch, Mii y amiibo son marcas de sus respectivos titulares. Proyecto independiente sin afiliación oficial.

## Licencia del código propio

El titular del nuevo proyecto debe elegir y añadir una licencia antes de publicarlo como software libre. Los avisos y licencias de terceros se conservan; esta entrega no cambia ni relicencia el trabajo ajeno. No se incluyen claves reales, archivos personales ni tipografías propietarias.
