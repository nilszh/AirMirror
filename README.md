<div align="center">

# AirMirror

[![CI](https://github.com/nilszh/AirMirror/actions/workflows/ci.yml/badge.svg)](https://github.com/nilszh/AirMirror/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/nilszh/AirMirror?color=7c8cff&label=release)](https://github.com/nilszh/AirMirror/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/nilszh/AirMirror/total?color=b46cff)](https://github.com/nilszh/AirMirror/releases)
[![Lizenz: GPL-3.0](https://img.shields.io/badge/license-GPL--3.0-5ee0a0)](LICENSE)
![Windows 10 | 11](https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4)
![C++20](https://img.shields.io/badge/C%2B%2B-20-00599c?logo=cplusplus&logoColor=white)

[**Download**](https://github.com/nilszh/AirMirror/releases/latest) ·
[So geht AirPlay auf Windows](#benutzen) ·
[Doku](docs/README.md) ·
[Fehler melden](https://github.com/nilszh/AirMirror/issues/new)

</div>

AirPlay-Empfänger für Windows 10/11: spiegelt iPhone, iPad und Mac in einem Glasfenster auf den PC und spielt
AirPlay-Musik verlustfrei ab. Alle Funktionen sind frei nutzbar, ohne Lizenzschlüssel, Testphase oder Konto.

AirMirror ist eine veränderte Version von [AirGlass 1.0.6](https://github.com/jdkuk/AirGlass) von jdkuk (GPL-3.0) und
steht in keiner Verbindung zu dessen Autor. Die Änderungen stehen im [CHANGELOG](CHANGELOG.md).

## Benutzen

1. AirMirror starten, es läuft im Infobereich neben der Uhr.
2. Auf iPhone oder iPad: **Kontrollzentrum → Bildschirmsynchronisierung** und den PC auswählen.
3. Musik: in der App auf **AirPlay** tippen und den PC auswählen.

PC und Gerät müssen im selben Netzwerk sein, und die Firewall muss AirMirror durchlassen.

## Tasten im Fenster

| Taste | Funktion |
|---|---|
| Ziehen / Rand ziehen / Mausrad | verschieben / Größe ändern / zoomen |
| `F`, `F11`, Doppelklick | Vollbild (`Esc` beendet) |
| `T` oder `P` | immer im Vordergrund |
| `S` | Screenshot nach Bilder\AirMirror und in die Zwischenablage |
| `R` | Aufnahme mit Ton nach Videos\AirMirror starten / stoppen |
| `O` | OBS-Modus (grüner Hintergrund) |
| `Z`, dann ziehen, oder `Strg`+Ziehen | in einen Bereich zoomen |
| `D` | zeichnen (Stift, Pfeil, Marker, Radierer) |
| `Leertaste`, `Strg`+Pfeile | Wiedergabe, Titel und Lautstärke am Gerät |
| `Tab` | bei zwei Geräten zum anderen Fenster wechseln |

Im Tray-Menü gibt es außerdem: PC umbenennen, vor neuen Geräten fragen, Code verlangen, Autostart.

## Bauen

```powershell
powershell -ExecutionPolicy Bypass -File tools\fetch-deps.ps1
python build.py
powershell -ExecutionPolicy Bypass -File deploy.ps1
```

Benötigt Python 3, siehe [Building](docs/building.md). Weitere Doku (englisch): [docs](docs/README.md).

## Lizenz

[GPL-3.0](LICENSE). Wer AirMirror weitergibt, muss den Quellcode mitgeben. Enthaltene Komponenten:
[THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md). AirPlay, iPhone, iPad und Mac sind Marken von Apple Inc.; AirMirror
gehört nicht zu Apple.
