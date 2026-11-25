# Inhalte der Webseite „Interreligiöse Werkstatt“

> Diese Datei ist die EINZIGE Quelle für Texte und Struktur der Webseite.
> Texte bitte wörtlich übernehmen. Leere Felder = `[folgt]` anzeigen oder weglassen.
> Änderungen an Texten werden NUR hier gemacht, danach wird die Webseite angepasst.

---

## Seitenübersicht

| Seite | Adresse | Erreichbar über |
|---|---|---|
| Startseite | `/` | Menü |
| Werkstatt planen | `/werkstatt-planen` | Menü + Startseite |
| Archiv | `/archiv` | Menü |
| Archiv 2025 (Pilotprojekt) | `/archiv/2025` | Archiv-Seite |
| Archiv 2026 | `/archiv/2026` | Archiv-Seite |
| Archiv 2027 | `/archiv/2027` | Archiv-Seite |
| Über uns | `/ueber-uns` | Menü + Footer |
| Kontakt | `/kontakt` | Button im Menü + Footer + FAQ |
| Regelwerk | `/regelwerk` | Footer + FAQ |
| Impressum | `/impressum` | Footer |
| Datenschutzerklärung | `/datenschutz` | Footer |

Alle anderen bisherigen Seiten fallen weg und bekommen eine kleine Weiterleitungsseite (GitHub Pages ist statisch, `next.config`-Redirects funktionieren nicht):
- `/aktuell`, `/begegnung`, `/formate`, `/formate/*`, `/konzept`, `/termine`, `/termine/*` → `/`
- `/mitorganisieren`, `/partner` → `/werkstatt-planen`
- `/mitmachen`, `/teilnehmen` → `/kontakt`
- `/materialien`, `/materialien/*`, `/werkstattprodukte`, `/archiv/2024` → `/archiv`

## Zielgruppen
Die Webseite spricht drei Gruppen an:
1. **Interessierte, die das Format kennenlernen wollen** → Startseite (Konzept, Kerninhalte, Format, FAQ)
2. **Teilnehmende** → Aktuelle Termine auf der Startseite + Anmeldung über Kontakt
3. **Institutionen / mögliche Kooperationspartner** → Seite „Werkstatt planen“

## Menüleiste (oben, auf jeder Seite)
1. Startseite
2. Werkstatt planen
3. Archiv
4. Über uns
5. Button: **Kontakt** (hervorgehoben, führt zu `/kontakt`)

---

# STARTSEITE

## Abschnitt 1: Hero
**Titel:** Interreligiöse Werkstatt
**Claim:** Lernen durch Begegnung

Die Interreligiöse Werkstatt ist ein Bildungsformat von Forum Dialog e.V. für junge Menschen mit evangelischen, katholischen oder muslimischen Hintergründen. Gleichzeitig sind alle interessierten Menschen mit einer dialogoffenen Weltanschauung willkommen.

Im Mittelpunkt steht eine mehrtägige Exkursion. Das Ziel hierbei ist das gegenseitige Kennenlernen, wertschätzende Gespräche im geschützten Raum, das Teilen von Mahlzeiten und Zimmern sowie die Arbeit an einem interreligiös-kreativen Projekt, bei dem der Dialog greifbar wird.

**Drei Wege im Hero** (gut sichtbar, nebeneinander bzw. auf dem Handy untereinander):
- Button 1 (Koralle): **„Termine & Teilnahme“** → springt zu „Aktuelle Termine“
- Button 2 (Türkis-Rand): **„Werkstatt planen“** → `/werkstatt-planen`
- Kleiner Textlink darunter: **„Mehr über das Format“** → springt zu „Das Konzept“

## Abschnitt 2: Träger
Logo: Forum Dialog e.V.

## Abschnitt 3: Kooperationspartner
Logos nebeneinander: EKBO · Erzbistum Berlin · House of One (HoO)

## Abschnitt 4: Aktuelle Termine
**Titel:** Aktuelle Termine
Die Inhalte kommen ausschließlich aus `Content/termine.md` (nicht hier eintragen!).

