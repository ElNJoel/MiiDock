<p align="center"><img src="assets/mark.svg" width="88" alt="MiiDock"></p>

# MiiDock · v0.8

**Your Miis. Beyond consoles.**

**English** · [Español](README.es.md) · [Credits](CREDITS.md) · [Changelog](CHANGELOG.md)

A Switch-inspired browser toolkit for reading amiibo via Joy-Con, extracting and rendering Miis, converting console formats, generating QR codes, and managing a local Mii collection. Powered by optional MiiJS integration and inspired by InfiniMii.

## Acknowledgements

Special thanks to **Stewared and all InfiniMii and MiiJS contributors**. [InfiniMii](https://github.com/Stewared/InfiniMii) directly inspired the collection, import, conversion and export features. [MiiJS](https://github.com/Stewared/MiiJS) provides the optional cross-console conversion, QR and alternate extraction engine. These capabilities are not an original MiiDock engine. Visit [InfiniMii](https://infinimii.com/) and the original repositories to support their work.

MiiDock is an independent browser interface focused on Joy-Con, WebHID and local files. It does not reproduce InfiniMii's backend or claim affiliation. See [CREDITS.md](CREDITS.md) for contributors and third-party licenses.

## Features

- English and Spanish interface; detects the browser's primary language (English fallback). Switch EN/ES without reloading or losing the current Mii, and remember the choice locally.
- Switch-inspired responsive light/dark interface with an original SVG logo.
- Experimental read-only NFC via WebHID with a right Joy-Con or compatible Pro Controller; import existing 532/540-byte NTAG215 dumps.
- Local Web Crypto decryption with verification of both HMACs using your own compatible 160-byte key file. Optional MiiJS extraction without selecting a key file; this alternate route is **not HMAC-verified by MiiDock**.
- Figure metadata and images from AmiiboAPI using only the public figure ID.
- Render the Mii's actual 46 appearance parameters, including modern colors and glasses if the extension CRC32 matches. Full body or face, rotation and expression; optional Nintendo Mii Studio remote rendering, not a pixel-perfect Switch replica.
- Save original BIN, figure ID and JSON metadata, FFSD (96 B), FFCD (92 B), FSDEX (104 B when present), MNMS (46 B), Studio hex code, nickname, settings, game data and decrypted internal dump when available. Select multiple files or download a local ZIP.
- Store up to 250 Miis in a private local library, search, sort, open, download, delete and import/export JSON backups. The library retains the existing storage schema; no accounts or cross-device sync.
- Optional MiiJS formats: CharInfo, NFSD, NFCD, FEDEX, CFSD, CFCD, CFED, FFSD, FFCD, FFED, RSD, RCD, NSD, NCD, MNMS, EMNMS and FSDEX; QR PNG for 3DS, Wii U or Switch 2 as supported by the installed engine; JSON and Switch instructions. Older formats and normalization may lose console-specific or modern features. Keep originals.

## Deploy to GitHub Pages

1. Create a public repository named `miidock`.
2. Extract the release ZIP and upload **all files and directories**, including `.github/workflows/pages.yml`, `.nojekyll` and `tests/`, to the root of `main`.
3. Go to Settings → Pages → Build and deployment → Source → **GitHub Actions**. Open Actions → **Deploy MiiDock** → Run workflow. It runs the tests and prepares the static website with the pinned `miijs@3.1.0` browser distribution.
4. Open `https://YOUR-USERNAME.github.io/miidock/` after deployment.

For a deployment without MiiJS, choose Deploy from a branch → main → / (root). Native reading, own-key decryption, native exports and local library do not require MiiJS. See [vendor/README.md](vendor/README.md) for manual installation. The optional distribution may contain cryptographic material published by its authors; a software license does not necessarily cover redistribution of that material. Review its notices before deployment or omit MiiJS and use your local keys. No personal dumps, real key files or Nintendo fonts are included in this release.

## Use

Pair the right Joy-Con via Bluetooth, close Steam/BetterJoy/emulators, open desktop Chrome or Edge over HTTPS, then choose Connect Joy-Con and Read amiibo. Browser hardware support remains experimental. If unavailable, import a BIN from the desktop dumper. Alternatively import an existing Mii file. Choose My Mii to decrypt, view or save it; choose Export data for specific files, conversions or QR codes. MiiJS is required for conversions and non-native import formats, including QR images.

The verified route respects the owner registration flag and checks the CRC32 of the modern extension. If it does not match, the base Ver3 record is retained. The MiiJS route does not enable decrypted game/settings exports or promise verified modern extension data.

## Privacy and rendering

BIN files and keys stay in browser memory. Remembering keys is opt-in and stores them unencrypted in localStorage; do not enable on shared devices. AmiiboAPI receives the public figure ID only. Nintendo Mii Studio receives visual parameters only after you allow rendering, not the name, UID, BIN or keys. Saving the PNG depends on provider CORS; if needed, open the image and save from the browser. Catalog metadata and renderer responses may be in their provider's language. The library stores normalized Mii bytes, not BIN files or keys. Clearing browser site data removes the collection, so make backups first. MiiDock does not write to physical amiibo.

## Testing and limitations

Run `node --test tests/*.test.mjs` with Node.js 22. All 17 automated tests passed. The Chromium navigation attempt was blocked by environment policy, so live browser switching has not yet been verified. The suite covers synthetic crypto and tamper rejection, CRC8/CRC32, modern extensions, Studio conversion, simulated WebHID, backups, mocked MiiJS adapter, ZIP integrity, library filtering and localization. Previous real-dump tests verified both HMACs and the exact 104-byte Mii extraction. No personal data is included in the repository. Physical WebHID, the real MiiJS bundle, remote renderer and actual GitHub Pages deployment still need end-to-end verification. External APIs and dependency messages may remain in their original language. See the changelog for release-specific details.

## Technical references

- [InfiniMii](https://github.com/Stewared/InfiniMii) — Stewared and contributors, GPL-3.0; functional inspiration. No pages or backend copied.
- [MiiJS](https://github.com/Stewared/MiiJS) — optional engine; ISC declared by npm 3.1.0. Preserve its distribution notices.
- [amiitool](https://github.com/socram8888/amiitool) — key derivation/decryption reference; [notice](AMIITOOL_NOTICE.txt).
- [CTCaer Joy-Con NFC](https://gist.github.com/CTCaer/69ce224521d1ee4b153b250d9cbbb6a9), [3dbrew Mii](https://3dbrew.org/wiki/Mii), [Arian Kordi Studio documentation](https://gist.github.com/ariankordi/e6e66b8b03b1424d6e4e489fd9dd83bf), [AmiiboAPI](https://www.amiiboapi.org/), [WebHID](https://developer.mozilla.org/en-US/docs/Web/API/HID/requestDevice).

Nintendo, Switch, Mii and amiibo are trademarks of their respective owners. This is an unofficial independent project. The original MiiDock code's license is not yet selected; the owner should select one before publishing it as free software. Existing third-party notices remain intact. No proprietary fonts or firmware models are distributed.
