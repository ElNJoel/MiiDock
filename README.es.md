# MiiDock

[English](README.md)

Lector de amiibo y gestor de Miis para el navegador, inspirado en la interfaz de Nintendo Switch.

- Lee amiibo con un Joy-Con derecho o Pro Controller mediante WebHID (experimental), o importa un BIN.
- Extrae el Mii propietario, visualízalo con Mii Studio y guarda una colección local.
- Exporta datos del amiibo, formatos Mii, PNG y códigos QR; las conversiones avanzadas usan MiiJS.
- Inglés y español, temas claro y oscuro.

WebHID requiere un navegador de escritorio compatible y un contexto seguro. El descifrado nativo requiere un archivo de claves de 160 bytes; MiiJS ofrece una alternativa de extracción. El renderizado utiliza Nintendo Mii Studio de forma remota; la colección permanece en el navegador. Los formatos antiguos pueden perder rasgos.

Si falta la copia local de MiiJS, la aplicación carga la versión de navegador 3.1.0 desde jsDelivr o UNPKG. Esto ejecuta código de terceros en la página; la aplicación no sube archivos BIN ni claves a esas CDN.

## Créditos

Gracias especialmente a **Stewared y a los colaboradores de [InfiniMii](https://github.com/Stewared/InfiniMii) y [MiiJS](https://github.com/Stewared/MiiJS)**. InfiniMii inspiró las funciones de gestión y exportación de Miis; MiiJS proporciona el motor opcional de conversión, QR y extracción.

Gracias también a [amiitool](https://github.com/socram8888/amiitool), [CTCaer](https://gist.github.com/CTCaer/69ce224521d1ee4b153b250d9cbbb6a9), [AmiiboAPI](https://www.amiiboapi.org/), 3dbrew y ariankordi. Consulta [CREDITS.es.md](CREDITS.es.md) para las atribuciones y avisos de licencia.

Proyecto no oficial. Sin afiliación con Nintendo.