Anzeige:
- Termine sind nach **Reihen** gruppiert. Jede Reihe ist eine Karte mit Titel und „In Zusammenarbeit mit“.
- In jeder Karte steht ein kleiner **Zeitstrahl**: Workshop → Workshop → Werkstatt (nach Datum sortiert). Die Werkstatt ist als Höhepunkt optisch hervorgehoben.
- Vergangene Termine (Datum vor heute) sind ausgegraut und mit „Rückblick“ markiert, bleiben aber im Zeitstrahl sichtbar, solange die Reihe noch nicht vorbei ist.
- Die Reihe mit dem nächsten anstehenden Termin ist offen. Alle anderen Reihen sind **aufklappbar/zuklappbar**.
- Ist eine ganze Reihe vorbei, verschwindet sie von der Startseite und erscheint im Archiv des passenden Jahres.
- Bei Terminen mit „Anmeldung: ja“ gibt es einen Button „Anmelden“, der auf `/kontakt` führt, dort den Weg „Ich möchte teilnehmen“ auswählt und den Titel des Termins schon einträgt.
- Ist bei einem Datum nur Monat und Jahr bekannt (z. B. `04.2027`), wird „April 2027“ angezeigt.
- Unter allen Terminen steht: **„Weitere Werkstätten für 2027 sind in Planung.“**
- Leere Angaben (`[folgt]`) werden NICHT angezeigt.
- Jeder Termin sieht aus wie ein Mini-Flyer (siehe „Termin-Karte“ in `Content/design.md`). Wenn ein Flyer hinterlegt ist: Link „Flyer ansehen“.

## Abschnitt 5: Das Konzept
**Titel:** Das Konzept
**Claim:** Dialog entsteht in der persönlichen Begegnung

Durch Menschen, ihren Alltag und ihre gelebte Spiritualität lernen wir Religionen kennen. Interreligiöser Dialog entwickelt sich dort, wo Menschen einander in und mit ihrer religiösen Identität wahrnehmen.

Im Rahmen der Interreligiösen Werkstatt kommt es zu Begegnungen, die einen authentischen Austausch ermöglichen. Die Einzigartigkeit der eigenen Perspektive soll dabei erkundet und greifbar gemacht werden. Dialog ist dann die Erfahrung, das Eigene im Anderen zu erkennen.

## Abschnitt 6: Die Kerninhalte
**Titel:** Die Kerninhalte

- **Mehrtägigkeit:** Dialog braucht Zeit. Deshalb finden Werkstätten über mehrere Tage statt.
- **Interreligiöse Zimmer:** In einem vertrauensvollen Rahmen tauschen sich die Teilnehmenden auch außerhalb des Seminarraums über Glaubenserfahrungen aus.
- **Sichtbare religiöse und spirituelle Praxis:** Gebet, Stille, Besinnung, Rituale, Speiseregeln und religiöse Alltagspraktiken werden sichtbar praktiziert.

## Abschnitt 7: Die Werkstatt
**Titel:** Das Format
**Claim:** Die Interreligiöse Werkstatt führt Gruppen verschiedener Institutionen und Glaubensrichtungen zusammen. Sie bildet den Höhepunkt des Projektes im Anschluss an die vorbereitenden Workshops.

Teilnehmende verbringen mehrere Tage miteinander, teilen Alltagssituationen, erleben religiöse und spirituelle Praxis nebeneinander und kommen über Glauben, Weltanschauung, Werte und gesellschaftliche Verantwortung ins Gespräch.

Das Format schafft Nähe, ohne Unterschiede aufzulösen. Was vorher abstrakt war, wird konkret. In einem geschützten Rahmen kann jeder Teilnehmende offen seine eigene Perspektive einbringen.

Die Interreligiöse Werkstatt steht dabei in der Tradition der interreligiösen Bildung. Diese versucht sie zu vertiefen und stellt gleichsam Ansätze der Erfahrungs- und Erlebnispädagogik in den Vordergrund. Die Interreligiöse Werkstatt begreift Begegnung als Form von Bildung.

## Abschnitt 8: FAQ
**Titel:** FAQ
Jede Frage ist **aufklappbar** (Akkordeon). Reihenfolge genau so:

**Warum heißt das Format „Werkstatt“?**
Der Name ist bei uns Programm: In einer Werkstatt wird gemeinsam gearbeitet, ausprobiert und gestaltet. Am letzten Tag stellen wir in einem eigenen „Werkstattprodukt“ vor, was wir erarbeitet haben. Der Weg dorthin ist aber das eigentliche Herzstück. Es geht nicht um ein perfektes Endergebnis, sondern um den kreativen und bereichernden Prozess in einer interreligiösen Gruppe.

