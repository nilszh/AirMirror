<div align="center">

# AirMirror

[![CI](https://github.com/nilszh/AirMirror/actions/workflows/ci.yml/badge.svg)](https://github.com/nilszh/AirMirror/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/nilszh/AirMirror?color=7c8cff&label=release)](https://github.com/nilszh/AirMirror/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/nilszh/AirMirror/total?color=b46cff)](https://github.com/nilszh/AirMirror/releases)
[![License: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-5ee0a0)](LICENSE)
![Windows 10 | 11](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4)
![C++20](https://img.shields.io/badge/C%2B%2B-20-00599c?logo=cplusplus&logoColor=white)

[**Download**](https://github.com/nilszh/AirMirror/releases/latest) ·
[How to AirPlay to Windows](#get-started) ·
[Docs](docs/README.md) ·
[Report a bug](https://github.com/nilszh/AirMirror/issues/new)

</div>

AirPlay receiver for Windows 10 and 11: mirrors iPhone, iPad and Mac to the PC in a glass window and plays AirPlay music
losslessly. Every feature is free, with no license key, trial or account.

## Get started

1. Start AirMirror. It runs in the system tray, next to the clock.
2. On the iPhone or iPad, open **Control Center → Screen Mirroring** and choose the PC.
3. For music, tap **AirPlay** in the app and choose the PC.

The PC and the device must be on the same network, and the firewall must let AirMirror through.

## Window keys

| Key | What it does |
|---|---|
| Drag / drag an edge / mouse wheel | move / resize / zoom |
| `F`, `F11`, double-click | full screen (`Esc` leaves) |
| `T` or `P` | keep on top |
| `S` | screenshot to Pictures\AirMirror and the clipboard |
| `R` | start / stop recording with sound to Videos\AirMirror |
| `O` | OBS mode (green background) |
| `Z` then drag, or `Ctrl`+drag | zoom into a region |
| `D` | draw (pen, arrow, highlighter, eraser) |
| `Space`, `Ctrl`+arrows | play / pause, tracks and volume on the device |
| `Tab` | with two devices: go to the other window |

The tray menu also has: rename this PC, ask before new devices connect, require a code, start with Windows.

## Build

```powershell
powershell -ExecutionPolicy Bypass -File tools\fetch-deps.ps1
python build.py
powershell -ExecutionPolicy Bypass -File deploy.ps1
```

Needs Python 3, see [Building](docs/building.md). More in the [docs](docs/README.md). The website and its Docker setup are
in [website](website/README.md).

## License

[GPL-3.0](LICENSE). Anyone who passes AirMirror on must include the source code. Included components:
[THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md). AirPlay, iPhone, iPad and Mac are trademarks of Apple Inc. AirMirror is not
affiliated with Apple.
