# Privacy

AirMirror is designed to keep everything on your PC and your local network.

| Data | Where it goes |
|---|---|
| Screen Mirroring video and audio | Your local network only (device → PC). Never uploaded, and only stored when you record, to Videos\AirMirror. |
| AirPlay music, track info, artwork | Local network only. The current artwork is cached in `%LOCALAPPDATA%\AirMirror` and replaced by the next track. |
| Your device's name and model | Shown in the window and written to the local log file. |
| Allowed and blocked devices | Their AirPlay device ids and names, in `config.ini` on this PC only. |
| Receiver identity (device ID, Ed25519 key) | Generated on first run and stored in `config.ini`. Never leaves the PC except in the AirPlay handshake on your network. |

AirMirror never contacts the internet. There's **no** telemetry, analytics, crash reporting, update ping or account.

Logs (`%LOCALAPPDATA%\AirMirror\airmirror.log`) stay on your PC. They're only shared if you attach them to a bug report
yourself. Read them first: they contain your device names and local IP addresses.
