# 8.2 Barrierefreiheit optimieren und nachweisen (Zooh!)

Stand: 14.12.2026 (Teil 1 und der Code aus Teil 2). Basis: Accessibility-Protokoll 8.1 (Version 3, 07.12.2026). Vorher-Stand: Git-Tag `vorher` (Commit a3b26ad).

## 1. Priorisierte Befundliste

Schweregrad: Protokoll «hoch» = 3, «mittel» = 2, «tief» = 1. Kein Befund ist Blocker (4). Aufwand: S eine Zeile, M eine Komponente, L mehrere Screens. Regel: hoher Schweregrad zuerst, kleiner Aufwand zuerst.

| Reihenfolge | Nr. | Befund | Schweregrad | Aufwand | Status |
|---|---|---|---|---|---|
| 1 | 24 | Gruppenbesuch: deaktivierter Button ohne Begründung | 3 | S | umgesetzt |
| 2 | 14 | QR-Code ohne Rolle/Alternativtext | 3 | M | umgesetzt (Ticketnummer/Hilfetext offen, s. unten) |
| 3 | 28 | «Ticket zeigen»: Meldung nicht angesagt | 3 | M | umgesetzt |
| 4 | 3 | Rahmen der Felder nur 2.68:1 | 2 | S | umgesetzt |
| 5 | 30 | Total ohne Live Region | 2 | S | umgesetzt |
| 6 | 15 | Karte/Foto ohne Alternativtext | 2 | M | umgesetzt |
| 7 | 29 | «Route starten»: Meldung nicht angesagt | 2 | M | entfällt in diesem Stand, s. unten |
| 8 | 31 | Fehlertexte und Anzahl-Zeile nicht angesagt | 2 | M | umgesetzt |
| 9 | 13 | Titel ohne Überschrift-Rolle | 2 | L | umgesetzt |
| 10 | 2 | Schrift auf deaktiviertem Button 2.68:1 | 1 | S | umgesetzt (gleiche Zeile wie Nr. 3) |
| 11 | 6 | Links nur über Farbe erkennbar | 1 | S | umgesetzt |
| 12 | 19 | Zähler-Knöpfe ca. 32 × 49 dp | 1 | S | umgesetzt |
| 13 | 20 | Eingabefelder unter 48 dp hoch | 1 | S | umgesetzt (Feld; Zähler-Eingabe fehlt im Stand) |
| 14 | 21 | Links ca. 38 dp hoch | 1 | S | umgesetzt |
| 15 | 25 | Eingabe über 30 wird still gekappt | 1 | S | offen: Zähler-Eingabe fehlt im Stand |
| 16 | 33 | Ausrichtung auf Hochformat gesperrt | 1 | S | umgesetzt |
| 17 | 34 | E-Mail-Feld ohne autoComplete | 1 | S | umgesetzt |

Vermutungen aus dem Code (am Gerät zu bestätigen):

| Nr. | Thema | Status |
|---|---|---|
| 9 | Zähler-Zeile bei 200 % Schrift | vorsorglich umgesetzt (flexWrap); am Gerät bestätigen |
| 10 | Platzhalter mit fester Höhe | vorsorglich umgesetzt (minHeight); am Gerät bestätigen |
| 5 | Switch-Farben (Plattform) | offen: erst am Gerät messen, dann ggf. trackColor setzen |
| 17 | Fokusanzeige (Web, Tab-Taste) | offen: am Gerät/Browser prüfen |
| 18 | Zifferntastatur ohne «Fertig» | entfällt: kein numberpad im gelieferten Stand |

## 2. Farben (src/theme.ts)

Messung nach der WCAG-Formel (gleiches Ergebnis wie der WebAIM Contrast Checker). `farben.rahmen` wird nur in `feld.tsx`, `platzhalter.tsx` und `primaer-button.tsx` (deaktiviert) verwendet, keine andere Stelle wird schlechter.

| Verwendung | Alt | Verhältnis alt | Neu | Verhältnis neu | Schwelle |
|---|---|---|---|---|---|
| rahmen: Rahmen Eingabefelder | #9E9E9E auf #FFFFFF | 2.68:1 | #757575 auf #FFFFFF | 4.61:1 | 3:1 (UI) |
| rahmen: Schrift auf deaktiviertem Button | #FFFFFF auf #9E9E9E | 2.68:1 | #FFFFFF auf #757575 | 4.61:1 | 4.5:1 (Text) |
| rahmen: Platzhalter-Rahmen | #9E9E9E auf #EEEEEE | 2.31:1 | #757575 auf #EEEEEE | 3.97:1 | 3:1 (UI) |