**Wie wird das Gelingen des Dialogs gewährleistet?**
Ausgehend von unseren Erfahrungen im interreligiösen Dialog haben wir ein Regelwerk erarbeitet.
→ Link mit dem Text „Zum Regelwerk“ auf `/regelwerk`

**Muss ich besonders religiös sein oder viel über meinen eigenen Glauben wissen?**
Nein, überhaupt nicht. Niemand muss bei uns ein Theologiestudium absolviert haben oder als Experte für die eigene Religion auftreten. Du sprichst immer nur aus deiner persönlichen Perspektive mit all deinen Fragen, Erfahrungen und Gedanken. Es gibt keinen Druck, eine ganze Glaubensgemeinschaft vertreten zu müssen.

**Welche Religionen/Konfessionen sind beteiligt?**
Unsere Werkstätten werden von evangelischer, katholischer und muslimischer Seite veranstaltet. Willkommen sind aber Menschen aller dialogoffenen Weltanschauungen.

In unseren Werkstätten kommen Vertreterinnen und Vertreter aus dem Christentum (evangelisch und römisch-katholisch) sowie dem Islam zusammen. Wir freuen uns über diese Vielfalt und den gegenseitigen Austausch.

**Kann ich auch teilnehmen, wenn ich keiner Gemeinde angehöre?**
Ja, die Teilnahme setzt keine Mitgliedschaft in einer Kirche, Moschee oder spezifischen Gemeinde voraus. Jede und jeder Interessierte ist herzlich willkommen.

**Welche Verpflegung gibt es?**
Für das leibliche Wohl sorgen wir natürlich. Die Verpflegung ist in der Regel vegetarisch oder pescetarisch, sodass für alle etwas dabei ist. Falls du Lebensmittelunverträglichkeiten oder spezielle Ernährungswünsche hast, gib uns einfach vorher Bescheid – wir finden eine Lösung.

**Was kostet eine Teilnahme?**
Der genaue Beitrag hängt von der jeweiligen Veranstaltung ab. In der Regel liegt der Teilnehmendenbeitrag bei etwa 30 Euro pro Person.

**Wie kann ich mich anmelden?**
Die Anmeldung ist ganz unkompliziert: Nutze einfach unser Kontaktformular, um deinen Platz zu sichern.
→ Link mit dem Text „Zum Kontaktformular“ auf `/kontakt` (Weg „Ich möchte teilnehmen“ vorausgewählt)

**Bekomme ich eine Teilnahmebestätigung oder ein Teilnahmezertifikat?**
Ja, sehr gerne stellen wir dir nach der Teilnahme eine entsprechende Bestätigung bzw. ein Zertifikat aus.

---

# WERKSTATT PLANEN (`/werkstatt-planen`)

> ENTWURF – Text bitte von Forum Dialog prüfen lassen. Grundlage: Konzepthandbuch.

## Hero
**Titel:** Werkstatt planen
**Claim:** Gemeinsam eine Interreligiöse Werkstatt gestalten

Sie möchten mit Ihrer Gemeinde, Schule, Hochschule oder Einrichtung eine Interreligiöse Werkstatt durchführen? Wir begleiten Sie von der ersten Idee bis zur Durchführung.

Button: **„Anfrage stellen“** → `/kontakt` (Weg „Wir sind eine Institution“ vorausgewählt)

## Für wen?
Gemeinden, Kirchen, Moscheevereine, Jugendgruppen, Schulen, Hochschulen, Ausbildungsstätten und weitere Einrichtungen, die Begegnung zwischen christlichen und muslimischen Menschen ermöglichen möchten.

## So läuft eine Kooperation ab
Als Zeitstrahl mit 5 Schritten (mit Linien-Symbolen):
1. **Kennenlernen:** Wir sprechen über Ihre Gruppe, Ihre Ziele und Ihre Wünsche.
2. **Gemeinsam planen:** Ein Team aus katholischer, evangelischer und muslimischer Perspektive plant die Werkstatt mit Ihnen.
3. **Vorbereitende Workshops:** Die Teilnehmenden lernen andere religiöse Traditionen und das eigene Dialogverständnis kennen.
4. **Die Werkstatt:** Mehrere Tage gemeinsames Leben, Gespräche, religiöse Praxis und ein gemeinsames Werkstattprodukt.
5. **Auswertung:** Wir werten die Werkstatt gemeinsam aus.

