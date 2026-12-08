# Redesign – Dezember 2026

Überarbeitung der Webseite aus UI/UX-Sicht. Inhalte (Texte, Daten, Bilder) sind unverändert geblieben, außer wo unten ausdrücklich erwähnt.

## Wünsche des Kunden

| # | Wunsch | Umsetzung |
|---|--------|-----------|
| 1.1 | Bewerben/Spenden-Fenster auf dem Desktop viel zu groß | Kompakte Panels (max. 26rem breit, Höhe passt sich dem Inhalt an) direkt unter den Buttons. Schließen per ×, Escape oder Klick daneben. Auf dem Smartphone über die volle Breite. |
| 1.2 | Horizontales Scrollen durch einfliegende Elemente | Neue Direktive `v-reveal` (`src/directives/reveal.js`): IntersectionObserver plus kurze `transform`-Bewegung (32–48px) statt Verschieben um 1000px. Zusätzlich `overflow-x: clip` auf `html/body`. Gemessener Überlauf: vorher 820–973px, jetzt 0px. Wer „Bewegung reduzieren“ eingestellt hat, sieht keine Animation. |
| 1.3 | Schrift auf dem Desktop zu klein | Fließende Grundschrift: 16px auf dem Smartphone, bis 19px auf großen Bildschirmen (`html { font-size: clamp(…) }`). Überschriften skalieren ebenfalls mit `clamp()`. |
| 1.4 | Texte/Elemente auf dem Desktop zu dicht | Einheitliches Layout-Raster: Inhaltsbreite max. 1200px, Abschnittsabstände 3.5–7rem, Zeilenhöhe 1.7, abwechselnde Hintergrundfarben pro Abschnitt. |
| 1.5 | Großer Abstand zwischen Titel und Text bei „Wie bewerbe ich mich“ / „Welches Ziel …“ | Ursache war ein festes `min-height: 10rem` am Titel. Die beiden Blöcke sind jetzt Karten (Bild im 4:3-Format, Titel, Text) mit gleicher Höhe und natürlichem Abstand. |
| 1.6 | Blog-Übersicht und Blog-Fenster wirken amateurhaft | Blog-Karten mit Bild im 16:10-Format, Datum („16. Juni 2024“), zweizeiligem Titel, dreizeiliger Vorschau und „Weiterlesen →“. Horizontale Liste mit Einrasten beim Scrollen und Pfeil-Buttons. Das Fenster zeigt das Bild groß mit unscharfem Hintergrund, darunter Datum, Titel, Autor und den Text in gut lesbarer Spaltenbreite. Auf dem Smartphone im Vollbild. Videos werden responsiv eingebettet. |
| 1.7 | Footer zu klein, Impressum/Kontakt von Social-Buttons überdeckt | Neuer Footer in drei Spalten: Verein/Adresse, Partner-Logos als Kacheln, Links plus Social Links. Die schwebenden Social-Buttons sind kleiner (48px statt 84px) und blenden sich aus, sobald der Footer sichtbar ist. |
| 1.8 | „Kontakt“ als mailto-Link, Kontaktformular entfernen | `ContactModal.vue` und `MessageModal.vue` gelöscht, „Kontakt“ ist ein `mailto:`-Link an vorstand@guitarheartsproject.de. |

## Eigenständig vorgenommene Änderungen

### Fehler behoben
- **Schrift wurde nie geladen:** „Open Sans“ war angegeben, aber nicht eingebunden. Die Seite lief komplett in Times New Roman. Jetzt ist Open Sans selbst gehostet (`@fontsource-variable/open-sans`), ohne Google-Server.
- **Modals lagen unter dem eigenen Abdunkelungs-Overlay:** Das Blog- und das Instrument-Fenster waren abgedunkelt und ließen sich nicht schließen (Instrumente) bzw. nur über ×. Ursache: Die Modals steckten in Elementen mit eigenem Stapelkontext. Lösung: `<Teleport to="body">`.
- **Blog und Instrumente blieben teilweise unsichtbar:** Der alte Scroll-Handler (`splice` innerhalb von `forEach`) übersprang Elemente. Durch `v-reveal` behoben.
- **Blog-Vorschau:** Absätze klebten zusammen („Niedersachsen.Nach …“). Die Vorschau ist jetzt reiner Text mit korrekten Leerzeichen.
- **Impressum:** Harte Zeilenumbrüche mitten in den Absätzen zerbrachen den Text auf Smartphones. Der Text ist neu in Absätze gesetzt, der Wortlaut ist unverändert.