## 3. Nachweis-Tabelle vorher/nachher

«Geprüft mit» nennt, womit das «nachher» bisher festgestellt wurde. Die Screenreader-Spalte füllt die Gruppe nach dem Gerätetest aus (Teilaufgabe 5).

| Prüfpunkt | Vorher | Änderung (Datei) | Nachher | Geprüft mit | VoiceOver/TalkBack |
|---|---|---|---|---|---|
| Kontrast UI: Rahmen Eingabefelder (Befund 3) | 2.68:1 | src/theme.ts | 4.61:1 | WCAG-Formel (= WebAIM) | ☐ |
| Kontrast Text: Schrift auf deaktiviertem Button (Befund 2) | 2.68:1 | src/theme.ts | 4.61:1 | WCAG-Formel (= WebAIM) | ☐ |
| Kontrast UI: Platzhalter-Rahmen (K10) | 2.31:1 | src/theme.ts | 3.97:1 | WCAG-Formel (= WebAIM) | ☐ |
| Alternativtext QR-Code (Befund 14) | Label = innerer Text, keine Rolle | src/components/platzhalter.tsx, src/app/tickets.tsx | Rolle image, Label «QR-Code des Tickets für n Personen. Am Drehkreuz an den Scanner halten.» | Code-Review | ☐ |
| Alternativtext Karte, Tierfoto (Befund 15) | Label = innerer Text, keine Rolle | platzhalter.tsx, lageplan.tsx, fuetterung.tsx | Karte: Rolle image mit Beschreibung; Foto: dekorativ (ausgeblendet) | Code-Review | ☐ |
| Meldung «Ticket zeigen» (Befund 28) | keine Ansage | src/components/live-text.tsx, src/app/tickets.tsx | Live Region polite (Android/Web), announceForAccessibility (iOS) | Code-Review | ☐ |
| Total CHF (Befund 30) | keine Live Region | live-text.tsx, ticket-kaufen.tsx | Live Region polite / Ansage bei Änderung | Code-Review | ☐ |
| Anzahl-Zeile Gruppenbesuch (Befund 31) | keine Live Region | live-text.tsx, gruppenbesuch.tsx | Live Region polite / Ansage bei Änderung | Code-Review | ☐ |
| Fehlermeldung im Feld (Befund 31) | Text ohne Rolle, keine Ansage | src/components/feld.tsx | Rolle alert, Live Region polite, Ansage auf iOS | Code-Review | ☐ |
| Begründung deaktivierter Button (Befund 24) | kein Hinweis | src/app/gruppenbesuch.tsx | Hinweistext unter dem Button | Code-Review | ☐ |
| Touch-Ziel Zähler − / + (Befund 19) | ca. 32 × 49 dp | src/components/zaehler.tsx | mind. 48 × 48 dp (minWidth/minHeight) | Code-Review | ☐ |
| Touch-Ziel Eingabefeld (Befund 20) | ca. 45 dp hoch | src/components/feld.tsx | minHeight 48 | Code-Review | ☐ |
| Touch-Ziel Links (Befund 21) | ca. 38 dp hoch | src/app/index.tsx, fuetterung.tsx | ca. 50 dp (paddingVertical 14) | Code-Review | ☐ |
| Links nicht nur Farbe (Befund 6) | nicht unterstrichen | src/app/index.tsx, fuetterung.tsx | unterstrichen | Code-Review | ☐ |
| Überschriften (Befund 13) | keine Rolle | alle 6 Screens in src/app/ | accessibilityRole="header" | Code-Review | ☐ |
| Ausrichtung (Befund 33) | portrait gesperrt | app.json | default (Hoch- und Querformat) | Code-Review | ☐ |
| Zweck der Eingabe (Befund 34) | kein autoComplete | src/app/ticket-kaufen.tsx | autoComplete="email", textContentType="emailAddress" | Code-Review | ☐ |
| Hinweise (Zusatz 7) | – | primaer-button.tsx, ticket-kaufen.tsx, lageplan.tsx | accessibilityHint bei «Jetzt bezahlen», «Route starten» | Code-Review | ☐ |
| Zähler-Zeile / Platzhalter bei grosser Schrift (Befunde 9, 10) | feste Breite/Höhe | zaehler.tsx, platzhalter.tsx | flexWrap, minHeight | Code-Review (Gerät offen) | ☐ |
| Typ- und Lint-Prüfung | – | src/ | npx tsc --noEmit und npx eslint src ohne Fehler | tsc, eslint | ☐ |

