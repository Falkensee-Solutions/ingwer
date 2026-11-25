# Designvorgaben – Interreligiöse Werkstatt

> Diese Datei legt fest, wie die Webseite aussieht. Die KI darf innerhalb dieser Vorgaben frei gestalten, aber nichts davon ändern.
> Vorbild sind unsere Flyer (z. B. „Perspektive und Praxis im Islam“, 21.11.2026).

## Grundgefühl
Warm, hell, freundlich, einladend, leicht verspielt, aber ruhig. Viel Luft. Keine harten Kanten, kein „Behörden-Look“, kein dunkler Modus.

## Farben (genau diese, keine anderen)
| Name | Code | Verwendung |
|---|---|---|
| Lila | `#ae94b9` | Akzent, Flächen, Formen |
| Koralle | `#e27368` | Hauptakzent: große Überschriften, Datum, Buttons |
| Orange | `#f0b166` | Akzent, Flächen, Formen |
| Türkis | `#85beb6` | Akzent, Zwischenüberschriften, Flächen |
| Creme | `#fffaf3` | **Seitenhintergrund** (statt reinem Weiß) |
| Weiß | `#ffffff` | Karten auf dem Creme-Hintergrund |
| Fast-Schwarz | `#161614` | Fließtext, Menü, normale Überschriften |

Regeln:
- Fließtext immer in Fast-Schwarz auf Creme oder Weiß (gute Lesbarkeit).
- Farbiger Text nur bei GROSSER Schrift (Überschriften, Datum), nie für Fließtext.
- Buttons: Koralle-Hintergrund mit Fast-Schwarz- oder großer, fetter weißer Schrift; prüfen, dass der Kontrast reicht (mind. WCAG AA).
- Die vier Farben gleichmäßig über die Seite verteilen, keine Farbe dominiert. Die Farben stehen für Vielfalt, nicht für einzelne Religionen.
- Farben nur an einer Stelle festlegen (globals.css / CSS-Variablen), z. B. `--lila`, `--koralle`, `--orange`, `--tuerkis`, `--creme`, `--text`.

## Schrift
- Schrift: **Avenir** (wie im Logo und auf den Flyern).
- Achtung: Avenir ist eine Kaufschrift. Nur verwenden, wenn wir eine Web-Lizenz haben. Sonst als Ersatz **Nunito Sans** (kostenlos, ähnlich rund und klar) – lokal eingebunden, NICHT über Google-Server laden (Datenschutz).
- Hierarchie wie auf dem Flyer:
  - Datum / große Zahl: sehr groß, dünn (Light), Koralle
  - Titel: groß, fett (Bold/Heavy), Großbuchstaben möglich, Koralle
  - Zwischenüberschrift: fett, Türkis oder Lila
  - Fließtext: normal, Fast-Schwarz, mindestens 17–18 px, Zeilenabstand großzügig

## Logo
Dateien liegen in `web/public/brand/` (aus Canva exportieren, am besten als SVG):
- `logo-farbig-quer.svg` – im Menü oben links
- `logo-farbig-hoch.svg` – groß im Hero der Startseite (optional)
- `logo-creme-quer.svg` – auf farbigen oder dunklen Flächen (z. B. Footer)
- `logo-bildmarke-farbig.svg` – nur die Bögen, z. B. als Favicon (Browser-Symbol)
- Schwarze Varianten nur, wenn Farbe nicht geht.
Das Logo nie verzerren, umfärben oder mit anderen Elementen überlagern.

## Die Bögen (wichtigstes Gestaltungselement)
Die Brückenbögen aus dem Logo sind unser Erkennungszeichen (Brücken = Begegnung).
- Wie auf den Flyern: große, angeschnittene farbige Bögen am unteren Rand des Hero-Bereichs.
- Bögen als Abschnitts-Trenner zwischen Bereichen (dezent).
- Abgerundete Bogenform („Torbogen“ oben rund) für Fotos oder Karten nutzen.

## Formen (Blobs)
Weiche, organische Formen aus Canva (`werkstatt-16` bis `werkstatt-36`), gefüllt in den vier Farben oder nur als feine Linie.
Dateien: `web/public/brand/formen/`.
- Hinter Symbolen, Fotos oder Zahlen als Hintergrundfleck.
- Sparsam: pro Abschnitt höchstens 1–2.

## Linien-Symbole
Handgezeichnete Einzellinien-Symbole aus Canva (`werkstatt-13` bis `werkstatt-60`). Dateien: `web/public/brand/symbole/`.
Vorschläge:
- Mehrtägigkeit → Berge / Weg (werkstatt-22/23)
- Interreligiöse Zimmer → Sofa oder Decke (werkstatt-32/33)
- Sichtbare Praxis → Kerzen, Teeglas (werkstatt-36/27)
- Gemeinsames Essen → Besteck, Schüssel (werkstatt-29/28)
- Gespräch/Begegnung → Tisch mit Stühlen (werkstatt-37)
- Werkstattprodukt → Staffelei, Stift (werkstatt-39/38)
- Frieden/Regelwerk → Taube, Waage (werkstatt-14/41)
- Kontakt → Spendenbox mit Herz / Stift (werkstatt-46/38)

Religiöse Symbole (Kreuz, Mondsichel, Kirche, Moschee, Rosenkranz, Tesbih, Lutherrose usw.) nur **gleichberechtigt** verwenden: immer evangelisch, katholisch und muslimisch zusammen, gleich groß, nie eine Religion allein. Im Zweifel weglassen und neutrale Symbole nehmen.
Symbole immer in Fast-Schwarz oder einer der vier Farben, auf einem Blob platziert.

## Bilder
- Echte Fotos aus unseren Werkstätten bevorzugen (mit Einverständnis der Abgebildeten).
- Flyer-Illustrationen (Personen, Berliner Skyline, Gebäude als Linienzeichnung) dürfen verwendet werden, wenn wir sie als Datei haben.
- Keine Stockfotos, keine KI-generierten Bilder.
- Fotos mit abgerundeten Ecken oder in Bogenform.

## Bausteine
- **Karten:** Weiß auf Creme, große Rundung (ca. 24 px), sehr dezenter Schatten.
- **Buttons:** rund (Pillenform), Koralle; zweiter Button mit Türkis-Rand.
- **Termin-Karte:** wie ein Mini-Flyer: großes Datum (dünn, Koralle), Titel (fett, Koralle), Uhrzeit (Lila), Ort (Türkis, fett), Programmpunkte als einfache Liste.
- **Aufklappen (FAQ, Termine):** weiche Animation, Plus/Minus-Symbol in Koralle.
- **Footer:** wie auf dem Flyer: drei Spalten „Veranstalter“ – „Kooperationspartner“ – „Förderung“ mit Logos.

## Handy
Alles muss auf dem Handy zuerst gut aussehen: ein Spaltenlayout, große Tipp-Flächen, Menü als Klapp-Menü, Bögen verkleinert, nicht abgeschnitten.