## Was wir mitbringen
- Erfahrung aus unserem Pilotprojekt 2025
- Ein interreligiöses Team (katholisch, evangelisch, muslimisch)
- Ein erprobtes Regelwerk für den Dialog → Link „Zum Regelwerk“ auf `/regelwerk`
- Begleitung bei Planung, Programm und Durchführung

## Gut zu wissen
- Empfohlene Gruppengröße: etwa 18 bis 21 Teilnehmende
- Für eine erste Werkstatt empfehlen wir einen Vorlauf von mehreren Monaten.

## Bisher in Zusammenarbeit mit
Automatisch aus `Content/termine.md`: Liste der Reihen mit „In Zusammenarbeit mit“ (ohne `[folgt]`).

## Konzepthandbuch
[folgt] – NOCH NICHT veröffentlichen (wird noch lektoriert). Abschnitt vorerst nicht anzeigen.

## Abschluss
**Titel:** Interesse geweckt?
Button: **„Anfrage stellen“** → `/kontakt` (Weg „Wir sind eine Institution“ vorausgewählt)

---

# ARCHIV (`/archiv`)

## Hero
**Titel:** Archiv
**Claim:** Einblicke in vergangene Begegnungen, Ideen und kreative Prozesse.

## Foto-Diashow
Diashow mit ausgewählten Fotos aus allen Jahren: wechselt langsam automatisch, mit Pfeilen zum Weiterklicken, auf dem Handy wischbar. Fotos liegen im Ordner `web/public/archiv/auswahl/` (werden nachgeliefert; bis dahin neutrale Platzhalter-Flächen ohne Fremdbilder).

## Jahre
Kacheln/Karten pro Jahr (aktuell **2025**, **2026**, **2027**), neuestes Jahr zuerst. Jede führt auf eine eigene Seite.

## Unterseite pro Jahr (`/archiv/2025`, `/archiv/2026`, `/archiv/2027`)
- **Hero:** Titel „Archiv 2025“ (bzw. 2026, 2027)
- **Rückblick** – Liste der vergangenen Termine aus `Content/termine.md`, die in diesem Jahr stattgefunden haben (automatisch, nach Datum). Jeder Eintrag als Karte:
  - Titel, Datum, Art (Workshop/Werkstatt), Ort
  - In Zusammenarbeit mit (aus der Reihe)
  - Programm (falls vorhanden)
  - Bereich „Material“: Flyer ansehen + alle Dateien aus dem Feld „Material“ als Download-Knöpfe (mit Dateityp, z. B. „Handout (PDF)“)
  - Foto-Galerie als Raster aus dem Ordner im Feld „Fotos“ (falls vorhanden). Klick auf ein Foto öffnet es groß (mit Pfeilen zum Blättern, Schließen mit X oder Esc).
  - Optional: Knopf „Weitere Fotos (nur für Teilnehmende)“, falls „Fotos intern“ einen Link enthält.
  - Felder mit `[folgt]` werden nicht angezeigt.
- Solange keine Einträge vorhanden sind: Text „Rückblick folgt.“
- Jahre ohne Einträge und ohne Termine werden nicht angezeigt. Neue Jahre (z. B. 2028) erscheinen automatisch, sobald es Termine gibt.

---

# ÜBER UNS (`/ueber-uns`)

## Das Team

Jede Person als Karte mit drei Zeilen:
1. **Name** (mit akademischem Grad, falls gewünscht)
2. Funktion / Status
3. Institution (ausgeschrieben)
Zeilen mit `[folgt]` werden NICHT angezeigt.

**Projektleitung**
- Dr. Erkam Cebi
  - Funktion: Projektleiter
  - Institution: Forum Dialog e.V.

**Projektmitarbeitende**
- Johannes Buskühl
  - Funktion: Katholischer Mitarbeiter
  - Institution: Forum Dialog e.V.
- Malte Apmann
  - Funktion: Evangelischer Mitarbeiter
  - Institution: Forum Dialog e.V.
- Semiha Cambudak
  - Funktion: Muslimische Mitarbeiterin
  - Institution: Forum Dialog e.V.

**Koordinationsteam**
- Angelica Hilsebein, M.A.
  - Funktion: Referentin für den interreligiösen Dialog
  - Institution: Erzbistum Berlin
- Pfarrerin Dorothea Gauland
  - Funktion: Landespfarrerin für interreligiösen Dialog
  - Institution: Evangelische Kirche Berlin-Brandenburg-schlesische Oberlausitz (EKBO)