## 4. Offen, mit Begründung

- **25**: Eingabe über 30: Im Stand von Commit «6.2» gibt es keine Zähler-Eingabe, nur «−» und «+». Sobald das Feld im Repo ist: Hinweis «Höchstens 30 Personen» als Live Region.
- **29**: «Route starten»: Im gelieferten Stand wechselt der Button direkt zur Fütterung, es gibt keine Meldung «Route gestartet». Entfällt hier.
- **14 (Teil)**: Ticketnummer als Text und Hilfehinweis am Drehkreuz: braucht eine Inhaltsentscheidung der Gruppe (die App kennt keine Ticketnummer).
- **5, 17, 18**: Switch-Farben, Fokusanzeige, Zifferntastatur: nur am Gerät prüfbar bzw. im Stand nicht vorhanden.
- **Teilaufgabe 5**: Screenreader-Nachprüfung (VoiceOver/TalkBack) und Gerätetest bei 200 % Schrift sind noch nicht gemacht.
- **Teilaufgabe 7**: Nachprüfung durch eine andere Gruppe und Systemschrift am Gerät: offen. Hinweise (accessibilityHint) sind umgesetzt.

## 5. Checkpoint-Fragen

1. **Rolle vs. Zustand:** Die Rolle sagt, was ein Element ist (z. B. `button`, `alert`, `image`). Der Zustand sagt, in welchem Zustand es gerade ist (z. B. `{ disabled: true }` beim deaktivierten «Jetzt bezahlen»).
2. **Warum kein «Button» im Label:** Der Screenreader ergänzt die Rolle selbst («Schaltfläche»). Steht sie auch im Label, wird sie doppelt vorgelesen. Das Label beginnt ausserdem mit dem sichtbaren Text, damit die Sprachsteuerung («Tippe auf Jetzt bezahlen») funktioniert (WCAG 2.5.3).
3. **48 statt 24 px:** WCAG 2.2 AA (2.5.8) verlangt nur 24 × 24 px als Minimum. 48 px entspricht der Fingerkuppe und den Empfehlungen von Material Design und Apple; grössere Ziele treffen auch Menschen mit Tremor, grossen Fingern oder unterwegs besser.
4. **Wirkung belegen:** Mit einer Nachweis-Tabelle vorher/nachher: Messwert oder Befund vorher, geänderte Datei, Messwert oder Befund nachher und das Werkzeug (z. B. WebAIM, Screenreader). Dazu ein Commit pro Massnahme und der Tag `vorher`.

## 6. Screenreader-Nachprüfung (Teilaufgabe 5), Vorlage

Gerät: ______ Screenreader: ______ Datum: ______

| Massnahme | Erwartung | Ergebnis |
|---|---|---|
| Ticket kaufen: «+»/«−» | «Personen: eins mehr, Schaltfläche»; neues Total wird angesagt |  |
| E-Mail falsch eingeben | Fehlertext wird angesagt |  |
| Jetzt bezahlen deaktiviert | «deaktiviert» wird gesagt; Hinweistext vorhanden |  |
| Mein Ticket: QR-Code | «Bild», «QR-Code des Tickets für n Personen …» |  |
| Mein Ticket: «Ticket zeigen» | Meldung wird sofort angesagt |  |
| Gruppenbesuch: Personen wählen | Zeile «n QR-Codes werden erstellt» wird angesagt |  |
| Gruppenbesuch: Hinweis | Hinweis unter dem Button wird gelesen |  |
| Lageplan: Karte | Beschreibung wird gelesen |  |
| Fütterung: Tierfoto | wird übersprungen |  |
| Titel auf jedem Screen | «Überschrift» wird gesagt, Sprung über Überschriften möglich |  |
| Lesereihenfolge | Titel, Inhalt, Aktion |  |