### Bedienung und Struktur
- **Kopfleiste:** Beim Scrollen bekommt sie einen hellen Hintergrund und das Logo als Link zur Startseite. Auf Satzung und Impressum gab es vorher keinen Weg zurück.
- **Handlungsaufforderungen:** „Jetzt bewerben“ in der Bewerbungs-Karte und „Jetzt spenden“ im Abschnitt „Wie funktioniert …“. Beide öffnen das passende Panel.
- **Bewerben-Panel:** Kurzer Erklärtext und der Button „Nachricht schreiben“, der eine Mail mit vorausgefülltem Betreff öffnet.
- **Spenden-Panel:** IBAN in Vierergruppen und ein Button „Kopieren“.
- **Instrumente:** Status-Badge „Verfügbar“/„Vergeben“, einheitliche quadratische Bilder und ein Detail-Fenster mit Titel, Spender und Status.
- **Hero-Bereich:** Leichter Farbverlauf für bessere Lesbarkeit.
- **Unterseiten:** Die Kopfbereiche heißen jetzt nur „Satzung“ bzw. „Impressum“ statt „Guitar Hearts - …“. Die doppelte Überschrift ist entfernt.
- **Partner:** Die Logos sind als Kachelraster statt als Karussell dargestellt. Alle Partner sind gleichzeitig sichtbar und haben Links mit `rel="noopener"`.
- **Social Links auf dem Smartphone:** Sie erscheinen erst nach dem Hero-Bereich und überdecken die Begrüßung nicht.
- **Navigation per Tastatur:** Die bisherigen anklickbaren `<li>`- und `<span>`-Elemente sind jetzt echte Buttons und Links, mit sichtbarem Fokusrahmen und `aria`-Attributen.
- **Zentrale Daten:** Kontakt, Adresse, Spendenkonto und Social Links stehen in `src/config/site.js`.

### Leistung und Datenschutz
- **Externe Requests entfernt:** Bootstrap 5.0.2 wurde zusätzlich vom CDN jsDelivr geladen, und ein FontAwesome-Kit-Skript wurde eingebunden, aber nicht genutzt. Beides ist entfernt. Die Seite stellt jetzt keine Verbindungen zu Drittanbietern mehr her.
- **YouTube:** Einbettungen laufen über `youtube-nocookie.com`.
- **Bilder:** Die Fotos sind auf max. 1600px verkleinert (54 MB → 13 MB) und werden per `loading="lazy"` erst bei Bedarf geladen.
- **Suchmaschinen und Teilen:** Meta-Description, Theme-Color und Open-Graph-Tags sind ergänzt.

## Inhaltliche Auffälligkeiten (nicht geändert, bitte prüfen)

- **Impressum:**
  - „Registernummer: HRB 123456“ ist ein Platzhalter. Vereine stehen im Vereinsregister (VR …).
  - Die E-Mail der Vorsitzenden enthält einen Tippfehler: „guitar**hears**project@outlook.com“.
  - Der Abschnitt „Haftung für Inhalte dieser Website“ bricht nach „Wir entwickeln die Inhalte“ ab.
  - „§ 5 TMG“ heißt seit Mai 2024 „§ 5 DDG“.
  - Der Hinweis „Quelle: Erstellt mit dem Impressum Generator …“ ist unüblich.
- **Unterschiedliche E-Mail-Adressen:** Das Impressum nennt guitarheartsproject@outlook.**com**, das Spenden-Panel guitarheartsproject@outlook.**de**, Footer und Kontakt nennen vorstand@guitarheartsproject.de.
- **Copyright:** Im Footer steht „©2020“.
- **Datenschutzerklärung:** Es gibt keine. Auch ohne Formulare und Tracking ist sie üblich, z. B. wegen des eingebetteten YouTube-Videos.
