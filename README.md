# MiiDock

[Español](README.es.md)

A browser-based amiibo reader and Mii manager, inspired by the Nintendo Switch interface.

- Read amiibo with a right Joy-Con or Pro Controller via WebHID (experimental), or import a BIN.
- Extract owner Miis, preview them with Mii Studio and save a local collection.
- Export amiibo data, Mii formats, PNGs and QR codes; advanced conversions use MiiJS.
- English and Spanish, light and dark themes.

WebHID requires a compatible desktop browser and a secure context. Native decryption requires a 160-byte key file; MiiJS provides an alternative extraction method. Rendering uses Nintendo Mii Studio remotely; the collection stays in the browser. Older formats may lose features.

If the local MiiJS bundle is absent, the app loads the pinned browser build (3.1.0) from jsDelivr or UNPKG. This runs third-party code in the page; the app does not upload BIN files or keys to those CDNs.

## Credits

Special thanks to **Stewared and the contributors to [InfiniMii](https://github.com/Stewared/InfiniMii) and [MiiJS](https://github.com/Stewared/MiiJS)**. InfiniMii inspired the Mii management and export features; MiiJS supplies the optional conversion, QR and extraction engine.

Thanks also to [amiitool](https://github.com/socram8888/amiitool), [CTCaer](https://gist.github.com/CTCaer/69ce224521d1ee4b153b250d9cbbb6a9), [AmiiboAPI](https://www.amiiboapi.org/), 3dbrew and ariankordi. See [CREDITS.md](CREDITS.md) for attribution and license notices.

Unofficial project. Not affiliated with Nintendo.
