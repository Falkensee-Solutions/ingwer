# Regeln für die KI in diesem Projekt (Interreligiöse Werkstatt)

Diese Regeln gelten für JEDE Aufgabe in diesem Projekt. Lies sie vor jeder Änderung.

## 1. Inhalte kommen NUR aus der Inhaltsdatei
- Die einzige Quelle für Texte, Menüpunkte, Seiten und Reihenfolge ist die Datei `Content/website-inhalte.md`.
- Erfinde KEINE Texte, Überschriften, Slogans, Termine, Namen, Zahlen, Preise, Zitate oder Links.
- Formuliere vorhandene Texte NICHT um, kürze sie nicht und „verbessere“ sie nicht. Übernimm sie wörtlich (nur offensichtliche Tippfehler korrigieren und mir sagen, welche).
- Wenn eine Information fehlt (z. B. „Details:“ ist leer), zeige den Platzhalter `[folgt]` an oder lass das Feld weg. Denk dir nichts aus.
- Wenn etwas unklar ist oder sich widerspricht: STOPP und frag nach, statt zu raten.

## 1b. Termine kommen NUR aus der Termin-Datei
- Alle Workshops und Werkstätten stehen in `Content/termine.md`. Schreibe Termine NIE direkt in den Code.
- Baue die Webseite so, dass sie `Content/termine.md` beim Bauen selbst einliest. Ein neuer Termin in der Datei soll ohne Code-Änderung auf der Webseite erscheinen.
- Ob ein Termin vergangen ist, wird automatisch am Datum erkannt (Zeitzone Europe/Berlin), und zwar im Browser der Besucher:innen. So stimmt die Anzeige auch, wenn die Seite länger nicht neu veröffentlicht wurde.
- Der Block „VORLAGE“ wird nie angezeigt.

## 2. Struktur ist fest vorgegeben
- Die Hauptnavigation hat genau diese Punkte in dieser Reihenfolge: **Startseite, Archiv, Über uns** und rechts einen hervorgehobenen **Button „Kontakt“**.
- Im Footer stehen: Kontakt, Regelwerk, Über uns, Impressum, Datenschutzerklärung.
- Füge keine weiteren Menüpunkte, Seiten oder Abschnitte hinzu, die nicht in `Content/website-inhalte.md` stehen.
- Jede Seite, die es gibt, muss über das Menü oder den Footer erreichbar sein. Es darf keine „versteckten“ Seiten geben.

## 3. Design: nach Content/design.md
- Halte dich an `Content/design.md` (Farben, Schrift, Logo, Bögen, Formen, Symbole). Keine anderen Farben oder Schriften.
- Grafiken (Logo, Formen, Symbole) nur aus `web/public/brand/` verwenden. Keine Bilder aus dem Internet, keine Stockfotos, keine KI-Bilder.
- Innerhalb dieser Vorgaben darfst du Abstände, Layout, Animationen und Anordnung frei gestalten.
- Design darf niemals Text verändern.

## 4. Sicherheit beim Arbeiten
- Lösche keine Seiten, Ordner oder Dateien, ohne vorher eine Liste zu zeigen und meine Zustimmung abzuwarten.
- Alte Adressen (URLs), die wegfallen, sollen per Weiterleitung (redirect in `next.config`) auf die passende neue Seite führen, damit keine Links ins Leere laufen.
- Impressum und Datenschutzerklärung: Text NICHT ändern, nur in das neue Design übernehmen.
- Ändere nichts außerhalb des Ordners `web/`, außer ich bitte ausdrücklich darum.
- Erkläre nach jeder Aufgabe in einfachem Deutsch (ohne Fachbegriffe), was du geändert hast und welche Dateien betroffen sind.
- Ich kann nicht programmieren. Wenn ich etwas im Terminal tun soll, gib mir den genauen Befehl zum Kopieren.

## 5. Sprache
- Die Webseite ist auf Deutsch. Gendern mit Doppelpunkt (z. B. „Teilnehmende“, „Gasthörer:innen“), so wie in der Inhaltsdatei.
- Antworte mir immer auf Deutsch.
