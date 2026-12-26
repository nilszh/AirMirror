# Umzug der Webseite ins private Repo

Datum: 26-12-2026 06:17:19

## Thema

Der Code der AirMirror-Webseite soll nicht öffentlich sein. Er liegt jetzt im privaten Repo der Hauptseite
(`nilszh/nilszh`, Ordner `sites/airmirror`) und läuft dort weiter in einem eigenen Container.

## Lösung

- Neuer Dienst `airmirror` (Container `airmirror-web`, Port 80) in der `compose.yaml` der Hauptseite. Im NPM bleibt alles gleich.
- Das Kontaktbild liegt nur auf dem Server. Auch nilszh.de zeigt die Kontaktdaten jetzt als Bild, die alte Anschrift ist ersetzt.
- `website/` und der zugehörige CI-Job sind hier entfernt. In der Git-Historie bleibt der alte Stand sichtbar.

## Problem beim Umzug

`airmirror.nilszh.de` zeigte 502: Der alte Container war gestoppt, `update.sh` lief aber noch vor dem Merge.
Ein zweiter Lauf hat den neuen Container gestartet.

## Geänderte Dateien

`website/` (entfernt), `.github/workflows/ci.yml`, `.gitignore`, `README.md`, `CHANGELOG.md`.

## Tests

- CI im privaten Repo bestanden: Seiten, Kontaktbild, Header, Erreichbarkeit über das NPM-Netzwerk.
- Von außen geprüft: alle Seiten von airmirror.nilszh.de und die rechtlichen Seiten von nilszh.de antworten, das Kontaktbild ist richtig.

## Schritte für Nils

1. Erledigt: *Force SSL* für `airmirror.nilszh.de`. Offen: dasselbe im NPM für `nilszh.de`, die Seite antwortet noch ohne HTTPS.
2. Erledigt: NPM-Logs werden nach spätestens 14 Tagen gelöscht. `scripts/clean-npm-logs.sh` läuft jede Nacht um 4:15 Uhr per Cron.
3. Der alte Ordner `AirMirror` auf dem Server kann weg.

## Commits

- `ecaabbf` Webseite entfernt
- `nilszh/nilszh`: `318ae48` (PR 1), `db950be` (PR 3, Logs)
