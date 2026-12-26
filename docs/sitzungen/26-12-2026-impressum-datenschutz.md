# Impressum und Datenschutz für die Webseite

Datum: 26-12-2026

## Thema

Die Webseite brauchte Impressum und Datenschutzerklärung. Vorgaben von Nils: Die echten Angaben liegen nur auf dem
Server, und die Kontaktdaten erscheinen als Bild, damit einfache Bots sie nicht als Text kopieren.
Außerdem wurden im Demo-Fenster beim Malen und Doppelklicken Uhrzeit und Datum markiert.

## Lösung

- Vier neue Seiten: `/legal/`, `/privacy/`, `/de/impressum/`, `/de/datenschutz/`, im Footer verlinkt.
- Kontaktdaten kommen aus `website/private/contact.png`, erzeugt mit `website/make-contact-image.ps1`.
- Hoster, Log-Dauer und Aufsichtsbehörde kommen aus `website/.env`, nginx setzt sie beim Ausliefern ein.
- `.env` und `private/` ignoriert Git. Fehlt eines davon, startet der Container nicht.
- Demo-Fenster: Textauswahl abgeschaltet (`user-select: none`).

## Geänderte Dateien

`website/` (Seiten, `style.css`, `nginx.conf`, `docker-compose.yml`, `.env.example`, `make-contact-image.ps1`,
`README.md`), `.github/workflows/ci.yml`, `.gitignore`.

## Tests

- CI bestanden, darin die Container-Prüfung: kein Start ohne `.env` oder Bild, alle Seiten antworten, keine Platzhalter übrig.
- Interner Browser: Seiten auf Desktop und Handy; Doppelklick, Dreifachklick und Malen markieren nichts mehr.
- Nicht geprüft: die neuen Seiten auf dem echten Server, die Texte rechtlich.

## Schritte für Nils (nur falls die Seite nicht vorher ins private Repo umzieht)

1. `website/.env` und `website/private/contact.png` vom PC auf den Server kopieren, in denselben Ordner `website/`.
2. Dort `git pull`, dann `docker compose up -d --force-recreate`.
3. Texte im Zweifel rechtlich prüfen lassen. Ein Impressum nur als Bild ist umstritten und für Screenreader nicht lesbar.

## Commits

- `6d4bf5e` Impressum und Datenschutz
- `a22c5ed` Kontaktdaten als Bild
- `40fd05d` Textauswahl im Demo-Fenster abgeschaltet
