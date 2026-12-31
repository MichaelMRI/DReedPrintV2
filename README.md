# DreeD Print Website (HTML, CSS, React, kein Build nötig)
1. `python bilder_laden.py` ausführen (vor dem Kündigen von Wix!).
2. AGB und Widerruf in `texte/` einfügen.
3. EmailJS-Werte in `js/config.js` eintragen.
4. Alles (nicht die ZIP) ins Repository hochladen, dann Settings → Pages → Deploy from a branch → main / (root).

Ordner: `css/` Design, `js/` React-Code und Konfiguration, `images/` Bilder, `texte/` Rechtstexte.
Lokal testen: `python -m http.server`, dann http://localhost:8000

## EmailJS
Template-Variablen: {{vorname}} {{nachname}} {{email}} {{telefon}} {{beruf}} {{betreff}} {{nachricht}}; Reply To: {{email}}

Offen: Widerrufsformular-PDF liegt noch bei Wix (Link in js/app.js).