- Imam Kadir Sancı, M.A.
  - Funktion: Mitglied des Präsidiums
  - Institution: House of One – Bet- und Lehrhaus Berlin

## Unsere Kooperationspartner
Logos: EKBO · Erzbistum Berlin · House of One

---

# KONTAKT (`/kontakt`)

## Hero
**Titel:** Anfrage per Mail
**Claim:** Das Formular öffnet Ihr E-Mail-Programm mit einer vorbereiteten Nachricht. Es werden keine Daten auf dieser Website gespeichert.

## Formular (öffnet E-Mail an werkstatt@forumdialog.org, speichert nichts)

Ganz oben eine Auswahl mit drei Karten/Knöpfen: **„Worum geht es?“**
1. **Ich möchte teilnehmen**
2. **Wir sind eine Institution**
3. **Ich habe eine allgemeine Frage**

Je nach Auswahl erscheinen nur die passenden Felder. Die Auswahl kann über die Adresse vorausgewählt werden (z. B. `/kontakt?weg=teilnehmen`, `?weg=institution`). Betreff der E-Mail je nach Weg: „Anmeldung: <Termin>“, „Anfrage Kooperation: <Institution>“, „Allgemeine Frage“.

Bei allen drei Wegen stehen zuerst diese drei Felder:
- **Anrede** (Pflichtfeld, Auswahl): Frau / Herr / Keine Anrede
- **Titel** (optional, freies Feld) – Platzhaltertext: „z. B. Dr., Prof.“
- **Vor- und Nachname** (Pflichtfeld)

In der vorbereiteten E-Mail steht die Anrede mit, z. B. „Anrede: Frau“, „Titel: Dr.“.

### Weg 1: Ich möchte teilnehmen
Nach Anrede, Titel und Name:
1. Gewünschter Termin (Pflichtfeld, Auswahl aus den Terminen mit „Anmeldung: ja“ in `Content/termine.md`)
2. Telefon (optional)
3. Nachricht (optional)
4. Ernährungswünsche oder Unverträglichkeiten (optional)
   Kleiner Hinweistext direkt unter dem Feld:
   „Wir bemühen uns, Ernährungswünsche und Unverträglichkeiten zu berücksichtigen, können dies aber nicht in jedem Fall garantieren. Bei schweren Allergien sprechen Sie uns bitte vorab direkt an.“

Hinweis-Kasten direkt über dem Absende-Knopf (gut sichtbar, z. B. mit Info-Symbol):
„Sie können doch nicht teilnehmen? Bitte geben Sie uns so früh wie möglich Bescheid, per E-Mail an werkstatt@forumdialog.org. So kann Ihr Platz an eine andere Person gehen.“

### Weg 2: Wir sind eine Institution
Nach Anrede, Titel und Name (= Ansprechperson):
1. Institution (Pflichtfeld)
2. Gewünschtes Format
3. Ungefährer Zeitraum – Platzhaltertext: „zum Beispiel Herbst 2027“
4. Anzahl Teilnehmende – Platzhaltertext: „zum Beispiel 20“
5. Anliegen

### Weg 3: Ich habe eine allgemeine Frage
Nach Anrede, Titel und Name:
1. Einrichtung oder Organisation (optional) – Platzhaltertext: „z. B. Hochschule, Gemeinde, Verein, Schule“
2. Nachricht (Pflichtfeld)

---

# REGELWERK (`/regelwerk`)
Als schlichte HTML-Seite. Quelle ist NUR dieser Abschnitt (NICHT die Datei Content/Regelwerk.md – die ist veraltet).
Darstellung: nummerierte Liste, pro Regel nur die Überschrift sichtbar; der Satz erscheint beim Aufklappen (Klick auf die Überschrift). Alle Regeln sind anfangs zugeklappt.

## Hero
**Titel:** Regelwerk
**Claim:** Damit Dialog gelingt
Ausgehend von unseren Erfahrungen im interreligiösen Dialog haben wir ein Regelwerk erarbeitet.

## Die Regeln
1. **Würde und Respekt** – Jeder Mensch hat Würde und wird mit Respekt und Aufmerksamkeit behandelt.
2. **Selbstbeschreibung statt Zuschreibung** – Jede Person spricht für sich selbst.
3. **Keine Missionierung, kein Überreden** – Eigene Überzeugungen dürfen geteilt, aber nicht aufgedrängt werden.
4. **Sprechen aus der Ich-Perspektive** – Aus der eigenen Erfahrung sprechen.
5. **Aktives Zuhören** – Erst verstehen, dann antworten.
6. **Fragen sind willkommen** – Ehrliche Fragen sind erlaubt – persönliche Antworten bleiben freiwillig.
7. **Vertraulichkeit** – Was in der Werkstatt geteilt wird, bleibt dort.
8. **Diskriminierung hat keinen Platz** – Diskriminierung, Abwertung und Menschenfeindlichkeit haben keinen Platz.
9. **Unterschiedliche religiöse und weltanschauliche Praxis wird respektiert** – Gebet, Stille, Fasten, Speiseregeln, Feiertage und Symbole werden respektiert.
10. **Freiwilligkeit und Grenzen** – Teilnahme an Gesprächen, Übungen und Ritualen ist freiwillig.
11. **Sensibler Umgang mit Sprache** – Wertschätzende Sprache verwenden, bei Unsicherheit nachfragen.
12. **Privatsphäre und Körpergrenzen** – Rückzugsräume und persönliche Gegenstände werden respektiert.
13. **Fotos, Videos und Social Media** – Aufnahmen nur mit Zustimmung. Veröffentlichung nur mit Freigabe.
14. **Verantwortung für die Gemeinschaft** – Pünktlichkeit, Verlässlichkeit und Rücksicht gehören zum gemeinsamen Rahmen.
15. **Konflikte werden angesprochen** – Konflikte und Verletzungen werden nicht ignoriert.
16. **Leitungsteam und Schutzauftrag** – Das Leitungsteam ist Ansprechpartner für Unsicherheiten, Konflikte und Grenzverletzungen.
17. **Gemeinsames Ziel** – Unterschiede verstehen, Vorurteile abbauen, Respekt einüben.

## Später (noch nicht anzeigen)
Download „Ausführliches Regelwerk (PDF)“ – sobald die neueste Fassung fertig ist.

---

# IMPRESSUM (`/impressum`) und DATENSCHUTZERKLÄRUNG (`/datenschutz`)
Bestehenden Text unverändert übernehmen. Nur Design anpassen.

---

# FOOTER (unten, auf jeder Seite)

**Interreligiöse Werkstatt**
Lernen durch Begegnung
Ein Projekt von Forum Dialog e.V. in Kooperation mit EKBO, Erzbistum Berlin und House of One.

Gefördert durch die Senatsverwaltung für Kultur und Gesellschaftlichen Zusammenhalt
[Förderlogo hier ergänzen]

**Kontakt**
- E-Mail: werkstatt@forumdialog.org
- Instagram: werkstatt_forumdialog (mit Instagram-Icon, Link: https://www.instagram.com/werkstatt_forumdialog/)
- Standort: Anton-Wilhelm-Amo-Str. 34, 10117 Berlin

**Links** (Überschrift „Mehr“) – nur diese drei, der Rest steht schon im Menü:
- Regelwerk → `/regelwerk`
- Impressum → `/impressum`
- Datenschutzerklärung → `/datenschutz`

© 2026 Forum Dialog e.V. – Interreligiöse Werkstatt. Alle Inhalte vorbehaltlich juristischer Prüfung.

---

# OFFENE PUNKTE (nicht auf der Webseite anzeigen)
- [ ] Einheitlich „du“ oder „Sie“ auf der ganzen Webseite festlegen (FAQ duzt, Kontaktformular siezt) – mit der Leitung klären, dann in einem Schritt anpassen
- [ ] Datenschutzerklärung von der Datenschutz-Ansprechperson prüfen lassen: Angaben zu Ernährung/Unverträglichkeiten (Gesundheitsdaten) kommen per E-Mail über das Kontaktformular und werden nur für die Verpflegung genutzt
- [ ] Text der Seite „Werkstatt planen“ (Entwurf) von der Leitung freigeben lassen
- [ ] Team-Angaben (Grad, Funktion, Institution) mit den Personen abstimmen, v. a. Koordinationsteam; Johannes, Malte, Semiha: wirklich bei Forum Dialog angestellt?
- [ ] Regelwerk: Kurz-Sätze stammen aus einer alten Fassung – mit der neuesten Fassung abgleichen (Anzahl und Wortlaut der Regeln)
- [ ] Mit Prof. Körner klären, ob und wie er/der Lehrstuhl auf der Webseite genannt werden möchte
