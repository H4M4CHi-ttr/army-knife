import { atlasGuide } from "../atlas-bleed-guide.ts";
import { spriteGuide } from "../sprite-grid-guide.ts";
import { gltfGuide } from "../gltf-accessor-guide.ts";
import { mipGuide } from "../mipmap-guide.ts";
import { dibGuide } from "../dib-stride-guide.ts";
import { pcmGuide } from "../pcm-offset-guide.ts";
import { sectorGuide } from "../sector-boundary-guide.ts";
import type { ToolId } from "../catalog.ts";
import type { GuideLabels, ToolGuide } from "../guide-schema.ts";

export const guideLabelsDe = {
  "usage": "Anleitung",
  "example": "Beispiel und Erläuterung",
  "exampleInput": "Beispieleingabe",
  "exampleResult": "Bedeutung des Ergebnisses",
  "limitations": "Unterstützte Eingaben und Grenzen",
  "languages": "Seitensprache",
  "allTools": "Alle Werkzeuge",
  "useTool": "Werkzeug auf dieser Seite verwenden",
  "javascript": "Sie können die Anleitung und Beispiele ohne JavaScript lesen. Aktivieren Sie JavaScript, um das Werkzeug zu bedienen.",
  "availability": "Diese Anleitung ist verfügbar, unabhängig davon, ob das Werkzeug aktiviert oder deaktiviert ist. Der interaktive Arbeitsbereich berücksichtigt die in diesem Browser gespeicherten Einstellungen.",
  "disabledTitle": "Dieses Werkzeug ist deaktiviert",
  "disabled": "Dieses Werkzeug ist in diesem Browser deaktiviert. Aktivieren Sie es in den Einstellungen, um es zu verwenden. Das Öffnen der Anleitung ändert Ihre Einstellungen nicht.",
  "privacy": "Tool-Eingaben bleiben im Arbeitsspeicher des Browsers; sie werden niemals übertragen, gespeichert oder der Seiten-URL hinzugefügt. Die App speichert ausschließlich Einstellungen. Es werden keine Analyse- oder Telemetriefunktionen verwendet."
} satisfies GuideLabels;

export const toolGuidesDe = {
  "sqlite-varint": {
    "introduction": "Negative rowids belegen neun Bytes. Alle acht Bits des neunten Bytes enthalten Daten.",
    "steps": [
      "Ändern Sie ein Feld, um das andere zu aktualisieren.",
      "Geben Sie eine vorzeichenbehaftete 64-Bit-Ganzzahl ein (max. 20 Zeichen).",
      "Ein minimales SQLite-Varint eingeben (1–9 Hex-Paare, optional ein Leerzeichen dazwischen)."
    ],
    "exampleInput": "300",
    "exampleResult": "300 belegt zwei Bytes, 82 2C.",
    "limitations": [
      "Ein Wert. Eingaben über 26 Zeichen werden gelöscht."
    ]
  },
  "iso-week": {
    "introduction": "Wochen beginnen montags (1). Woche 1 enthält den ersten Donnerstag des Jahres.",
    "steps": [
      "YYYY-MM-DD oder YYYY-Www-D eingeben.",
      "Tag auswählen, um sein Wochendatum zu sehen."
    ],
    "exampleInput": "2021-01-01",
    "exampleResult": "2020-W53-5 ist Freitag in Woche 53 des Jahres 2020.",
    "limitations": [
      "Eingaben über 10 Zeichen werden gelöscht.",
      "Ein Strich kennzeichnet Daten außerhalb von 0001–9999."
    ]
  },
  "a1-range": {
    "introduction": "Indizes beginnen bei null. Der Anfang zählt mit, das Ende nicht.",
    "steps": [
      "B2:D5 oder $A$1 ohne Blattnamen eingeben.",
      "Zellanzahl prüfen und JSON kopieren."
    ],
    "exampleInput": "B2:D5",
    "exampleResult": "4 Zeilen × 3 Spalten = 12 Zellen.",
    "limitations": [
      "Eingaben über 25 Zeichen werden gelöscht.",
      "Nur Indizes. Vor Nutzung sheetId ergänzen und Blattgröße prüfen."
    ]
  },
  "atlas-bleed": atlasGuide("de"),
  "sprite-grid": spriteGuide("de"),
  "gltf-accessor": gltfGuide("de"),
  "mipmap": mipGuide("de"),
  "dib-stride": dibGuide("de"),
  "pcm-offset": pcmGuide("de"),
  "sector-boundary": sectorGuide("de"),
  "cpu-affinity": {
    "introduction": "Bit 0 wählt CPU 0. Überschneidungen zählen nur einmal.",
    "steps": [
      "0-3,8 oder 0x10 eingeben. 10 allein bedeutet CPU 10.",
      "Anzahl prüfen und Maske oder Liste kopieren."
    ],
    "exampleInput": "0-3,8,10-11",
    "exampleResult": "0xd0f wählt sieben CPUs.",
    "limitations": [
      "Eingaben über 1024 Zeichen werden gelöscht.",
      "Keine Hardwareerkennung oder Änderung der Affinität."
    ]
  },
  "css-width": {
    "introduction": "Ist min-width größer als max-width, hat min-width Vorrang.",
    "steps": [
      "Geben Sie 1 bis 4 Ziffern ein (0–9999 px). Für max-width ist auch none möglich.",
      "Geben Sie Innenabstand und durchgezogene Rahmenbreite pro Seite an.",
      "Vergleichen Sie Inhalts- und Gesamtbreite beider Boxen."
    ],
    "exampleInput": "width: 400px; min-width: 320px; max-width: 280px; padding: 16px; border: 2px solid;",
    "exampleResult": "Das Minimum von 320 px gilt. Die Gesamtbreite beträgt 356 px bei content-box und 320 px bei border-box.",
    "limitations": [
      "Feste Pixelwerte für einen normalen Block. Beide Balken haben denselben Maßstab. Außenabstände sind ausgeschlossen.",
      "Die Rahmenbox ist mindestens so breit wie Innenabstände und Rahmen zusammen."
    ]
  },
  "stacking-context": {
    "introduction": "A bildet einen Stapelkontext. A und B werden als Gruppe mit C verglichen. B liegt vor dem Hintergrund von A.",
    "steps": [
      "B ist ein Kind von A. C folgt auf derselben Ebene wie A.",
      "Geben Sie auto oder 1 bis 4 Ziffern mit optionalem Minuszeichen ein.",
      "Wechseln Sie A zwischen 0 und auto und vergleichen Sie die Überlappung."
    ],
    "exampleInput": "A: 0, B: 999, C: 1",
    "exampleResult": "C liegt vorne. Bei auto für A rückt B nach vorne.",
    "limitations": [
      "Nur diese drei absolut positionierten Boxen werden dargestellt. Bei gleichem Rang im selben Kontext gilt die Baumreihenfolge."
    ]
  },
  "object-fit": {
    "introduction": "Testen Sie ein Thumbnail-Layout mit einer synthetischen Landschaft. Eine Bilddatei ist nicht nötig.",
    "steps": [
      "Geben Sie die Bildabmessungen und die Größe der Inhaltsbox in CSS-Pixeln ein.",
      "Wählen Sie einen Anpassungsmodus und bewegen Sie den horizontalen und vertikalen Schieberegler.",
      "Vergleichen Sie beide Ansichten und kopieren Sie die Deklarationen in Ihre Bild-CSS-Regel."
    ],
    "exampleInput": "1600 × 900 → 600 × 600 · cover · 50% 50%",
    "exampleResult": "Zentriertes cover zeigt die mittleren 900 × 900 Pixel ab x = 350.",
    "limitations": [
      "Jede Achse akzeptiert 0–100 % in 1-%-Schritten. Legen Sie die Elementgröße separat fest.",
      "Werte werden auf 3 Nachkommastellen gerundet. Sehr schmale Bereiche können in der Vorschau verschwinden."
    ]
  },
  "dns-serial": {
    "introduction": "Prüfen Sie eine vorgeschlagene SOA-Änderung vor der Veröffentlichung einer Zone.",
    "steps": [
      "Geben Sie die aktuelle SOA-Seriennummer ein.",
      "Geben Sie die vorgeschlagene Seriennummer dezimal ein.",
      "Prüfen Sie Reihenfolge und Bereiche neuerer Seriennummern."
    ],
    "exampleInput": "4294967294 → 1",
    "exampleResult": "1 ist um 3 Schritte neuer, da 0 auf 4294967295 folgt.",
    "limitations": [
      "Es werden nur die beiden angegebenen Zahlen verglichen. Es werden keine DNS-Anfragen gesendet.",
      "RFC 1982 behandelt Vorwärtsabstände von 1 bis 2147483647 als neuer. Bei 2147483648 ist die Reihenfolge undefiniert."
    ]
  },
  "pg-numeric": {
    "introduction": "Prüfen Sie eine PostgreSQL-Spalte vom Typ NUMERIC(p,s) oder DECIMAL(p,s), bevor Sie Daten importieren oder die Genauigkeit verkleinern.",
    "steps": [
      "Geben Sie eine Dezimalzahl mit oder ohne Vorzeichen in ASCII-Ziffern und bei Bedarf einem Dezimalpunkt ein.",
      "Legen Sie Genauigkeit p und Skala s fest. Wenn s größer als p ist, passen nur Nachkommawerte nahe Null.",
      "Vergleichen Sie den gerundeten Kandidaten mit dem Spaltenlimit. Kopieren ist nur verfügbar, wenn der Wert passt."
    ],
    "exampleInput": "NUMERIC(5, 2)\n999.995",
    "exampleResult": "999.995 wird auf 1000.00 gerundet und überschreitet das Limit 999.99. Erhöhen Sie p auf 6, um den Wert bei gleicher Skala zu speichern.",
    "limitations": [
      "Bis zu 2.048 Zeichen. Keine Exponentialschreibweise, keine Sonderwerte, kein SQL, keine Datenbankverbindung und keine weiteren Spalten-Constraints.",
      "PostgreSQL 15+ rundet zuerst auf die Skala und bei exakt halben Werten von Null weg. Eine negative Skala rundet links vom Dezimalpunkt."
    ]
  },
  "frame-timecode": {
    "introduction": "Finden Sie denselben Schnitt in einem Schnittprogramm oder einer nummerierten Bildsequenz. Das erste Bild hat Index 0 und Framenummer 1.",
    "steps": [
      "Wählen Sie die Video-Bildrate. Wählen Sie bei 29.97 oder 59.94 DF für Drop-Frame oder NDF für Non-Drop-Frame.",
      "Geben Sie einen 1–7-stelligen Index ab 0 ein oder verwenden Sie HH:MM:SS:FF (HH:MM:SS;FF für DF).",
      "Gehen Sie bildweise vor oder zurück, um den Schnitt zu prüfen. Kopieren übernimmt nur den umgerechneten Index oder Timecode."
    ],
    "exampleInput": "29.97 DF\n1799",
    "exampleResult": "Index 1799 ist 00:00:59;29. Ein Frame weiter ergibt Index 1800 bei 00:01:00;02.",
    "limitations": [
      "Nur konstante Bildrate, Start bei Null und ein einzelner 24-Stunden-Timecode-Zyklus. Es werden weder Videos noch Timecode-Spuren gelesen.",
      "Die verstrichene Zeit ist der Beginn des Frames, auf Millisekunden gerundet. Eine Timecode-Marke ist keine Stoppuhr.",
      "DF überspringt Nummern, keine Bilder. Außer bei jeder zehnten Minute beginnt jede Minute mit dem Frame 02 (29.97 DF) / 04 (59.94 DF)."
    ]
  },
  "cidr-aggregate": {
    "introduction": "Fassen Sie eine erfasste Präfixliste zur kleinsten äquivalenten Menge zusammen, ohne ihre Adressabdeckung zu erweitern.",
    "steps": [
      "Geben Sie ausgerichtete IPv4- oder IPv6-CIDRs als JSON-String-Array ein. Verwenden Sie eine Adressfamilie und ein explizites Dezimalpräfix; gesetzte Host-Bits werden abgelehnt.",
      "Duplikate und enthaltene Blöcke zählen einmal. Eine Zusammenführung erfolgt nur, wenn die exakte Vereinigung unverändert bleibt; es werden niemals Lücken gefüllt oder Host-Bits stillschweigend maskiert. Die Ausgabe ist numerisch sortiert und minimal. IPv4-abgebildetes IPv6 bleibt IPv6 und behält die vorhandene gemischte Schreibweise bei.",
      "Kopieren Sie die vollständige, mit Zeilenumbruch abgeschlossene CIDR-Liste oder den vollständigen JSON-Bericht explizit oder laden Sie sie herunter. Das JSON enthält Adressfamilie, Eingabeanzahl, jedes Präfix und jeden Endpunkt sowie die exakten dezimalen Adressanzahlen."
    ],
    "exampleInput": "[\n  \"192.0.2.0/25\",\n  \"192.0.2.128/25\",\n  \"192.0.2.64/26\",\n  \"192.0.2.0/25\",\n  \"198.51.100.0/24\"\n]",
    "exampleResult": "Fünf IPv4-Eingaben werden auf 192.0.2.0/24 und 198.51.100.0/24 zusammengefasst, was insgesamt 512 eindeutige Adressen ergibt. Das IPv6-Beispiel wird auf 2001:db8::/64 mit genau 18446744073709551616 Adressen zusammengefasst.",
    "limitations": [
      "Nur Adressmengen-Vereinigung, keine Routing- oder Firewall-Richtlinie. Anzahlen umfassen jede Adresse, nicht nur nutzbare Hosts. Keine Prüfung auf Erreichbarkeit, Eigentümerschaft, ACL-Reihenfolge, Berechtigungen oder Deployment-Validierung. Rohe Intervalle, Subtraktion und Schnittmengen liegen außerhalb dieses Werkzeugs; gemischte Adressfamilien werden abgelehnt.",
      "1–128 JSON-Strings; rohe UTF-8-Eingabe bis 8.192 Bytes; jedes CIDR 64 ASCII-Zeichen. Erfordert ein explizites Dezimalpräfix ohne Leerzeichen, Zonen, Klammern, Netzmasken oder führende Nullen in IPv4. Jedes ungültige Element verhindert jegliche Ausgabe; seine erste Position wird angezeigt. Bis zu 2.048 UTF-16-Einheiten wird sofort aktualisiert; größere Eingaben warten 800 ms oder auf manuelles Anwenden mit Abbruchmöglichkeit. Höchstens 128 vollständige Präfixe, 128 KiB JSON und 8 KiB Klartext; keine Kürzung. CR-/CRLF-Importe und -Einfügungen behalten die Original-Bytes in einer schreibgeschützten Vorschau bei; zum erneuten Bearbeiten ersetzen.",
      "Eingaben, Dateien und Ergebnisse bleiben im Arbeitsspeicher und werden beim Werkzeug-/Sprachwechsel oder Neuladen gelöscht. Keine API, kein Netzwerk-Lookup, keine Telemetrie, keine externen Schriftarten, kein URL-Eingabestatus und keine persistente Eingabespeicherung. Kopieren/Herunterladen erfolgt nur auf Anforderung."
    ]
  },
  "git-status": {
    "introduction": "Fügen Sie die Ausgabe von git status --porcelain=v1 ein. Fügen Sie --ignored hinzu, um ignorierte Einträge einzuschließen.",
    "steps": [
      "Verwenden Sie zeilenbasiertes Porcelain v1 ohne Branch- oder Stash-Header. Git gibt nichts aus, wenn es keine zu meldenden Einträge gibt.",
      "Anführungszeichen und Backslash-Escape-Sequenzen bleiben so erhalten, wie Git sie ausgegeben hat. Der Pfeil trennt den ursprünglichen Pfad vom Zielpfad.",
      "Ein Eintrag kann sowohl als vorgemerkt (staged) als auch als nicht vorgemerkt (unstaged) zählen. Konflikte zählen separat, und Verzeichnisse zählen jeweils als ein Eintrag."
    ],
    "exampleInput": "MM src/app.ts\nA  tests/app.test.ts\nR  \"old -> notes.md\" -> \"release notes.md\"\nUU src/config.ts\n?? scratch/\n!! build/",
    "exampleResult": "Sechs Einträge: drei vorgemerkt (staged), einer nicht vorgemerkt (unstaged), einer unversioniert (untracked), einer ignoriert und einer im Konflikt.",
    "limitations": [
      "Bis zu 32 KiB UTF-8-Text und 200 Einträge. LF und CRLF werden unterstützt."
    ]
  },
  "git-branch": {
    "introduction": "Prüfen Sie wörtliche Branch-Namen und lassen Sie sich ungültige Syntax erklären, ohne ein Repository zu kontaktieren.",
    "steps": [
      "Geben Sie ein JSON-String-Array ein. Leerzeichen, Groß-/Kleinschreibung und Unicode-Schreibweise bleiben exakt erhalten.",
      "Wörtliche Branches erlauben einstufige Namen und U+0040, lehnen aber HEAD und einen führenden Bindestrich ab. Abgelehnt werden leere, mit Punkt beginnende oder mit .lock endende Komponenten, aufeinanderfolgende Punkte, ein abschließender Punkt, Reflog-Syntax, ASCII-Steuerzeichen/Leerzeichen/DEL sowie ~ ^ : ? * [ oder Backslash. Keine Bereinigung von Leerzeichen, Reparatur oder Normalisierung.",
      "Kopieren Sie das vollständige JSON explizit oder laden Sie es herunter: Originalnamen, UTF-8-Byte-Anzahlen, Gültigkeit, vollständige Refs (null bei Ungültigkeit), stabile Fehlercodes und Gesamtzahlen über die gesamte Eingabe."
    ],
    "exampleInput": "[\n  \"feature/checkout\",\n  \"release/v2.1\",\n  \"HEAD\",\n  \"topic..draft\",\n  \"build.lock/job\",\n  \"@\",\n  \"refs/heads/main\"\n]",
    "exampleResult": "Sieben Namen: vier gültig, drei ungültig. HEAD ist reserviert; topic..draft und build.lock/job verletzen die Syntax. U+0040 ist ein gültiger wörtlicher Branch-Name. Ein vollständig aussehender Name erhält ein weiteres Präfix refs/heads/.",
    "limitations": [
      "Nur Syntaxprüfung: keine Prüfung auf Existenz, Berechtigungen, Regeln von Remote-Hosting-Diensten, Präfix-Kollisionen, Dateisystem-Portabilität oder Shell-Sicherheit. Keine Historien-Expansion und keine Befehlsausführung. Vollständig aussehende Refs sind wörtliche Namen: refs/heads/main wird zu refs/heads/refs/heads/main. Ein gültiger Name beweist nicht, dass das Erstellen des Branches erfolgreich sein wird.",
      "1–128 JSON-Strings, Roheingabe 8.192 UTF-8-Bytes, jeder Name 512 Bytes; dies sind Werkzeuglimits, keine Git-Limits. Isolierte Surrogate, BOM, fehlerhaftes JSON, Nicht-Strings und Limitverletzungen schlagen ohne Teilausgabe fehl. Bis zu 2.048 UTF-16-Einheiten wird sofort aktualisiert; größere Eingaben warten 800 ms oder auf manuelles Anwenden und können abgebrochen werden. Die Tabelle zeigt eine Vorschau von 32 Zeilen; das vollständige JSON ist auf 128 KiB begrenzt. CR-/CRLF-Einfügungen/-Importe bewahren die Original-Bytes in einer schreibgeschützten Vorschau; ersetzen Sie den Inhalt, um die Bearbeitung fortzusetzen.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden beim Werkzeug-/Sprachwechsel oder Neuladen gelöscht. Dateien werden lokal gelesen. Es werden kein Repository, keine API, keine Telemetrie und keine externen Schriftarten kontaktiert. Eingaben und Ergebnisse gelangen niemals in eine URL oder einen persistenten Speicher. Kopieren/Herunterladen erfolgt nur auf Anforderung."
    ]
  },
  "csv-key-diff": {
    "introduction": "Verwenden Sie dieses Werkzeug, um zwei Exporte nach einer Migration oder einem Import zu prüfen. Lesen Sie zuerst die Schema-Zusammenfassung und prüfen Sie anschließend die Zeilen, um zu sehen, welche Werte sich geändert haben.",
    "steps": [
      "Fügen Sie beide Tabellen ein oder importieren Sie sie. Stellen Sie jeweils das Format ein und wählen Sie dann eine oder mehrere gemeinsame Spalten als Schlüssel aus.",
      "Der Download enthält alle Änderungen. Formelähnlicher Text und Werte, die mit einem Apostroph beginnen, erhalten einen schützenden Apostroph. Importieren Sie Spalten als Text, um IDs in Tabellenkalkulationen zu erhalten."
    ],
    "exampleInput": "Before\nid,name,legacy\n001,Ada,x\n002,Lin,y\n\nAfter\nid,name,region\n003,Jo,EU\n001,Ada Lovelace,UK",
    "exampleResult": "Der Wert name für 001 wurde geändert, 002 wurde entfernt und 003 wurde hinzugefügt. Die Spalte legacy wurde entfernt und region wurde hinzugefügt.",
    "limitations": [
      "Die Reihenfolge von Zeilen und Spalten beeinflusst den Abgleich nicht. Hinzugefügte und entfernte Spalten werden separat aufgeführt und ihre Zellen zählen bei abgeglichenen Zeilen als Änderungen.",
      "Jede Eingabe erlaubt bis zu 256 KiB, 5.000 Datensätze, 32 Spalten und 20.000 Datenzellen. Größere Vergleiche warten 800 ms oder können manuell angewendet und abgebrochen werden.",
      "Daten bleiben im Arbeitsspeicher des Browsers. Nur der explizite CSV-Download schreibt Ergebnisse in eine Datei."
    ]
  },
  "binary-hex": {
    "introduction": "Prüfen Sie die exakten Bytes einer Datei, ohne sie als Text zu öffnen oder an andere Dienste zu senden. Kopieren Sie die aktuelle Seite als Klartext-Hex-Dump und wählen Sie einen Treffer-Offset aus, um direkt dorthin zu springen.",
    "steps": [
      "Öffnen Sie eine lokale Binärdatei oder fügen Sie vollständige hexadezimale Byte-Paare ein. Nur ASCII-Leerzeichen, Tabulator, CR und LF können Paare trennen.",
      "Verwenden Sie Dezimalzahlen oder 0x-Hexadezimalzahlen. Jede Seite beginnt am exakten Offset und zeigt bis zu 512 Bytes an.",
      "Wählen Sie einen Startwert und eine Länge in Bytes als Dezimal- oder 0x-Hexadezimalzahl. Die Suche deckt nur diesen Bereich bis zu 4 MiB ab und schließt überlappende Treffer ein."
    ],
    "exampleInput": "41 72 6D 79 20 4B 6E 69 66 65 00 FF 20 E6 97 A5 E6 9C AC 0A C2 A9",
    "exampleResult": "Byte 10 ist NUL (00). Byte 11 ist FF, was ungültiges UTF-8 ist. Die Suche nach E6 ab Byte 0 über 22 Bytes findet 0x0000000d und 0x00000010.",
    "limitations": [
      "Dateien bis zu 1 TiB. Hex-Text bis zu 65.536 Zeichen einschließlich Trennzeichen.",
      "Geben Sie 1–256 vollständige Byte-Paare ein, bis zu 1.024 Zeichen einschließlich Trennzeichen.",
      "Jede Seite wird separat dekodiert. Fehlerhafte oder getrennte Sequenzen erzeugen . Steuer- und Formatierungszeichen werden als Escape-Sequenzen dargestellt. Nicht druckbare ASCII-Bytes erscheinen im Dump als Punkte.",
      "Die Ansicht liest nur den angeforderten Ausschnitt, höchstens 512 Bytes. Suchen bis 4 KiB laufen sofort. Größere Suchen nutzen eine automatische Verzögerung von 800 ms oder manuelles Anwenden mit Abbruchmöglichkeit und einem Zeitlimit von 5 Sekunden. Es werden die ersten 64 Treffer-Offsets angezeigt; die Anzahl bezieht sich auf den gesamten angeforderten Bereich.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher des Browsers. Ein explizites Kopieren enthält nur die aktuelle Hex-/ASCII-Seite."
    ]
  },
  "gitignore": {
    "introduction": "Sehen Sie in der Vorschau, welche nicht verfolgten Pfade Git ignorieren würde. Nutzen Sie die gemeldete Regelnummer, um unerwartete Treffer zu finden oder zu erkennen, welches übergeordnete Verzeichnis eine Negierung verhindert.",
    "steps": [
      "Fügen Sie die Wurzel-.gitignore und einen relativen Pfad pro Zeile ein. Verwenden Sie / zwischen Komponenten und beenden Sie Verzeichnispfade mit /.",
      "Backslashes in Kandidatenpfaden als Windows-Trennzeichen behandeln",
      "Bericht als JSON herunterladen"
    ],
    "exampleInput": "Root .gitignore rules\n# Build artifacts\nbuild/\n!build/keep.txt\n*.log\n!keep.log\n/docs/**/draft?.md\n\nCandidate paths\nbuild/keep.txt\nlogs/run.log\nlogs/keep.log\ndocs/notes/draft1.md\ndocs/guide.md",
    "exampleResult": "build/keep.txt wird ignoriert, weil build/ in Zeile 2 ignoriert wird. logs/keep.log wird durch Zeile 5 eingeschlossen und docs/notes/draft1.md wird durch Zeile 6 ignoriert.",
    "limitations": [
      "Für jeden Pfad gewinnt die letzte passende Regel. Ist ein übergeordnetes Verzeichnis ignoriert, entscheidet das der Wurzel am nächsten liegende ignorierte Verzeichnis über das Ergebnis. Dieser Test unterscheidet Groß- und Kleinschreibung und wendet eine einzelne Wurzel-Regeldatei auf nicht verfolgte Pfade an. Verschachtelte und globale Regeln, verfolgte Dateien sowie Symlinks liegen außerhalb des Funktionsumfangs.",
      "Pfade dürfen bis zu 32 Komponenten haben und keine leeren Komponenten sowie kein . oder .. enthalten. Leerzeichen sind signifikant. Aktivieren Sie bei Windows-Pfaden die Trennzeichen-Umwandlung nur für die Kandidaten und lassen Sie Laufwerksbuchstaben sowie UNC-Präfixe weg.",
      "Beide Eingaben akzeptieren UTF-8 mit LF oder CRLF. Ein BOM am Anfang der Regeldatei wird übersprungen. Große Läufe nutzen einen abbrechbaren Worker mit 800 ms automatischer Anwendung, manuellem Anwenden und einem Zeitlimit von 5 Sekunden. Bei Überschreitung des Arbeitslimits wird kein Bericht erzeugt.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher des Browsers. Nutzen Sie den JSON-Download, um lokal eine Kopie zu speichern."
    ]
  },
  "hreflang": {
    "introduction": "Verwenden Sie dieses Werkzeug vor der Veröffentlichung lokalisierter Seiten oder bei der Fehlersuche nach einem fehlenden Rückverweis. Kopieren Sie den tatsächlichen head-Bereich jeder Version, die Sie vergleichen möchten.",
    "steps": [
      "Geben Sie die absolute HTTP(S)-URL jeder Seite ein und fügen Sie deren HTML-head oder das vollständige Dokument ein.",
      "Keine der beiden Quellen kann Rückverweise von Zielen außerhalb dieses Paares verifizieren."
    ],
    "exampleInput": "Page A\nhttps://example.test/ja/\n<head>\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">\n</head>\n\nPage B\nhttps://en.example.test/guide/?edition=2&view=full\n<link rel=\"alternate\" hreflang=\"ja\" href=\"https://example.test/ja/\">\n<link rel=\"alternate\" hreflang=\"en\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"x-default\" href=\"https://en.example.test/guide/?edition=2&amp;view=full\">\n<link rel=\"alternate\" hreflang=\"ko\" href=\"https://example.test/ko/\">",
    "exampleResult": "Die beiden Seiten führen dieselben japanischen und englischen Ziel-URLs auf. Der Fallback teilt sich die englische URL. Das koreanische Ziel ist nicht verifiziert.",
    "limitations": [
      "Geprüft werden Sprach-, Schrift- und Regionsformate. Code-Zuweisungen, Live-Seiten, Header, Sitemaps und Indexierung sind nicht Teil der Prüfung.",
      "Jede HTML-Quelle ist auf 64 KiB und 64 Deklarationen begrenzt. URLs und Sprachwerte sind auf 2.048 bzw. 64 UTF-8-Bytes begrenzt. Ab insgesamt 4.096 UTF-16-Einheiten wartet die Prüfung 800 ms oder kann manuell angewendet und abgebrochen werden.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher des Browsers. Es wird kein HTML gerendert und keine Ressource daraus angefordert."
    ]
  },
  "icalendar": {
    "introduction": "Prüfen Sie Termine, Zeitzonenbezeichner und Wiederholungsdefinitionen aus einer lokalen iCalendar-Datei (.ics) oder eingefügtem Text.",
    "steps": [
      "Öffnen Sie eine UTF-8-kodierte .ics-Datei oder fügen Sie deren Inhalt ein. Klappen Sie einen Termin auf, um seine Felder und die ursprüngliche Wiederholungsinstanz zu sehen.",
      "Dies ist ein RFC-5545-Termin-Inspektor. Er zeigt erfasste Daten und Wiederholungsdefinitionen an, ohne Zeitzonen umzurechnen oder Instanzen auszurollen. Diagnosen decken ausgewählte Felder ab. Prüfen Sie die Originaldatei für weitere Eigenschaften und Komponenten.",
      "Kopieren Sie den vollständigen Prüfbericht oder laden Sie ihn herunter. Vorschaulimits und etwaige ausgelassene Diagnosen werden oben angezeigt."
    ],
    "exampleInput": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Army Knife//Synthetic Calendar//EN\nBEGIN:VTIMEZONE\nTZID:Example/Office\nBEGIN:STANDARD\nDTSTART:20260101T000000\nTZOFFSETFROM:+0900\nTZOFFSETTO:+0900\nEND:STANDARD\nEND:VTIMEZONE\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;TZID=Example/Office:20261125T090000\nSUMMARY:Planning\\,\n  review\nRRULE:FREQ=WEEKLY;COUNT=4\nEXDATE;TZID=Example/Office:20261202T090000\nEND:VEVENT\nBEGIN:VEVENT\nUID:planning@example.invalid\nDTSTAMP:20261101T000000Z\nRECURRENCE-ID;TZID=Example/Office:20261209T090000\nDTSTART;TZID=Example/Office:20261209T110000\nSUMMARY:Moved planning\nEND:VEVENT\nBEGIN:VEVENT\nUID:all-day@example.invalid\nDTSTAMP:20261101T000000Z\nDTSTART;VALUE=DATE:20261126\nDTEND;VALUE=DATE:20261127\nSUMMARY:Office closure\nEND:VEVENT\nEND:VCALENDAR",
    "exampleResult": "Das Beispiel enthält einen wöchentlichen Termin, einen verschobenen Einzeltermin, eine ganztägige Schließung und die Zeitzone Example/Office.",
    "limitations": [
      "Die Limits betragen 256 KiB Eingabe, 8.192 physische Zeilen, 8.192 UTF-16-Einheiten pro entfalteter Zeile, 512 Komponenten, Verschachtelungstiefe 8 und 1 MiB JSON. Eingaben über 4.096 UTF-16-Einheiten warten 800 ms oder können manuell angewendet werden. Die Worker-Ausführung bricht nach 5 Sekunden ab und kann manuell gestoppt werden.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden beim Navigieren oder Neuladen gelöscht. Die Datei wird lokal eingelesen. Es wird auf keine entfernten Ressourcen oder Kalenderdienste zugegriffen."
    ]
  },
  "redis-slots": {
    "introduction": "Berechnen Sie die Slots und Hash-Tags erfasster UTF-8-Keys und vergleichen Sie deren Platzierung, ohne sich mit Redis zu verbinden.",
    "steps": [
      "Geben Sie ein JSON-Array aus Strings ein. Verwenden Sie einen leeren String für einen leeren Key; Leerzeichen und maskierte Steuerzeichen sind Teil des Keys.",
      "Hasht wird der nicht-leere Text zwischen der ersten öffnenden geschweiften Klammer und der nächsten schließenden geschweiften Klammer; andernfalls wird der gesamte Key gehasht. Ein leeres erstes Paar verhindert die Suche nach einem späteren Tag. CRC16/XMODEM modulo 16384 ergibt die Slots 0–16383. Text wird niemals getrimmt oder normalisiert.",
      "Kopieren Sie den vollständigen JSON-Bericht explizit oder laden Sie ihn herunter, einschließlich Original-Keys, ausgewählter Tags, Byte-Anzahlen, vierstelligem hexadezimalem CRC16, ganzzahliger Slots und Slot-Gesamtsummen der gesamten Eingabe."
    ],
    "exampleInput": "[\"{user1000}.following\", \"{user1000}.followers\", \"foo{}{bar}\", \"foo{{bar}}zap\", \"\"]",
    "exampleResult": "Die ersten beiden Beispiel-Keys wählen user1000 und teilen sich Slot 3443. Ein leeres erstes Klammerpaar hasht den gesamten Key; verschachtelte Klammern wählen den ersten inneren Bereich. Der leere Key ergibt Slot 0.",
    "limitations": [
      "Nur lokale Slot-Arithmetik. Gleiche Slots können kollidieren und beweisen weder gleiche Keys noch Key-Existenz, Node-Platzierung, Verfügbarkeit oder Befehlsausführungserfolg. Nur UTF-8-Text-Keys; beliebige binäre Keys und Glob-Pattern-Slot-Optimierung liegen außerhalb dieses Werkzeugs.",
      "1–128 JSON-Strings; Roheingabe 8.192 UTF-8-Bytes; jeder dekodierte Key 1.024 Bytes. Leere Keys und maskiertes NUL/CR/LF werden unterstützt. Isolierte Surrogate, BOM, fehlerhaftes JSON und Nicht-Strings werden ohne Teilausgabe abgelehnt. Bis zu 2.048 UTF-16-Einheiten wird sofort angewendet; größere Eingaben warten 800 ms oder auf manuelles Anwenden mit Abbruchmöglichkeit. Die beschriftete Tabelle zeigt 32 Zeilen; das vollständige JSON ist auf 64 KiB begrenzt. CR-/CRLF-Einfügungen und -Importe behalten Original-Bytes in einer geschützten schreibgeschützten Vorschau bei; nutzen Sie das Ersetzen, um weiter zu bearbeiten.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden beim Werkzeug-/Sprachwechsel oder Neuladen gelöscht. Dateien werden lokal gelesen; ein BOM bleibt zur Ablehnung erhalten. Es werden kein Server, keine Analyse-Tools und keine Telemetrie kontaktiert. Keine Eingabe und kein Ergebnis wird in einer URL oder einem persistenten Speicher abgelegt. Kopieren/Herunterladen erfolgt nur auf Anforderung."
    ]
  },
  "websocket-accept": {
    "introduction": "Berechnen Sie den erwarteten Sec-WebSocket-Accept-Wert aus einem erfassten Client-Key und vergleichen Sie eine Antwort lokal, ohne eine Verbindung zu öffnen.",
    "steps": [
      "Fügen Sie Feldwerte ohne Header-Namen ein. Lassen Sie die Antwort vollständig leer, um nur zu berechnen. Kleine Änderungen werden sofort angewendet.",
      "Kopieren Sie den vollständigen JSON-Bericht und den erwarteten Antwort-Header separat oder laden Sie sie herunter. Der Header allein ist keine vollständige HTTP-Antwort."
    ],
    "exampleInput": "Sec-WebSocket-Key → dGhlIHNhbXBsZSBub25jZQ==\nSec-WebSocket-Accept → s3pPLMBiTxaQ9kYGzzhZRbK+xOo=",
    "exampleResult": "Der öffentliche RFC-6455-Beispiel-Key dGhlIHNhbXBsZSBub25jZQ== erzeugt s3pPLMBiTxaQ9kYGzzhZRbK+xOo=. Die erfasste Beispiel-Antwort stimmt überein; es wird keine Netzwerkanfrage gesendet.",
    "limitations": [
      "Accept = Base64(SHA-1(kodierter Key + GUID)). Gehasht wird der ASCII-Base64-Key-Text, nicht die dekodierte Nonce. SHA-1 ist der festgelegte Protokollschritt aus RFC 6455.",
      "Es werden nur diese beiden erfassten Feldwerte geprüft. Eine Übereinstimmung validiert keinen vollständigen Handshake, keine Peer-Identität, keine Nonce-Zufälligkeit, kein TLS, kein HTTP/2 extended CONNECT, keine Konnektivität und keine Frames. Es wird kein Socket geöffnet und es werden keine Keys generiert.",
      "Jede Roheingabe: 128 UTF-8-Bytes. Key: kanonisches Standard-Base64 mit Padding für 16 Bytes (24 Zeichen). Antwort: 20 Bytes (28 Zeichen). Nur äußere ASCII-Leerzeichen und -Tabulatoren werden entfernt. Ungleiche-Null-Füllbits, Base64URL, fehlendes Padding, Zeilenumbrüche, Header-Namen, Listen und andere Leerraumzeichen werden abgelehnt. Eine nur aus Leerraumzeichen bestehende Antwort ist ungültig; nur ein exakt leeres Feld lässt den Vergleich weg.",
      "Ein Abbruch beendet das Warten und verwirft späte Ergebnisse; die native Digest-Berechnung selbst kann dadurch nicht unterbrochen werden.",
      "Eingaben und Berichte bleiben im Arbeitsspeicher und werden beim Werkzeug-/Sprachwechsel oder Neuladen gelöscht. Explizit abgelegte UTF-8-Dateien werden lokal eingelesen; ein BOM bleibt erhalten und wird abgelehnt. Keine Anfragen, Protokolle, URLs oder persistente Speicherung für Eingaben/Ergebnisse. Kopieren und Herunterladen erfordern explizite Aktionen."
    ]
  },
  "http-accept": {
    "introduction": "Vergleichen Sie erfasste Accept-Bereiche mit angebotenen Content-Types: exakte q-Gewichte, Wildcard-Vorrang und Ausschlüsse, ganz ohne Anfragen.",
    "steps": [
      "Geben Sie den Accept-Wert und einen angebotenen Content-Type pro Zeile ein. Ein leeres vorhandenes Feld unterscheidet sich von einem fehlenden Feld.",
      "Die Spezifität bestimmt q vor der Rangfolge der Angebote. Ein exaktes q=0 überschreibt ein positives Wildcard; ein fehlendes q bedeutet 1. Gewichte verwenden exakte Tausendstel.",
      "Vergleichen Sie die maßgeblichen Bereiche und exakten q-Werte und kopieren oder laden Sie bei Bedarf den vollständigen JSON-Bericht explizit herunter."
    ],
    "exampleInput": "text/*;q=0.5, text/html;q=0, application/json, application/*;q=0.8, */*;q=0.1\n\ntext/html\ntext/plain; charset=utf-8\napplication/problem+json\napplication/json\nimage/png",
    "exampleResult": "application/json steht mit q=1 an erster Stelle. text/html wird trotz text/*;q=0.5 durch sein spezifisches q=0 ausgeschlossen.",
    "limitations": [
      "Literales ASCII-Parametermodell: Namen/Typ/Subtyp und charset-Werte ignorieren Groß-/Kleinschreibung; andere Werte stimmen nach dem Entfernen von Anführungszeichen exakt überein. Keine Standardparameter, Registry-Semantik, Suffix-/Charset-Aliase, Sprach- oder Kodierungsverhandlung. Nur */*- und type/*-Wildcards werden unterstützt. Widersprüchliche, gleich spezifische q-Werte löschen den Bericht als mehrdeutig.",
      "Positive Angebote werden nach q gereiht, wobei in dieser Vorschau die Angebotsreihenfolge bei Gleichstand entscheidet. Dies ist keine Garantie für die Auswahl eines Servers.",
      "Kein Treffer garantiert kein HTTP 406: Ein Server kann Accept ignorieren. Es wird kein Server kontaktiert oder getestet.",
      "Jede Roheingabe: 8 KiB UTF-8. Höchstens 32 Bereiche / 64 Komma-Slots, 32 Angebote / 64 LF- oder CRLF-Zeilen-Slots, 16 eindeutige Parameter / 32 Semikolon-Slots pro Eintrag. Leere Slots zählen mit. Über 2.048 kombinierten Zeichen: 800 ms Verzögerung, manuelle Übernahme oder Abbrechen des Wartens. Keine Teilergebnisse.",
      "Eingaben und Berichte bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Nur explizites Kopieren/Herunterladen exportiert JSON. Keine Eingabe gelangt in Anfragen, URLs, Speicher oder Protokolle."
    ]
  },
  "http-link": {
    "introduction": "Untersuchen Sie erfasste Paginierungsziele, Relationen und geordnete Link-Parameter lokal, ohne URLs abzurufen.",
    "steps": [
      "Fügen Sie einen kombinierten Feldwert ohne Link: oder Zeilenumbrüche ein. Verbinden Sie mehrere Werte mit Kommas. Kleine Änderungen werden sofort übernommen.",
      "Lesen Sie das unaufgelöste Ziel, das erste rel und jeden Parameter ab. Kopieren oder laden Sie JSON bei Bedarf explizit herunter."
    ],
    "exampleInput": "<https://api.example.invalid/items?page=2&per_page=20>; rel=\"next\"; title=\"Next, page\", <?page=9>; rel=\"last\"; type=\"application/json\", </assets/site.css>; rel=\"preload stylesheet\"; as=style",
    "exampleResult": "Drei erfasste Ziele: nächste Seite, letzte Seite und ein Preload-/Stylesheet-Link. Das Komma in Anführungszeichen bleibt im title erhalten; relative Ziele bleiben unverändert.",
    "limitations": [
      "Nur Strukturprüfung. Ziele und anchor bleiben unaufgelöst; URI-Gültigkeit, Registry-Einträge, title*-Dekodierung und Attributsemantik werden nicht geprüft. Es werden keine Links verfolgt.",
      "Roh-UTF-8: 8 KiB; 32 Links; 64 Komma-Slots einschließlich leerer Slots; 32 Parameter pro Link. Über 2.048 Zeichen: 800 ms Verzögerung bzw. manuelle Übernahme mit Abbruch ausstehender Läufe. Keine Teilberichte.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher. Navigation, Sprachwechsel und Neuladen löschen sie. Nur explizites Kopieren/Herunterladen exportiert Ergebnisse."
    ]
  },
  "chrome-trace": {
    "introduction": "Jeder bestätigte Task enthält seine Ereignisposition, Prozess- und Thread-IDs, den Trace-Zeitstempel sowie die verstrichene Dauer.",
    "steps": [
      "Speichern Sie eine Aufzeichnung aus dem Performance-Panel der Chrome DevTools und öffnen Sie anschließend die .json- oder .json.gz-Datei hier. Die Analyse läuft in diesem Tab.",
      "Wählen Sie „Anwenden“ für eine sofortige Ausführung oder lassen Sie die automatische Übernahme aktiviert. Prüfen Sie die Dauer sowie eventuelle unsichere Datensätze."
    ],
    "exampleInput": "{\n  \"metadata\": {\n    \"source\": \"DevTools\",\n    \"dataOrigin\": \"TraceEvents\"\n  },\n  \"traceEvents\": [\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrRendererMain\"\n      }\n    },\n    {\n      \"ph\": \"M\",\n      \"cat\": \"__metadata\",\n      \"name\": \"thread_name\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"args\": {\n        \"name\": \"CrBrowserMain\"\n      }\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 50001\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 101,\n      \"tid\": 7,\n      \"ts\": 200000,\n      \"dur\": 50000\n    },\n    {\n      \"ph\": \"X\",\n      \"cat\": \"disabled-by-default-devtools.timeline\",\n      \"name\": \"RunTask\",\n      \"pid\": 202,\n      \"tid\": 7,\n      \"ts\": 100000,\n      \"dur\": 60000\n    }\n  ]\n}",
    "exampleResult": "Der Renderer-Task mit 50.001 µs wird gezählt. Der Task mit genau 50.000 µs und der Browser-Thread-Task werden ausgeschlossen.",
    "limitations": [
      "Bis zu 8 MiB JSON, 4 MiB gzip-Eingabe, 8 MiB nach der Dekompression, 50.000 Ereignisse, 250.000 JSON-Werte und 10 Sekunden Verarbeitungszeit.",
      "Verwendet Metadaten zu Renderer-Thread-Namen und vollständige RunTask-Ereignisse. Die Zeitmessung erfolgt in exakten ganzen Mikrosekunden. Erfasst alle identifizierten Renderer gemeinsam, einschließlich solcher aus separaten Frames oder Seiten."
    ]
  },
  "json-patch": {
    "introduction": "JSON Patch adressiert einzelne Werte über JSON Pointer. Jede Operation sieht das von der vorherigen hinterlassene Dokument, sodass Sie Array-Indizes und Vorbedingungen prüfen können, bevor Sie einen Patch anderswo anwenden.",
    "steps": [
      "Fügen Sie ein Basis-JSON-Dokument und ein Array von Patch-Operationen ein. Kleinere Änderungen werden sofort übernommen. Längere oder komplexere Eingaben warten 800 ms oder können manuell angewendet werden.",
      "Das Entfernen des Wurzelelements wird abgelehnt, da dann kein JSON-Dokument übrig bleibt. Eingaben und Ergebnisse bleiben in diesem Browser-Tab. Kopieren und Herunterladen sind erst verfügbar, wenn jede Operation erfolgreich war."
    ],
    "exampleInput": "Baseline JSON\n{\"items\":[\"a\",\"b\",\"c\"],\"meta\":{\"x/y\":{\"n\":1}}}\n\nJSON Patch operations\n[\n  {\n    \"op\": \"move\",\n    \"from\": \"/items/0\",\n    \"path\": \"/items/2\"\n  },\n  {\n    \"op\": \"test\",\n    \"path\": \"/items/0\",\n    \"value\": \"b\"\n  },\n  {\n    \"op\": \"copy\",\n    \"from\": \"/meta/x~1y\",\n    \"path\": \"/meta/snapshot\"\n  },\n  {\n    \"op\": \"replace\",\n    \"path\": \"/meta/x~1y/n\",\n    \"value\": 2\n  }\n]",
    "exampleResult": "{\"items\":[\"b\",\"c\",\"a\"],\"meta\":{\"x/y\":{\"n\":2},\"snapshot\":{\"n\":1}}}",
    "limitations": [
      "Unterstützt add, remove, replace, move, copy und test. Pfade verwenden JSON Pointer. \"\" verweist auf die Wurzel und \"/\" verweist auf ein Mitglied mit leerem Schlüssel.",
      "Doppelte Schlüssel und Zahlen mit Genauigkeitsverlust werden abgelehnt.",
      "Jede Eingabe akzeptiert bis zu 16 KiB UTF-8 und 2.000 JSON-Werte. Maximal 128 Operationen, Tiefe 32, 4.000 Ergebniswerte und 128 KiB kompaktes JSON in jedem Schritt."
    ]
  },
  "json-merge-patch": {
    "introduction": "Vorschau für das Zusammenführen von Objekten nach RFC 7396, das Löschen von null-Mitgliedern und das Ersetzen ganzer Arrays anhand von Ziel und Patch, ohne Anfragen zu senden.",
    "steps": [
      "Geben Sie ein Ziel-JSON-Dokument und ein Merge-Patch-JSON-Dokument in die beschrifteten Felder ein. Kleine Änderungen werden sofort übernommen; größere Änderungen nutzen verzögerte bzw. manuelle Steuerelemente.",
      "Prüfen Sie das zusammengeführte Dokument, insbesondere gelöschte Schlüssel und ersetzte Arrays. Kopieren oder laden Sie das Ergebnis-JSON bei Bedarf explizit herunter."
    ],
    "exampleInput": "Target JSON:\n{\n  \"title\": \"Draft\",\n  \"owner\": { \"name\": \"Aoi\", \"contact\": \"test@example.invalid\" },\n  \"tags\": [\"old\", \"keep?\"],\n  \"archived\": false\n}\n\nMerge Patch JSON:\n{\n  \"title\": \"Published\",\n  \"owner\": { \"contact\": null },\n  \"tags\": [\"new\"]\n}",
    "exampleResult": "title wird zu Published; owner.name und archived bleiben erhalten; owner.contact wird gelöscht; tags wird nur zu [new].",
    "limitations": [
      "Ein Objektmitglied mit Wert null löscht seinen Schlüssel; ein nicht erwähnter Schlüssel bleibt erhalten. Arrays werden als Ganzes ersetzt, einschließlich null-Elementen. Ein null-Patch auf oberster Ebene ergibt null. Objekt-Patches auf Nicht-Objekte beginnen bei einem leeren Objekt.",
      "Nur lokale Werte-Vorschau nach RFC 7396. Wendet keine RFC-6902-JSON-Patch-Operationen an, sendet kein HTTP PATCH, ändert keine Dateien, validiert kein Schema und sagt kein Serververhalten voraus.",
      "Doppelte Schlüssel und Zahlen, die Dezimalstellen verlieren, werden abgelehnt. Unsichere Ganzzahlen, Überlauf und Unterlauf werden nicht unterstützt. Formatierung, Reihenfolge der Objektschlüssel, Zahlenschreibweise und die Schreibweise von minus null können sich ändern.",
      "Jede Roh-UTF-8-Eingabe: 16 KiB, 2.000 JSON-Werte, Tiefe 32 (Wurzel 0). Ergebnis: 4.000 Werte, Tiefe 32, 128 KiB formatiertes JSON. Kombinierte Eingabe über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme mit Abbruch. Jeder Fehler löscht das gesamte Ergebnis; es wird nichts abgeschnitten.",
      "Eingaben und Ergebnis bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Nur explizites Kopieren/Herunterladen exportiert das zusammengeführte Dokument. Keine Eingabe gelangt in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "content-range": {
    "introduction": "Untersuchen Sie ein aufgezeichnetes Byte-Content-Range-Feld mit exakten Intervall-, Gesamt-, Präfix- und Suffix-Anzahlen, ohne einen Server zu kontaktieren.",
    "steps": [
      "Fügen Sie einen Feldwert oder eine Content-Range:-Zeile ein. Diese begrenzte Berechnung wird sofort aktualisiert, auch wenn die verzögerte automatische Übernahme deaktiviert ist.",
      "Kopieren Sie den vollständigen JSON-Bericht explizit oder laden Sie ihn herunter. Präfix-/Suffix-Anzahlen und vollständige Abdeckung sind arithmetische Beschreibungen, kein Nachweis dafür, dass Bytes empfangen wurden."
    ],
    "exampleInput": "Content-Range: bytes 9007199254740993-9007199254741992/9007199254742993",
    "exampleResult": "Das synthetische Beispiel beginnt bei 9007199254740993 und liegt damit über Number.MAX_SAFE_INTEGER. Das inklusive Intervall und das nachfolgende Suffix betragen jeweils exakt 1000 Bytes; keine Ganzzahl wird gerundet.",
    "limitations": [
      "Nur Syntax und Arithmetik aufgezeichneter Byte-Felder. Offsets beginnen bei 0 und schließen beide Endpunkte ein. Die Anzahlen beziehen sich auf die ausgewählte Repräsentation (kodierte Bytes bei angewandtem Content Coding), nicht auf den Download-Fortschritt oder das Wire-Framing. Es werden keine Prüfungen zu Statuscode, Anfrageabgleich, Content-Length, Body, Multipart, Dekompression oder sicherer Wiederaufnahme durchgeführt.",
      "Bei der Form bytes */length ist nur die deklarierte Gesamtlänge verfügbar. Es ist kein Intervall vorhanden; dies impliziert weder einen Antwort-Body mit null Bytes noch validiert es die ursprüngliche Anfrage.",
      "Roheingabe: 256 UTF-8-Bytes. Jeder Dezimalteil: 1–40 ASCII-Ziffern einschließlich führender Nullen; abgeleitete Anzahlen können 41 Ziffern haben. Nur bytes first-last/length, bytes first-last/* und bytes */length. Ein ASCII-Leerzeichen nach bytes; äußere ASCII-Leerzeichen/Tabulatoren und ein optionales Content-Range:-Präfix werden akzeptiert. Kein Header-Folding, keine zusätzlichen Felder, alternativen Einheiten oder Teilergebnisse. Ganzzahlen werden als exakte Dezimalzeichenketten exportiert; null bedeutet unbekannt oder nicht anwendbar.",
      "Eingaben und Berichte bleiben im Arbeitsspeicher und werden beim Tool-/Sprachwechsel oder Neuladen gelöscht. Explizit abgelegte UTF-8-Dateien werden lokal gelesen; ein BOM bleibt erhalten und wird von der ASCII-Grammatik abgelehnt. Keine Anfragen, Protokolle, URLs oder dauerhafte Speicherung für Eingaben/Ergebnisse. Kopieren und Herunterladen erfolgen explizit."
    ]
  },
  "http-vary": {
    "introduction": "Vergleichen Sie zwei aufgezeichnete Anfragen anhand des Vary-Felds der gespeicherten Antwort, um zu prüfen, ob die genannten Header übereinstimmen.",
    "steps": [
      "Fügen Sie das Vary-Feld der gespeicherten Antwort sowie die Header der ursprünglichen und der späteren Anfrage ein.",
      "Fügen Sie einen kommagetrennten Wert oder eine oder mehrere Vary:-Zeilen ein, oder lassen Sie das Feld leer, falls nicht vorhanden. Bis zu 2 KiB und 64 Kommapositionen.",
      "Fügen Sie ein „Name: value“-Paar pro Zeile ein. Ein leeres Feld steht für eine Anfrage ohne Header. Bis zu 8 KiB und 64 Zeilen."
    ],
    "exampleInput": "Stored response’s Vary field\nVary: Accept-Language, Accept-Encoding, X-Region, X-View\n\nOriginal request headers\nAccept-Language: EN-US\nAccept-Language: fr;q=0.5\nAccept-Encoding: gzip\nX-View: compact\n\nLater request headers\naccept-language: en-us, FR;q=0.500\nAccept-Encoding: br\nX-View: Compact",
    "exampleResult": "Accept-Language stimmt nach der Normalisierung überein. Accept-Encoding weicht ab, X-Region fehlt in beiden Anfragen, und X-View ist unsicher.",
    "limitations": [
      "Der Vergleich deckt nur die Vary-Bedingung ab. Die Wiederverwendung aus dem Cache hängt außerdem von URI, Methode, Aktualität (Freshness) und Validierung ab.",
      "Die Werte werden in diesem Tab verglichen und beim Navigieren oder Neuladen gelöscht. Das Ergebnis zeigt Feldnamen, Zeilenanzahlen und Gründe an, ohne Werte offenzulegen."
    ]
  },
  "css-grid-placement": {
    "introduction": "Geben Sie die Anzahl der expliziten Tracks sowie die Werte für grid-row und grid-column für ein Element ein.",
    "steps": [
      "Verwenden Sie 1–12 explizite Tracks pro Achse. Geben Sie eine numerische Platzierung ein, z. B. 2, -2 / 4 oder -6 / span 3.",
      "Der schattierte Bereich ist das Element. Der gestrichelte Rahmen umschließt das explizite Grid. Beschriftungen zeigen die positiven und negativen Liniennummern an, sofern beide zutreffen."
    ],
    "exampleInput": "grid-template-rows: repeat(3, 1fr)\ngrid-template-columns: repeat(3, 1fr)\ngrid-row: -6 / span 3\ngrid-column: 2 / 6",
    "exampleResult": "Das Element erstreckt sich über drei Zeilen und vier Spalten. Vor den expliziten Zeilen erscheinen zwei implizite Zeilen, und nach den expliziten Spalten erscheinen zwei implizite Spalten.",
    "limitations": [
      "Das Diagramm verwendet gleich große Tracks, horizontale Schreibrichtung und Leserichtung von links nach rechts. Es deckt ein Element im Fluss mit einer definierten Linie auf jeder Achse ab. Benannte Linien, automatische Platzierung und CSS-Track-Größenbestimmung liegen außerhalb dieser Vorschau.",
      "Jedes Feld akzeptiert bis zu 48 Zeichen. Die Vorschau unterstützt insgesamt bis zu 24 Tracks pro Achse und verwendet exakte Ganzzahlen."
    ]
  },
  "svg-viewbox": {
    "introduction": "Geben Sie die Maße für viewBox und Viewport ein und testen Sie anschließend verschiedene Ausrichtungen und Einpassungsmodi.",
    "steps": [
      "Verwenden Sie einen ASCII-Dezimalpunkt und bis zu sechs Nachkommastellen. Jedes Feld akzeptiert bis zu 24 Zeichen. Die Abmessungen müssen positiv sein.",
      "meet passt die gesamte Box ein. slice füllt den Viewport aus und kann die Box beschneiden. none streckt jede Achse unabhängig."
    ],
    "exampleInput": "viewBox=\"0 0 100 100\"\nwidth=\"240\" height=\"120\"\npreserveAspectRatio=\"xMidYMid meet\"",
    "exampleResult": "Mit xMidYMid meet hat eine viewBox von 100 × 100 in einem Viewport von 240 × 120 eine Skalierung von 1,2 und eine X-Verschiebung von 60.",
    "limitations": [
      "In SVG matrix(a b c d e f) sind a und d die X- und Y-Skalierungen und e und f die X- und Y-Verschiebungen. Die Werte nutzen binäre Gleitkommaarithmetik. Die angezeigten Dezimalstellen bewahren die berechneten Werte und können kleine Rundungsfehler enthalten.",
      "Sehr schmale Bereiche sind bei dieser Vorschaugröße möglicherweise zu klein, um sichtbar zu sein.",
      "Berechnungen bleiben in diesem Tab. Die Vorschau zeichnet ein synthetisches Rechteck aus den Zahlen."
    ]
  },
  "css-selector": {
    "introduction": "Fügen Sie ein HTML-Fragment und einen CSS-Selektor ein. Das Tool parst das Fragment in Daten und listet passende Elemente in Baumreihenfolge auf.",
    "steps": [
      "Beginnen Sie mit .price, um alle Preise anzuzeigen. Verwenden Sie einen Attributselektor oder :has(), um die Treffer auf eine bestimmte Karte einzugrenzen.",
      "Nutzen Sie den nummerierten Pfad, um einen Treffer zu finden. Die Nummerierung beginnt bei 1 und zählt auf jeder Ebene alle Geschwisterelemente mit. Kopieren exportiert die Anzahl und die sichtbaren Zeilen als JSON."
    ],
    "exampleInput": "article.product:has(> [data-sku=\"tea\"]) > .price\n\n<article class=\"product\">\n  <h2 data-sku=\"tea\">Green tea</h2>\n  <span class=\"price\">$12</span>\n</article>\n<article class=\"product\">\n  <h2 data-sku=\"cup\">Ceramic cup</h2>\n  <span class=\"price\">$24</span>\n</article>",
    "exampleResult": "Das Beispiel findet nur den Preis für „Green tea“ ($12). Löschen Sie das article-Element für „Green tea“ und führen Sie denselben Selektor erneut aus, um null Treffer zu erhalten, während „Ceramic cup“ weiterhin vorhanden ist.",
    "limitations": [
      "Verwenden Sie Tag-, ID-, Klassen-, Attribut-, Beziehungs- oder Strukturselektoren wie :has() und :first-child. Diese statische Prüfung nutzt den geparsten Baum. Layout, interaktiver Zustand, Pseudoelemente, Namensräume und verschachtelte template-Inhalte liegen außerhalb ihres Umfangs. Das Matching und die Syntaxakzeptanz im Browser können von dieser statischen Prüfung abweichen.",
      "Das HTML bleibt in diesem Tab. Skripte und Event-Handler bleiben inaktiv, und Ressourcen im Fragment werden niemals abgerufen."
    ]
  },
  "svg-path": {
    "introduction": "Relative Endpunkte werden in absolute Koordinaten aufgelöst, und jeder implizite Befehl erhält eine eigene Zeile.",
    "steps": [
      "Fügen Sie den Inhalt des d-Attributs eines Pfads ein oder laden Sie das Beispiel.",
      "Prüfen Sie den Umriss und die Begrenzung und verfolgen Sie anschließend die absoluten Endpunkte in Befehlsreihenfolge."
    ],
    "exampleInput": "M 15 80 Q 35 20 55 70 t 40 0 A 22 32 35 0 1 125 90 L 125 105 H 15 Z",
    "exampleResult": "Das Beispiel zeichnet einen geschlossenen Umriss mit quadratischen Kurven und einem Bogen. Der schließende Befehl kehrt zu (15, 80) zurück.",
    "limitations": [
      "Bis zu 8.192 UTF-16-Codeeinheiten und 256 Befehlsgruppen. Werte und aufgelöste Koordinaten müssen innerhalb von ±1.000.000 bleiben. Eine Eingabezahl ungleich null muss einen Betrag von mindestens 0,000001 haben.",
      "Endpunkte verwenden Gleitkommaarithmetik. Begrenzungen nutzen die SVG-Geometrie des Browsers in Benutzereinheiten und schließen die Kontur aus. Angezeigte Werte werden auf neun signifikante Stellen gerundet.",
      "Die Eingabe bleibt in diesem Tab. Fügen Sie nur Pfaddaten ohne SVG-Markup ein."
    ]
  },
  "css-font-weight": {
    "introduction": "Geben Sie das berechnete Gewicht (font-weight) und die verfügbaren Gewichte einer Schriftfamilie nach dem Abgleich von Breite und Stil ein.",
    "steps": [
      "Geben Sie normal (400), bold (700) oder eine Dezimalzahl von 1 bis 1000 mit bis zu drei Nachkommastellen ein. Verwenden Sie einen ASCII-Dezimalpunkt. Limit: 32 UTF-8-Bytes.",
      "Ein Schriftschnitt pro Zeile. Geben Sie ein einzelnes Gewicht oder zwei inklusive Endpunkte an, getrennt durch ein Leerzeichen oder einen Tabulator. Endpunkte akzeptieren normal und bold, und eine umgekehrte Reihenfolge wird normalisiert. Limit: 64 Zeilen und 2.048 UTF-8-Bytes."
    ],
    "exampleInput": "Requested weight\n450\n\nAvailable face weights\n449\n475.25 500\n501",
    "exampleResult": "475.25 gewinnt in Zeile 2, da die Suche ab 450 zuerst nach oben bis 500 geht, obwohl 449 numerisch näher liegt.",
    "limitations": [
      "Das Ergebnis deckt nur den Gewichtsabgleich ab. Das Laden von Schriften, Glyphenabdeckung, Schriftsynthese und andere Abgleichschritte des Browsers können das gerenderte Ergebnis beeinflussen.",
      "Eingaben und Ergebnisse bleiben in diesem Tab. Beim Verlassen oder Neuladen des Tools werden sie gelöscht."
    ]
  },
  "pg-text-array": {
    "introduction": "Konvertieren Sie PostgreSQL-text[]-Werte und JSON-Arrays lokal – unter Beibehaltung von null-Werten, leeren Zeichenketten, Anführungszeichen und Backslashes.",
    "steps": [
      "Wählen Sie das Eingabeformat. Bis zu 2.048 Zeichen werden sofort aktualisiert; bei größeren Eingaben erfolgt die Übernahme automatisch nach 800 ms oder manuell. Ein Moduswechsel leert die Eingabe.",
      "Kopieren Sie eine der vollständigen Ausgaben explizit oder laden Sie sie herunter. Numerisch aussehende Werte bleiben Zeichenketten. Anführungszeichen und Abstände werden normalisiert; die ursprüngliche Schreibweise bleibt nicht erhalten. PostgreSQL-Eingaben mit CR/CRLF verwenden eine schreibgeschützte Vorschau; ersetzen Sie den Text oder importieren Sie eine neue Datei zum Bearbeiten. Abbrechen stoppt ausstehende Vorgänge; die begrenzte synchrone Berechnung kann nach dem Start nicht mehr unterbrochen werden."
    ],
    "exampleInput": "{\"a,b\",NULL,\"NULL\",\"\",\"a\\\"b\",\"c\\\\d\",\"日本語\"}",
    "exampleResult": "Die sieben Elemente umfassen ein null, das Literal NULL, eine leere Zeichenkette, ein eingebettetes Komma, ein Anführungszeichen, einen Backslash und japanischen Text. JSON behält Zeichenketten ohne Zahlenkonvertierung bei; kanonischer Array-Text setzt jede Zeichenkette in Anführungszeichen.",
    "limitations": [
      "Nur leere oder eindimensionale, kommagetrennte text[]-Werte unter der Annahme array_nulls=on. Keine Datenbankverbindung oder Typinferenz. Dimensionspräfixe, verschachtelte Arrays, andere Elementtypen, SQL-String-Wrapper, Casts und ARRAY-Ausdrücke werden nicht unterstützt. Die Ausgabe ist Array-Parametertext, kein SQL-maskiertes Zeichenkettenliteral.",
      "Nicht in Anführungszeichen gesetztes, unmaskiertes NULL wird unabhängig von der Groß-/Kleinschreibung als null interpretiert; in Anführungszeichen gesetztes oder maskiertes NULL ist eine Zeichenkette. Ein Backslash maskiert das nächste Zeichen wörtlich, sodass \\n für n steht. Nicht in Anführungszeichen gesetzte ASCII-Leerzeichen an den Rändern werden ignoriert; in Anführungszeichen gesetzte oder maskierte Leerzeichen bleiben erhalten. JSON akzeptiert nur Zeichenketten und null. Bei der Kodierung wird jede Zeichenkette in Anführungszeichen gesetzt.",
      "Ein leeres PostgreSQL-Array hat null Dimensionen. Es wird auf ein leeres JSON-Array abgebildet, nicht auf ein null-Array.",
      "UTF-8-Roheingabe: 8 KiB; 256 Elemente; 32 KiB pro vollständiger Ausgabe. NUL und ungepaarte UTF-16-Surrogate werden abgelehnt. Die Tabelle zeigt eine Vorschau von 32 Elementen; Konvertierungen werden niemals abgeschnitten oder teilweise akzeptiert. 1 KiB = 1.024 Bytes.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden beim Wechsel von Modus, Tool oder Sprache sowie beim Neuladen gelöscht. Ausgewählte oder abgelegte UTF-8-Dateien werden lokal gelesen; ihr BOM bleibt erhalten und wird außerhalb eines Werts abgelehnt. Eingaben und Ergebnisse werden weder gesendet noch protokolliert, in URLs geschrieben oder dauerhaft gespeichert."
    ]
  },
  "dns-txt": {
    "introduction": "Teilen Sie UTF-8-Text in DNS-TXT-Fragmente von je 255 Oktetten auf oder stellen Sie zusammengefügten Text aus in Anführungszeichen gesetzten RDATA ohne DNS-Abfrage wieder her.",
    "steps": [
      "Wählen Sie Aufteilen oder Wiederherstellen und geben Sie anschließend Text oder in Anführungszeichen gesetzte TXT-RDATA ein. Bis zu 2048 Zeichen werden sofort übernommen; größere Eingaben nutzen die automatische Übernahme nach 800 ms oder manuelles Übernehmen.",
      "Kopieren Sie eine der vollständigen Ausgaben explizit oder laden Sie sie herunter. Fragmentgrenzen bleiben beim Wiederherstellen erhalten. Die begrenzte synchrone Berechnung kann nach dem Start nicht mehr unterbrochen werden."
    ],
    "exampleInput": "verification=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxあ",
    "exampleResult": "Das Beispiel umfasst 257 Datenbytes in Fragmenten von 255 und 2 Bytes. RDATA ist mit zwei Längenoktetten insgesamt 259 Bytes groß. Das letzte UTF-8-Zeichen erstreckt sich über die Fragmentgrenze hinweg und wird exakt wiederhergestellt.",
    "limitations": [
      "Nur ein einzelner TXT-RDATA-Eintrag; ohne Owner, TTL, Klasse, TXT-Schlüsselwort, Kommentare oder DNS-Abfragen. Beim Zusammenfügen werden keine Leerzeichen hinzugefügt. Dies validiert weder SPF/DKIM noch beliebige TXT-Anwendungssemantik; Anbieterformulare erwarten unter Umständen eine andere Maskierung.",
      "Stellt durch Leerzeichen oder Tabulatoren getrennte, in Anführungszeichen gesetzte ASCII-Zeichenketten wieder her. Mehrzeilige Fragmente erfordern ein äußeres Klammerpaar. Verwenden Sie \\DDD (drei Dezimalziffern, 000–255) für Oktette; \\n steht für n. Zuerst werden Bytes zusammengefügt, danach wird strikt als UTF-8 dekodiert, wobei ein BOM erhalten bleibt.",
      "Tool-Limits: Text 8 KiB UTF-8; rohe RDATA 64 KiB; 64 Fragmente; 255 Datenoktette pro Fragment; zusammengefügte Daten 8 KiB. 1 KiB = 1024 Bytes. Binäre Nicht-UTF-8-TXT-Daten werden abgelehnt. Keine Kürzung oder Teilergebnisse. Die RDATA-Bytegröße schließt RR-Header und DNS-Pakete aus.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden beim Tool-/Sprachwechsel oder Neuladen gelöscht. Explizit abgelegte UTF-8-Dateien werden lokal gelesen. Keine Eingabe und kein Ergebnis wird gesendet, in URLs gespeichert oder dauerhaft gesichert; der Export erfolgt explizit."
    ]
  },
  "pg-identifier": {
    "introduction": "Vergleichen Sie Namen aus einem Migrationsplan für Tabellen, Indizes oder Constraints. Ein Unterschied am Ende eines langen Namens kann verschwinden, wenn PostgreSQL ihn abschneidet.",
    "steps": [
      "Geben Sie einen Namen pro Zeile ein. Die Ergebnisse werden schon während der Eingabe aktualisiert.",
      "Geben Sie die Namen bereits dekodiert ein. Anführungszeichen, Punkte und Leerzeichen werden wörtlich übernommen. Unicode bleibt wie eingegeben erhalten.",
      "Beginnen Sie mit einem ASCII-Buchstaben oder Unterstrich. Fahren Sie mit ASCII-Buchstaben, Ziffern, Unterstrichen oder Dollarzeichen fort. A–Z wird zu a–z. Dieser Vergleich prüft keine SQL-Schlüsselwörter."
    ],
    "exampleInput": "customer_activity_daily_summary_by_region_for_partner_exports_東\ncustomer_activity_daily_summary_by_region_for_partner_exports_西\nOrders\norders",
    "exampleResult": "Im Preserve-Modus werden die beiden langen Namen vor dem letzten Multibyte-Zeichen abgeschnitten und teilen sich eine gemeinsame Vorschau. Die Namen Orders und orders stimmen nur im ASCII-Fold-Modus überein.",
    "limitations": [
      "Verwendet das Standardlimit von 63 Bytes für UTF-8-Server. Übereinstimmende Vorschauen weisen auf eine mögliche Namenskollision im selben Namensraum hin. Das Tool prüft weder SQL-Syntax noch Datenbankobjekte.",
      "Bis zu 8.192 UTF-8-Bytes, 64 Zeilen und 512 Bytes pro Namen. LF und CRLF werden unterstützt. Leere Zeilen werden ignoriert.",
      "Namen werden in Anführungszeichen angezeigt, damit Leerzeichen an den Rändern sichtbar sind. Steuer- und Formatierungszeichen werden als Escape-Sequenzen dargestellt.",
      "Namen und Ergebnisse bleiben im Browserspeicher. Beim Wegnavigieren oder Neuladen werden sie gelöscht."
    ]
  },
  "mcp-tools-list": {
    "introduction": "Ergebnisse werden in diesem Tab verarbeitet. Das Tool verbindet sich nicht mit Servern, ruft keine Tools auf, lädt keine Referenzen oder Icons herunter und speichert keine Datensätze.",
    "steps": [
      "Fügen Sie ein tools/list-Ergebnis in Datensatz A ein. Fügen Sie zum Vergleichen ein zweites Ergebnis in Datensatz B ein.",
      "Prüfen Sie jeden Datensatz auf eine Paginierungsmarkierung, bevor Sie den Vergleich interpretieren."
    ],
    "exampleInput": "{\n  \"jsonrpc\": \"2.0\",\n  \"id\": \"example-list\",\n  \"result\": {\n    \"tools\": [\n      {\n        \"name\": \"find_planet\",\n        \"inputSchema\": {\n          \"type\": \"object\",\n          \"required\": [\n            \"query\"\n          ]\n        }\n      },\n      {\n        \"name\": \"list_moons\",\n        \"inputSchema\": {\n          \"type\": \"object\"\n        }\n      }\n    ],\n    \"nextCursor\": \"example-next-page\"\n  }\n}",
    "exampleResult": "Dieser Datensatz enthält zwei Tools. find_planet erfordert explizit query, und der Paginierungs-Cursor weist darauf hin, dass weitere Ergebnisse folgen können.",
    "limitations": [
      "Der Vergleich verwendet exakte Namen unter Beachtung der Groß-/Kleinschreibung und berücksichtigt nur explizite Top-Level-Einträge in inputSchema.required. Weitere Schema-Regeln und Kompatibilitätsprüfungen liegen außerhalb des Umfangs.",
      "Eine Erfassung kann unvollständig sein oder von Berechtigungen abhängen. Auch die Paginierung kann beeinflussen, welche Namen erscheinen. Ein in einem Datensatz fehlender Name gilt dort als nicht beobachtet.",
      "Jeder Datensatz unterstützt bis zu 16 KiB in UTF-8, 64 Tools, 64 erforderliche Namen pro Tool, eine JSON-Tiefe von 32 und 4.096 Werte."
    ]
  },
  "pg-bind": {
    "introduction": "Finden Sie fehlende, ungenutzte und wiederholte Positionsparameter in einer PostgreSQL-Abfrage.",
    "steps": [
      "Fügen Sie eine einzelne PostgreSQL-Anweisung mit Positionsreferenzen wie $1 ein.",
      "Geben Sie die Anzahl der an den Treiber übergebenen Argumente ein (0–128). Array-Argumente zählen jeweils als ein Platz."
    ],
    "exampleInput": "SELECT $3::text[], '$9', $1, $3, $5 /* $8 */",
    "exampleResult": "Bei 4 Argumenten kommt $3 zweimal vor, $5 fehlt und $2 sowie $4 bleiben ungenutzt.",
    "limitations": [
      "Lexikalischer Scan nur für PostgreSQL-$n bei aktiviertem standard_conforming_strings. Kommentare und Zeichenketten in Anführungszeichen werden übersprungen. SQL-Syntax, Typen, benannte Parameter und ?-Bindungen liegen außerhalb des Umfangs.",
      "Limits: 8.192 UTF-8-Bytes, Positionen 1–128, 256 Referenzen.",
      "Das SQL bleibt in diesem Tab. Im Bericht werden nur Argumentanzahlen und Referenznummern verwendet."
    ]
  },
  "lsp-position": {
    "introduction": "Ein Language Server und ein Editor können dasselbe Emoji als vier UTF-8-Bytes, zwei UTF-16-Einheiten oder eine UTF-32-Einheit zählen.",
    "steps": [
      "Fügen Sie das Dokument so ein, wie es im Editor vorliegt. Geben Sie Zeile und Zeichen aus einer LSP-Diagnosemeldung ein.",
      "Zeile und Zeichen beginnen beide bei 0. Wählen Sie die vom Language Server verwendete Positionskodierung aus. Standard ist UTF-16."
    ],
    "exampleInput": "start\nA😀界z",
    "exampleResult": "In Zeile 1 liegt der UTF-16-Offset 3 direkt vor 界. Der zugehörige UTF-8-Offset ist 5 und der UTF-32-Offset ist 2.",
    "limitations": [
      "Bis zu 16 KiB UTF-8. Importieren Sie eine Datei, um die ursprünglichen Zeilenenden und ein eventuelles BOM beizubehalten.",
      "Offsets zählen Code-Einheiten. Tabulatoren und kombinierende Zeichen folgen nicht der Bildschirmbreite. Ein führendes BOM wird mitgezählt, sofern vorhanden.",
      "Die Umrechnung läuft in diesem Tab, ohne einen Language Server zu kontaktieren oder Ihren Text zu speichern."
    ]
  },
  "git-mailmap": {
    "introduction": "Sehen Sie sich Autoren-Aliase in der Vorschau an, bevor Sie Beitragsstatistiken zusammenführen. Testen Sie gemeinsam genutzte Adressen mit mehreren Namen.",
    "steps": [
      "Fügen Sie eine .mailmap-Datei ein oder öffnen Sie sie. Eine Übereinstimmung von Name und E-Mail-Adresse hat Vorrang vor der E-Mail-Adresse allein.",
      "Geben Sie einen Autor pro Zeile ein, zum Beispiel die Ausgabe von git log --format='%an <%ae>'.",
      "Vergleichen Sie die ursprünglichen und die resultierenden Autoren. Das Kopieren umfasst alle Ergebnisse in der Eingabereihenfolge."
    ],
    "exampleInput": ".mailmap rules\nMira Chen <mira@example.test> <team@example.test>\nRen Ito <ren@example.test> R. Ito <team@example.test>\n\nCommit authors\nR. ITO <TEAM@example.test>\nM. Chen <team@example.test>\nAlex <alex@example.test>",
    "exampleResult": "Regel 2 ordnet R. ITO dem Eintrag Ren Ito zu. Regel 1 ordnet M. Chen dem Eintrag Mira Chen zu. Alex bleibt unverändert.",
    "limitations": [
      "Es gelten nur die bereitgestellten Regeln. Die Verarbeitung bleibt in diesem Tab und lässt die Git-Historie unberührt.",
      "Jede Eingabe akzeptiert bis zu 16 KiB UTF-8 und 100 Einträge. Jede Zeile darf bis zu 512 Bytes enthalten.",
      "Verwendet die vier dokumentierten Git-Formate und ignoriert ASCII-Groß-/Kleinschreibung. Nutzen Sie LF oder CRLF ohne BOM. Beginnen Sie Kommentarzeilen mit # in Spalte 1. Nicht unterstützte Zeilen stoppen die Vorschau."
    ]
  },
  "webvtt": {
    "introduction": "Jeder Cue legt die Zeit fest, zu der ein Untertitel erscheint und wieder verschwindet. Zwei Sprecher können gleichzeitig aktive Cues haben.",
    "steps": [
      "Fügen Sie den Text beginnend mit WEBVTT ein oder importieren Sie eine lokale .vtt-Datei. Trennen Sie Cues durch Leerzeilen.",
      "Beheben Sie den ersten Fehler an der angegebenen Zeile. Startzeiten dürfen gleich sein, und jedes Ende muss auf seinen Start folgen."
    ],
    "exampleInput": "WEBVTT\n\n00:01.000 --> 00:03.000\nReady?\n\n00:02.500 --> 00:04.000\nReady!\n\n00:04.000 --> 00:05.000\nGo!\n",
    "exampleResult": "Zeile 3 und Zeile 6 überlappen sich für 500 ms. Zeile 9 beginnt genau dann, wenn der zweite Cue endet, sodass sie sich nicht überlappen.",
    "limitations": [
      "Prüft ausschließlich das Untertitel-Timing. Cue-Text, Einstellungen und Kapitelregeln liegen außerhalb des Prüfumfangs.",
      "Dieser Tab prüft Zeiten im Arbeitsspeicher, ohne Daten zu senden oder Untertitel-Markup zu rendern.",
      "UTF-8 bis zu 32 KiB und 200 Cues. Verwenden Sie mm:ss.sss oder hh:mm:ss.sss mit 2–6 Stunden-Ziffern."
    ]
  },
  "pg-sequence": {
    "introduction": "Der Bericht zeigt, welche Sequenzen an ihrem konfigurierten Limit anhalten und welche an der gegenüberliegenden Grenze neu starten.",
    "steps": [
      "Führen Sie die Exportabfrage in Ihrem PostgreSQL-Client aus. Passen Sie bei Bedarf den Schema-Filter an und fügen Sie nur die CSV-Daten einschließlich der Kopfzeile ein.",
      "Die geringste Anzahl verbleibender Werte bis zur Grenze steht zuerst. Sequenzen mit unbekanntem Spielraum erscheinen zuletzt."
    ],
    "exampleInput": "schemaname,sequencename,min_value,max_value,increment_by,cycle,last_value\npublic,orders_id_seq,1,9223372036854775807,2,f,9223372036854775802\npublic,descending_seq,-10,10,-3,t,-8\npublic,unseen_seq,1,2147483647,1,f,",
    "exampleResult": "Die aufsteigende Sequenz kann noch zwei weitere Werte vergeben, bevor sie anhält. Die absteigende Sequenz springt bei der nächsten Vergabe zurück auf 10. Ein leerer last_value lässt den Spielraum unbekannt.",
    "limitations": [
      "Die Zählung beginnt nach dem erfassten last_value. Bei aktiviertem Caching kann dieser den tatsächlich ausgegebenen Werten voraus sein, und der Live-Zustand kann sich nach dem Export ändern.",
      "Die Berechnung verwendet nur die CSV-Daten in diesem Tab und sendet keine Daten. Ein nicht verfügbarer last_value kann auf fehlende Berechtigungen, eine ungenutzte Sequenz oder eine nicht protokollierte Sequenz auf einem Standby-Server hinweisen.",
      "Bis zu 16 KiB UTF-8 und 100 Sequenzdatensätze. Verwenden Sie vorzeichenbehaftete 64-Bit-Dezimalganzzahlen sowie t oder f für cycle. Behalten Sie die Kopfzeile in der gezeigten Reihenfolge bei."
    ]
  },
  "pg-lsn": {
    "introduction": "Vergleichen Sie erfasste WAL-Positionen mit exakten vorzeichenbehafteten Byte-Abständen und Segment-Offsets, ohne eine Verbindung zu PostgreSQL herzustellen.",
    "steps": [
      "Geben Sie zwei LSNs aus demselben Cluster und derselben WAL-Historie ein. Alle Änderungen werden sofort übernommen; B minus A bestimmt das Vorzeichen.",
      "Kopieren oder laden Sie den vollständigen, exakten JSON-Bericht explizit herunter. Beide Positionen und die gewählte Größe sind enthalten."
    ],
    "exampleInput": "A: 0/FF000000\nB: 1/01000000\n16 MiB",
    "exampleResult": "A = 0/FF000000, B = 1/01000000: B − A beträgt 33.554.432 Bytes (32 MiB). Bei 16-MiB-Segmenten ist A Segment 255 und B Segment 257, beide mit Offset 0.",
    "limitations": [
      "Nur arithmetischer Vergleich. Prüfen Sie ein gemeinsames Cluster und eine gemeinsame WAL-Historie selbst: LSNs enthalten keine Timeline. Der Abstand gibt WAL-Bytes an, keine Zeitverzögerung, Zeilenänderungen oder den Replikationszustand.",
      "Segmentnummern berechnen sich als floor(Byte-Position / gewählte Größe). An einer Grenze hat das nächste Segment den Offset 0. Dies entspricht nicht der Vorgängerdatei-Konvention von pg_walfile_name; es werden weder Dateinamen noch die Anzahl vorgehaltener Dateien abgeleitet.",
      "0/0 ist der ungültige Datensatzzeiger-Sentinel von PostgreSQL. Sein arithmetischer Wert ist null; er bezeichnet keinen echten WAL-Datensatz.",
      "Jede Roheingabe: max. 64 UTF-8-Bytes; 1–8 Hex-Ziffern auf jeder Seite von /. Nur äußere ASCII-Leerzeichen/-Tabulatoren. Segmentgröße: Zweierpotenzen von 1 bis 1024 MiB; Standard 16. 1 MiB = 1.048.576 Bytes. Exakte vorzeichenlose 64-Bit-Positionen; Bytewerte werden als JSON-Strings exportiert.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Es wird keine Datenbank oder externe Ressource kontaktiert. Explizit in ein Eingabefeld gezogene UTF-8-Dateien werden lokal eingelesen. Der Export erfolgt nur auf Anforderung."
    ]
  },
  "forwarded": {
    "introduction": "Lesen Sie erfasste Forwarded-Elemente, for/by/host/proto-Parameter und opake Erweiterungen in der ursprünglichen Reihenfolge, ohne einen Host zu kontaktieren.",
    "steps": [
      "Fügen Sie einen Feldwert ohne seinen Header-Namen ein. Setzen Sie Werte mit Doppelpunkten oder eckigen Klammern in Anführungszeichen. Kleine Änderungen werden sofort übernommen.",
      "Vergleichen Sie die erfassten Parameter jedes Elements; kopieren oder laden Sie das vollständige JSON nur bei Bedarf herunter."
    ],
    "exampleInput": "for=192.0.2.1;proto=https;host=\"example.test:8443\", for=\"[2001:db8::1]:4711\";by=_edge;note=\"synthetic, recorded\"",
    "exampleResult": "Zwei erfasste Elemente: Das erste enthält for, proto und host; das zweite enthält einen in Anführungszeichen gesetzten IPv6-/Port-Wert, by sowie eine opake note. Es wird keine Vertrauens- oder Adressprüfung impliziert.",
    "limitations": [
      "Nur erfasste ASCII-Struktur. Jeder Wert ist opak: Gültigkeit und Echtheit von Knoten, Adressen, Hosts oder Schemata werden nicht geprüft. Dies identifiziert weder den echten Client noch vertrauenswürdige Proxys, Routing oder TLS. X-Forwarded-*-Header liegen außerhalb des Funktionsumfangs.",
      "Die Positionen folgen der ursprünglichen Komma-Reihenfolge; Lücken kennzeichnen leere Elemente. Fehlende Parameter werden nicht abgeleitet. Dies ist keine Zählung tatsächlicher Netzwerk-Hops.",
      "Roh-UTF-8 ≤ 8 KiB; 32 nichtleere Elemente / 64 Komma-Positionen; 16 eindeutige Parameter / 32 Semikolon-Positionen pro Element, einschließlich leerer Positionen. Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme mit Abbruch ausstehender Läufe. Begrenztes synchrones Parsing kann während des Aufrufs nicht gestoppt werden. Fehler löschen den gesamten Bericht.",
      "Eingaben und Berichte bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Das JSON kann erfasste Adressen und opake Werte enthalten; nur explizites Kopieren/Herunterladen exportiert es. Eingaben gelangen niemals in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "hsts": {
    "introduction": "Untersuchen Sie einen erfassten Strict-Transport-Security-Wert: exakte Gültigkeitsdauer, Subdomain-Flag, Duplikate und opake Erweiterungen, ohne Anfragen zu senden.",
    "steps": [
      "Fügen Sie einen Feldwert ohne den Header-Namen ein. Kleine Änderungen werden sofort übernommen; längere Eingaben nutzen verzögerte bzw. manuelle Steuerelemente.",
      "Vergleichen Sie die exakten Sekunden, die deklarierte Operation und die geordneten Direktiven. Kopieren oder laden Sie das vollständige JSON nur bei Bedarf herunter."
    ],
    "exampleInput": "max-age=31536000; includeSubDomains; preload",
    "exampleResult": "31.536.000 Sekunden = exakt 365 Tage; includeSubDomains gesetzt; preload-Markierung vorhanden, ohne Anspruch auf Listenzugehörigkeit.",
    "limitations": [
      "Nur erfasste Syntax, eine ASCII-Teilmenge von RFC 6797. Eine wirksame Richtlinie erfordert einen sicheren Empfang und hängt vom Browser-Status/-Limits, übergeordneten Domains und dem Preload-Status ab. Keine Prüfung von Host, Zertifikat, Live-Sicherheit oder Browser-Konformität.",
      "max-age=0 entfernt nur die dynamische Richtlinie dieses ausstellenden Hosts einschließlich seines Subdomain-Flags. Unabhängige Subdomain-Richtlinien, eine Abdeckung durch übergeordnete Domains oder der Preload-Status werden nicht entfernt.",
      "preload ist eine Erweiterung, kein Nachweis für eine Listenzugehörigkeit oder Aufnahmebereitschaft. Eine preload-Direktive mit Wert bleibt opak und wird nicht als diese Markierung gezählt. Es erfolgt weder eine Einreichung noch eine Listenabfrage.",
      "Roh-UTF-8-Eingabe: 4 KiB; 32 eindeutige Direktiven; 64 Semikolon-Slots einschließlich leerer Slots; max-age bis zu 40 Ziffern. Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme mit Abbruch. Nicht unterstützte oder ungültige Eingaben löschen den gesamten Bericht.",
      "Eingabe und Bericht bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Nur explizites Kopieren/Herunterladen exportiert JSON, einschließlich opaker Werte. Keine Eingabe gelangt in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "trace-context": {
    "introduction": "Untersuchen Sie erfasste traceparent-IDs, das Sampled-Bit und geordnete tracestate-Anbietereinträge, ohne Anfragen zu senden.",
    "steps": [
      "Fügen Sie nur Werte ohne Header-Namen ein. Begrenzte Änderungen werden sofort übernommen; tracestate ist optional.",
      "Vergleichen Sie exakte IDs, Flag-Bits und die Eintragsreihenfolge. Kopieren oder laden Sie den vollständigen JSON-Bericht nur bei Bedarf herunter."
    ],
    "exampleInput": "traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\ntracestate: rojo=00f067aa0ba902b7,congo=t61rcWkgMzE",
    "exampleResult": "Version 00, Sampled-Bit gesetzt, zwei geordnete opake Einträge: zuerst rojo, dann congo. IDs behalten führende Nullen.",
    "limitations": [
      "Nur erfasste Syntax, W3C Trace Context Level 1 Version 00. Keine Trace-Abfrage, Telemetrie, ID-Erzeugung oder -Weitergabe. Das Sampled-Bit ist eine Empfehlung des Aufrufers, kein Nachweis dafür, dass ein Trace erfasst wurde. Anbieterwerte sind opak.",
      "Kleingeschriebene Hex-IDs ungleich null und exakte Länge für Version 00 erforderlich. Künftige Versionen werden nicht unterstützt. Einfache Schlüssel beginnen mit einem Kleinbuchstaben; Mandantenschlüssel nutzen tenant@system. Umschließende Leerzeichen/Tabulatoren werden ignoriert; Leerzeichen nach dem Gleichheitszeichen gehören zum Wert. Keine Gleichheitszeichen, Kommas oder internen Tabulatoren in Werten. Leere Elemente sind zulässig; doppelte Schlüssel werden abgelehnt.",
      "Roh-UTF-8-Limits: traceparent 128 Bytes; tracestate 512 Bytes (Anwendungslimit), 32 Komma-Slots einschließlich leerer Slots; Schlüssel/Werte bis zu 256 ASCII-Zeichen. Sofortige Verarbeitung; jeder Fehler löscht den gesamten Bericht.",
      "Eingaben und Berichte bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Nur explizites Kopieren/Herunterladen exportiert JSON, einschließlich Anbieterwerten. Keine Eingabe gelangt in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "image-reference": {
    "introduction": "Zerlegen Sie eine benannte Docker-Image-Referenz in Registry, Repository, Tag und Digest, mit expliziten Standardwerten und Digest-Vorrang.",
    "steps": [
      "Fügen Sie eine benannte Image-Referenz ein. Änderungen innerhalb des 1-KiB-Limits werden sofort übernommen.",
      "Vergleichen Sie die erhaltene Referenz mit der Pull-Auswahl, prüfen Sie angewendete Standardwerte und kopieren oder laden Sie JSON bei Bedarf explizit herunter."
    ],
    "exampleInput": "registry.example:5000/team/app:stable@sha256:0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef",
    "exampleResult": "registry.example:5000 / team/app; stable bleibt erhalten, während der angegebene SHA-256-Digest die Auswahl bestimmt. Keine Standardwerte angewendet.",
    "limitations": [
      "Nur Syntaxprüfung. Keine Registry-Abfrage, keine Inhalts-, Plattform-, Signatur- oder Sicherheitsprüfung. Port-Text wird ohne Prüfung des Zahlenbereichs oder der Erreichbarkeit beibehalten.",
      "Unterstützt benannte Docker-Referenzen und kleingeschriebene sha256-/sha512-Hex-Digests. Andere Algorithmen, rohe IDs/Digests, URLs und Befehle werden nicht unterstützt. Repository-Pfade werden kleingeschrieben; Groß-/Kleinschreibung von Tags und Registry bleibt erhalten. Eingeklammerte IPv6-Adressen müssen gültige Gruppen haben; Zonen und punktierte IPv4-Enden werden nicht unterstützt.",
      "UTF-8 1 KiB vor dem Entfernen äußerer ASCII-Leerzeichen/-Tabulatoren; normalisierter Repository-Pfad 255 Zeichen (ohne Registry), Tag 128. Sofortige Verarbeitung; Fehler löschen den gesamten Bericht.",
      "Eingaben und Berichte bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel und Neuladen gelöscht. Nur explizite Aktionen kopieren oder laden JSON herunter. Keine Eingabe gelangt in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "etag": {
    "introduction": "Vergleichen Sie erfasste ETags und modellieren Sie If-Match / If-None-Match, ohne eine Anfrage zu senden.",
    "steps": [
      "Geben Sie Feldwerte ein, wählen Sie den Repräsentationszustand und die Methode und aktivieren Sie dann die zu prüfenden Bedingungen.",
      "Aktivierte leere Felder sind vorhandene leere Listen. Deaktivierte Felder fehlen; beibehaltene Werte bleiben ungenutzt.",
      "Lesen Sie starke/schwache Vergleiche und Bedingungsergebnisse getrennt ab. If-Match läuft zuerst; eine fehlgeschlagene oder nicht bewertete Vorbedingung überspringt If-None-Match."
    ],
    "exampleInput": "{\n  \"current\": \"\\\"revision-2\\\"\",\n  \"exists\": true,\n  \"method\": \"GET\",\n  \"ifMatch\": \"\\\"revision-2\\\"\",\n  \"ifNoneMatch\": \"W/\\\"revision-2\\\", \\\"revision-1\\\"\"\n}",
    "exampleResult": "Starkes If-Match besteht für revision-2. Schwaches If-None-Match stimmt mit derselben Revision überein und ergibt 304 im GET-Modell; der Wechsel zu PUT ergibt 412. Diese synthetischen Tags beschreiben keinen Live-Server.",
    "limitations": [
      "Entity-Tag-Modell eines Ursprungsservers für GET, HEAD, POST, PUT, PATCH und DELETE. Normale Anfrageprüfungen gelten als bestanden. Datumsangaben, If-Range, Caches, Aushandlung und Autorisierung werden nicht bewertet. Modellierte Werte 304/412 sagen keine Serverantwort voraus; Fortfahren bedeutet nicht HTTP 200.",
      "Aktive Werte insgesamt 8 KiB UTF-8; 64 Tags und 64 ignorierte leere Elemente pro Bedingung; 512 UTF-8-Bytes pro Tag. Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme. Der begrenzte Vergleich läuft synchron; Abbrechen stoppt ausstehende Arbeit. Ungültige aktive Eingaben liefern keinen Teilbericht.",
      "Eingaben/Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation oder Neuladen gelöscht. Explizites Kopieren/Herunterladen von JSON enthält aktive Tag-Werte und lässt inaktive Werte aus. Eingaben werden nicht gesendet, gespeichert oder der URL hinzugefügt.",
      "Tag-Werte werden als JSON-Strings angezeigt; nicht druckbare Oktette U+0080–009F werden maskiert. Keine Dekodierung oder Normalisierung: Backslashes gelten wörtlich und Kommas in Anführungszeichen bleiben innerhalb des Tags."
    ]
  },
  "retry-after": {
    "introduction": "Untersuchen Sie eine erfasste Wiederholungsverzögerung oder ein IMF-fixdate gegenüber einer expliziten Antwort-Empfangszeit, mit exakten Dauern und UTC-Zielzeitpunkten.",
    "steps": [
      "Fügen Sie einen Retry-After-Wert oder eine Header-Zeile sowie die Antwort-Empfangszeit in UTC ein. Kleine Änderungen werden sofort übernommen.",
      "Vergleichen Sie exakte Millisekunden und aufgerundete Sekunden; kopieren oder laden Sie den JSON-Bericht bei Bedarf herunter."
    ],
    "exampleInput": "Retry-After: Tue, 03 Nov 2026 00:02:00 GMT\nResponse receipt time (UTC): 2026-11-03T00:00:00.250Z",
    "exampleResult": "Von 00:00:00.250Z bis 00:02:00Z: Es verbleiben 119750 Millisekunden; die minimale Wartezeit in ganzen Sekunden beträgt 120 Sekunden.",
    "limitations": [
      "Nur erfasste Arithmetik. Verwenden Sie die Antwort-Empfangszeit, nicht das Date des Servers. Taktabweichung, Übertragungszeit, Retry-Richtlinie, Jitter, Statusbehandlung und Erlaubnis zur Wiederholung werden nicht bewertet. Es wird keine Anfrage, kein Timer und kein Wiederholungsversuch gestartet.",
      "Unterstützt nicht-negative Dezimalsekunden und striktes Sender-Format IMF-fixdate (englische Namen, GMT, korrekter Wochentag, Jahre 1900–9999). Veraltete HTTP-Datumsformate und Schaltsekunden werden ausdrücklich nicht unterstützt. Referenz: YYYY-MM-DDTHH:mm:ss[.SSS]Z, 1–3 Nachkommastellen, Jahre 0001–9999. Keine Ortszeit oder implizite aktuelle Systemuhr.",
      "Feld: 8 KiB UTF-8; Verzögerung: 40 Ziffern; Referenz: 64 Bytes. Im Feld sind nur äußere ASCII-Leerzeichen/-Tabulatoren zulässig. Wiederholte/gefaltete Felder und Listen werden abgelehnt. Über 2.048 kombinierte Zeichen: 800 ms bzw. manuelle Übernahme mit Abbruch. Fehler verwerfen die gesamte Ausgabe.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation, Sprachwechsel oder Neuladen gelöscht. Das Kopieren/Herunterladen von JSON erfolgt explizit. Keine Eingabe gelangt in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "jwk": {
    "introduction": "Vergleichen Sie erfasste öffentliche Schlüssel, Metadaten, doppelte IDs und SHA-256-Thumbprints, ohne eine JWKS-URL abzurufen.",
    "steps": [
      "Fügen Sie einen öffentlichen JWK oder ein JWKS ein oder importieren Sie eine lokale JSON-Datei. Vergleichen Sie Schlüssel-IDs, Familienprüfungen und Thumbprints.",
      "Vergleichen Sie die vollständigen SHA-256-Kennungen und kanonischen öffentlichen Mitglieder. Eine Familienübereinstimmung prüft nur die dokumentierte Algorithmustabelle; sie validiert weder den Schlüssel noch beweist sie eine Signatur. Der JSON-Export enthält unterstützte Metadaten und öffentliche Mitglieder."
    ],
    "exampleInput": "{\n  \"keys\": [\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-a\",\n      \"alg\": \"EdDSA\",\n      \"use\": \"sig\",\n      \"key_ops\": [\n        \"verify\"\n      ]\n    },\n    {\n      \"kty\": \"OKP\",\n      \"crv\": \"Ed25519\",\n      \"x\": \"11qYAYKxCrfVS_7TyWQHOg7hcvPapiMlrwIaaPcHURo\",\n      \"kid\": \"rotation-b\",\n      \"alg\": \"RS256\"\n    }\n  ]\n}",
    "exampleResult": "Beide synthetischen Rotations-IDs verweisen auf denselben öffentlichen RFC-8037-Beispielschlüssel mit dem Thumbprint kPrK_qmxVWaYVA9wwBF6Iuo3vVzz7TxHCTwXBygrS4k. Der zweite Schlüssel deklariert RS256, was nicht zu seiner OKP-Familie passt. Dies ist ein öffentlicher Testvektor, keine vertrauenswürdige Identität.",
    "limitations": [
      "Nur Strukturprüfung. RSA, EC (P-256/384/521) und OKP (Ed25519/Ed448/X25519/X448). Keine mathematische Schlüsselvalidierung, Vertrauensentscheidung, Zertifikats- oder Signaturprüfung, Formatkonvertierung oder URL-Abruf. Private und symmetrische Schlüssel führen zur Ablehnung des gesamten Dokuments.",
      "64 KiB UTF-8 · 32 Schlüssel · RSA-Modulus ≤ 1.024 Bytes, Exponent ≤ 8 Bytes · Metadaten ≤ 256 Zeichen · 8 Schlüsseloperationen. Striktes JSON lehnt doppelte Mitglieder und Genauigkeitsverlust ab (Tiefe 64 / 50.000 Knoten). Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme. SHA-256 hat eine Frist von 5 s. Abbrechen verwirft verspätete Hashes; die native Digest-Berechnung selbst läuft weiter. Fehler liefern keinen Teilbericht.",
      "Eingabe und Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation oder Neuladen gelöscht. Unterstützte Metadaten bleiben sichtbar; fügen Sie keine Geheimnisse in kid oder andere Metadaten ein. Erweiterungen, Zertifikatswerte und URLs werden in den Ergebnissen ausgelassen und niemals abgerufen. Kopieren/Herunterladen erfordert eine explizite Aktion."
    ]
  },
  "idn": {
    "introduction": "Vergleichen Sie vom Browser normalisierte Unicode- und ASCII-Domain-Labels, Codepunkte sowie eingeschränkte Hinweise zur Schriftmischung ohne DNS-Anfragen.",
    "steps": [
      "Geben Sie eine Domain ein oder laden Sie das Beispiel. Keine URL, kein Port, kein Pfad, keine umgebenden Leerzeichen und keine IP-Adresse. Kurze Änderungen werden sofort übernommen.",
      "Vergleichen Sie jedes Label und seine Codepunkte. Kopieren Sie das JSON oder laden Sie es nur bei Bedarf herunter; der Bericht enthält die übermittelte Domain."
    ],
    "exampleInput": "bücher。example",
    "exampleResult": "bücher。example wird auf xn--bcher-kva.example und normalisiertes bücher.example abgebildet. Das Zeichen ü ist U+00FC (Latin). Dies bestätigt weder Sicherheit noch Registrierung.",
    "limitations": [
      "Keine Sicherheitsbewertung: Auch ohne Hinweis kann eine Domain irreführend sein. Es wird nichts aufgelöst, geöffnet oder auf Eigentümerschaft, Verfügbarkeit, TLS oder Reputation geprüft.",
      "Verwendet das WHATWG-URL- / UTS-#46-Host-Mapping dieses Browsers, keine strikte IDNA2008- oder Registrierungsvalidierung. Emoji-Akzeptanz und Unicode-Daten können je nach Browser variieren. Nach dem Mapping nur ASCII-LDH-Hostname-Labels; ein abschließender Root-Punkt bleibt erhalten.",
      "Eingeschränktes Schriftinventar, kein vollständiger Confusable-Detektor und keine Script_Extensions-Analyse. Common/Inherited sind von der Mischung ausgeschlossen; Kombinationen aus japanischem Han/Hiragana/Katakana sind erlaubt. Andere Schriften sind ausdrücklich nicht klassifiziert.",
      "Eingabe: 2 KiB UTF-8. ASCII-Labels: 63 Bytes; Domain: 253 Bytes ohne abschließenden Root-Punkt; 127 Labels. Über 128 Eingabezeichen nutzt eine um 800 ms verzögerte oder manuelle Übernahme. Abbrechen beendet das Warten; Fehler verwerfen den gesamten Bericht.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation oder Neuladen gelöscht. Der explizite JSON-Export enthält die übermittelte Domain. Keine Domain wird verlinkt, abgerufen, gespeichert, protokolliert oder in die Seiten-URL übernommen."
    ]
  },
  "http-range": {
    "introduction": "Lösen Sie erfasste Range-Byte-Positionen gegen eine bekannte Größe auf; vergleichen Sie exakte Anzahlen, Suffixe, Einträge außerhalb der Grenzen und die eindeutige Abdeckung.",
    "steps": [
      "Fügen Sie einen Range-Wert oder eine Range:-Zeile sowie die Byte-Länge der ausgewählten Repräsentation ein. Kleine Änderungen werden sofort übernommen.",
      "Vergleichen Sie die Byte-Gesamtwerte der Einträge mit der eindeutigen Abdeckung und prüfen Sie dann jeden Eintrag. Kopieren Sie den JSON-Bericht oder laden Sie ihn nur bei Bedarf herunter."
    ],
    "exampleInput": "Range: bytes=0-99, 900-, -50, 2000-\nRepresentation length (bytes): 1000",
    "exampleResult": "Bei Länge 1000: 0–99, 900–999 und 950–999 werden aufgelöst; 2000- ist nicht erfüllbar. Summe der Einträge 250 Bytes, eindeutige Abdeckung 200 Bytes.",
    "limitations": [
      "Reine Arithmetik: Sagt weder Statuscodes noch Serverunterstützung voraus. Server können Bereiche ignorieren, ablehnen oder kombinieren. Verwenden Sie die kodierte Repräsentationsgröße, wenn Content-Encoding gilt; es werden keine URLs oder Dateien abgerufen.",
      "Nur bytes=-Bereiche (geschlossen, offen und Suffix). ASCII-Leerzeichen/-Tabulatoren um Einträge sind erlaubt; leere Einträge, gefaltete/wiederholte Header-Felder, andere Einheiten und umgekehrte Bereiche werden abgelehnt. Keine Fehlerkorrektur durch Empfänger, kein If-Range, keine Vorbedingungen und kein Multipart-Framing.",
      "Offsets sind nullbasiert und inklusiv. Die unten stehenden Content-Range-Werte pro Eintrag sind arithmetische Referenzen, keine vollständige Antwort und kein empfohlener Einzel-Header für eine Multipart-Antwort.",
      "Range: 8 KiB UTF-8 / 32 Einträge. Jede Zahl: 40 Dezimalziffern. Länge: 56 Roh-Bytes / 40 Ziffern, Null erlaubt. Über 2.048 kombinierte Zeichen nutzt eine um 800 ms verzögerte oder manuelle Übernahme; Abbrechen beendet das Warten. Fehler verwerfen den gesamten Bericht.",
      "Eingaben und Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation oder Neuladen gelöscht. Der explizite JSON-Export enthält sowohl die deklarierten Einträge als auch die berechneten Offsets. Keine Eingabe gelangt in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "git-patch": {
    "introduction": "Aufgezeichnete Git-Patch-Dateien, Hunks, Hinzufügungen, Löschungen und Umbenennungsmetadaten lokal prüfen.",
    "steps": [
      "Zwei-Wege-Ausgabe von git diff --patch einfügen. Eine Datei auswählen und einen Hunk aufklappen, um die nummerierten Zeilen zu prüfen.",
      "Den vollständigen begrenzten JSON-Bericht explizit kopieren oder herunterladen; die Dateiauswahl filtert den Export nicht."
    ],
    "exampleInput": "diff --git a/greeting.txt b/greeting.txt\nindex 1234567..abcdef0 100644\n--- a/greeting.txt\n+++ b/greeting.txt\n@@ -1,2 +1,3 @@ greeting\n Hello\n-world\n+developer\n+Welcome!\ndiff --git a/old.txt b/new.txt\nsimilarity index 100%\nrename from old.txt\nrename to new.txt\n",
    "exampleResult": "2 Dateien, 1 Hunk, 2 hinzugefügte Zeilen und 1 gelöschte Zeile; die zweite Datei ist eine Umbenennung.",
    "limitations": [
      "Schreibgeschützte Strukturprüfung, keine Garantie für Anwendbarkeit. Es werden keine Patches angewendet, keine Pfade geöffnet und keine Befehle ausgeführt.",
      "Nur standardmäßige Git-Zwei-Wege-Patches. Pfade in Anführungszeichen bleiben wörtlich erhalten; CRLF-Trennzeichen werden zu LF. Binär-, kombinierte und E-Mail-Patches werden abgelehnt. Unbekannte Datensätze oder unvollständige Hunks führen zur Ablehnung des gesamten Ergebnisses.",
      "64 KiB UTF-8 · 2.000 Zeilen · 50 Dateien · 200 Hunks · Bereichsstarts bis zu 20 Ziffern. Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme. Abbrechen stoppt ausstehende Vorgänge; das begrenzte Parsing erfolgt synchron.",
      "Eingabe und Ergebnisse bleiben im Arbeitsspeicher. Sie werden weder gesendet, protokolliert noch in der URL oder im Browser-Speicher abgelegt. Ein Werkzeugwechsel, Sprachwechsel oder Neuladen löscht sie."
    ]
  },
  "content-disposition": {
    "introduction": "Download-Dateinamen, filename*-Kodierung, Fallback-Priorität und verdächtige Namen lokal prüfen, ohne eine Antwort abzurufen.",
    "steps": [
      "Einen HTTP-Antwortfeldwert oder eine Zeile mit Content-Disposition: einfügen. Kleine Änderungen werden sofort übernommen.",
      "Den bevorzugten Namen und den Fallback vergleichen, Warnungen prüfen und Parameter aufklappen. JSON nur bei Bedarf kopieren oder herunterladen."
    ],
    "exampleInput": "Content-Disposition: attachment; filename=\"EURO rates.csv\"; filename*=UTF-8'en'%E2%82%AC%20rates.csv",
    "exampleResult": "attachment mit dem bevorzugten Dateinamen € rates.csv aus filename*. EURO rates.csv bleibt der Legacy-Fallback.",
    "limitations": [
      "Deklarierte Dateinamen sind nur hinweisend. Dies sagt keine Browser-Downloads voraus, bereinigt keinen Namen, prüft keine Dateiinhalte und garantiert keine Dateisystemsicherheit. Warnungen decken sowohl den Fallback als auch das dekodierte filename* ab.",
      "Nur ein Feld; wiederholte Parameter, kombinierte Felder und umgebrochene Zeilen (Folded Lines) werden abgelehnt. Erweiterte Werte müssen ohne Anführungszeichen stehen. UTF-8 und Legacy-ISO-8859-1 werden strikt dekodiert; andere Zeichensätze bleiben unaufgelöst. Die Form des Sprach-Subtags wird geprüft, nicht die BCP-47-Registrierung. MIME-Fortsetzungen und multipart/form-data werden nicht unterstützt.",
      "8 KiB UTF-8, 32 Parameter, 64 Zeichen pro Name, 1.024 pro unescapetem Wert. Über 2.048 Zeichen erfolgt eine Übernahme mit 800 ms Verzögerung oder manuell. Fehler verwerfen den gesamten Bericht.",
      "Eingabe und Ergebnisse bleiben im Arbeitsspeicher und werden bei Navigation oder Neuladen gelöscht. Der explizite JSON-Export enthält Dateinamen und alle Parameter; der Download-Dateiname ist festgelegt. Die Eingabe gelangt niemals in URLs, Speicher, Protokolle oder Anfragen."
    ]
  },
  "cache-status": {
    "introduction": "Die von einem aufgezeichneten Cache-Status-Header gemeldete HTTP-Cache-Kette lesen. Treffer, Weiterleitungsgründe, Next-Hop-Status und verbleibende Aktualität pro Cache einsehen.",
    "steps": [
      "Einen Feldwert oder wiederholte Cache-Status:-Zeilen einfügen. Kurze Eingaben werden sofort aktualisiert. Längere Eingaben nutzen eine Verzögerung von 800 ms oder manuelle Übernahme.",
      "Die Cache-Schichten der Reihe nach lesen und die gemeldeten Parameter aufklappen. Ein negativer Aktualitätswert bedeutet veraltet (stale). Ausgelassene Werte bleiben ungemeldet, einschließlich des Next-Hop-Status, wenn der Antwortstatus nicht verfügbar ist."
    ],
    "exampleInput": "Cache-Status: shield; hit; ttl=-12\nCache-Status: \"Edge cache\"; fwd=stale; fwd-status=304; ttl=60; stored",
    "exampleResult": "Der Shield meldet einen veralteten Treffer (stale hit) mit −12 Sekunden Aktualität. Der Edge hat einen veralteten Eintrag weitergeleitet und 304 erhalten.",
    "limitations": [
      "Bis zu 8 KiB, 32 physische Zeilen, 64 Caches und 16 Parameter pro Cache. Akzeptiert Cache-Bezeichner nach RFC 9211 und Bare-Parameter-Elemente nach RFC 8941. Doppelte Namen innerhalb eines Caches, umgebrochene Zeilen und fremde Header werden abgelehnt.",
      "Die Verarbeitung bleibt im Browser-Speicher. Der JSON-Export enthält alle Parameter, einschließlich jedes gemeldeten Cache-Schlüssels."
    ]
  },
  "cache-age": {
    "introduction": "Das geschätzte Alter einer aufgezeichneten HTTP-Antwort aus ihren Headern und drei aufgezeichneten Zeitpunkten berechnen.",
    "steps": [
      "Dieselbe Uhr für Anfrage-, Antwort- und Auswertungszeitpunkt verwenden. Vollständige Eingaben werden sofort berechnet.",
      "Die konservative Berechnung verwendet den größeren Wert aus scheinbarem Alter (apparent age) und korrigiertem Age."
    ],
    "exampleInput": "Date: Mon, 23 Nov 2026 00:00:00 GMT\nAge: 15\nRequest sent (UTC): 2026-11-23T00:00:11.250Z\nResponse received (UTC): 2026-11-23T00:00:12.500Z\nEvaluation time (UTC): 2026-11-23T00:00:20.875Z",
    "exampleResult": "Das korrigierte Age beträgt 16,250 s und übersteigt damit das scheinbare Alter von 12,500 s. Zuzüglich 8,375 s Verweilzeit ergibt dies 24,625 s.",
    "limitations": [
      "Diese Schätzung deckt das verstrichene Alter ab. Aktualitätslebensdauer (Freshness Lifetime), Cache-Wiederverwendung und das tatsächliche Cache-Verhalten liegen außerhalb des Umfangs.",
      "Eine Date-Zeile im Format IMF-fixdate und höchstens eine Age-Zeile mit 1–40 Ziffern verwenden. Explizite UTC-Zeitstempel mit bis zu drei Nachkommastellen verwenden.",
      "Eingabe und Ergebnisse bleiben im Browser-Speicher und werden beim Verlassen des Werkzeugs oder Neuladen gelöscht."
    ]
  },
  "git-blob": {
    "introduction": "Berechnen Sie beide Git-Objekt-IDs aus den exakten Bytes einer lokalen Datei.",
    "steps": [
      "Wählen Sie eine Datei bis zu 8 MiB aus. SHA-1- und SHA-256-IDs werden lokal berechnet.",
      "Verwenden Sie die ID, die zum Objektformat Ihres Repositorys passt."
    ],
    "exampleInput": "empty.bin (0 B)",
    "exampleResult": "SHA-1 e69de29bb2d1d6434b8b29ae775ad8c2e48c5391\nSHA-256 473a0f4c3be8a93681a267e3b1e9a7dcda1185436fe141f7749120a303721813",
    "limitations": [
      "Verwendet die unverarbeiteten Datei-Bytes ohne Git-Filter oder Zeilenende-Konvertierung. SHA-1 wird zur Git-Kompatibilität bereitgestellt."
    ]
  },
  "server-timing": {
    "introduction": "Aufgezeichnete Server-Metriken, exakte dezimale Dauern, Beschreibungen und wiederholte Parameter lokal auslesen.",
    "steps": [
      "Einen Feldwert oder wiederholte Server-Timing:-Zeilen einfügen. Kleine Änderungen werden sofort übernommen; es werden keine Anfragen gesendet.",
      "Die einzelnen Metriken prüfen und ihre Parameterlisten aufklappen. Den JSON-Bericht nur bei Bedarf kopieren oder herunterladen; er enthält Beschreibungen und Erweiterungswerte."
    ],
    "exampleInput": "Server-Timing: cache;desc=\"hit, edge\", db;dur=53.25\nServer-Timing: app;dur=47.2;desc=\"render\"",
    "exampleResult": "Drei Metriken: cache hat eine Beschreibung mit einem Komma, db deklariert 53.25 und app deklariert 47.2. Die fehlende Dauer von cache ist nicht verfügbar. Diese Werte werden nicht addiert.",
    "limitations": [
      "Nur deklarierte Metriken. Millisekunden werden empfohlen, aber der Server wählt die Einheit. Metriken können sich überschneiden: Es werden weder Gesamtsumme, Startzeit, Zeitachse noch tatsächliche Leistung abgeleitet. Fehlende oder nicht unterstützte Dauern bleiben nicht verfügbar, niemals null.",
      "Strikte Sender-Syntax: Token-Namen und Token-/Quoted-Werte, mit optionalen Leerzeichen um =. Keine Browser-Fehlerkorrektur, Statuszeilen, anderen Header oder umgebrochenen Zeilen. Namen und Parameternamen behalten ihre Groß-/Kleinschreibung; nur kleingeschriebenes dur und desc werden erkannt.",
      "8 KiB UTF-8 · 32 physische Zeilen · 64 Metriken · 16 Parameter pro Metrik · Namen 64 Zeichen · dekodierte Werte 1.024 Zeichen. Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme. Syntax- oder Grenzwertfehler verwerfen den gesamten Bericht.",
      "Dauer liegt außerhalb der unterstützten vorzeichenlosen Dezimalnotation (kein Vorzeichen oder Exponent). Der Rohparameter bleibt sichtbar; numerisches Browser-Parsing wird nicht simuliert.",
      "Eingabe und Bericht bleiben im Arbeitsspeicher und werden bei Navigation oder Neuladen gelöscht. Kopieren/Herunterladen erfolgt nur auf Anforderung. Keine Eingaben in URLs, Speicher, Protokollen oder Netzwerkanfragen."
    ]
  },
  "cache-control": {
    "introduction": "Cache-Direktiven von Antworten, exakte Sekundenangaben, doppelte Argumente und unbekannte Erweiterungen lokal erklären.",
    "steps": [
      "Einen einzelnen Antwortfeldwert oder mehrere Cache-Control:-Zeilen einfügen. Das Beispiel verwendet synthetische Header. Kleine Änderungen werden sofort aktualisiert; längere Eingaben unterstützen automatische Verzögerung, manuelle Übernahme und Abbrechen.",
      "Jede Direktive, die exakten deklarierten Sekunden und Warnungen prüfen. Wiederholte Direktiven bleiben getrennt; es wird kein effektiver Wert ausgewählt. Den JSON-Bericht nur bei Bedarf kopieren oder herunterladen."
    ],
    "exampleInput": "Cache-Control: public, max-age=60\nCache-Control: max-age=120, x-cache=\"edge, local\"",
    "exampleResult": "Vier Direktiven. Beide max-age-Einträge sind als doppelt markiert; das Komma in Anführungszeichen in x-cache bleibt innerhalb seines einzelnen Arguments. x-cache ist eine nicht interpretierte Erweiterung.",
    "limitations": [
      "Direktiven-Inspektion, keine Cache-Simulation. Die tatsächliche Wiederverwendung hängt auch von der Anfrage, dem Status, Age, Date, Expires, Validatoren, Vary und der Cache-Implementierung ab. Keine Garantie für Cache-Fähigkeit oder Datenschutz.",
      "8 KiB UTF-8 · 32 physische Zeilen · 128 Direktiven · Namen 64 Zeichen · Werte 1.024 Zeichen. Über 2.048 Zeichen: 800 ms Verzögerung oder manuelle Übernahme. Grenzwertüberschreitungen lehnen den gesamten Bericht ab.",
      "Antwortdirektiven nach RFC 9111 sowie immutable, stale-while-revalidate und stale-if-error. Nur Tokens und HTTP-Quoted-Strings; strikte Gleichheitszeichen-Syntax, kein veraltetes Zeilenfalten (Line Folding), keine Statuszeile, keine anderen Header und keine Auswertung von Anfragedirektiven. Sehr große Sekundenwerte bleiben exakte Zeichenketten; Caches können ihren numerischen Bereich begrenzen.",
      "Unbekannte Erweiterungen und ungültige bekannte Argumente werden ausgewiesen. Syntax- oder Größenfehler liefern keinen Teilbericht. Eingaben/Ergebnisse bleiben im Arbeitsspeicher, niemals in URLs, Speicher, Protokollen oder Anfragen; Navigation/Neuladen löscht sie. Es werden keine neuen Abhängigkeiten oder externen Ressourcen geladen."
    ]
  },
  "cors": {
    "introduction": "Einen fehlgeschlagenen Cross-Origin-Fetch anhand bereits aufgezeichneter Antwort-Header untersuchen. Die eigentliche Antwort und eine separate OPTIONS-Antwort mit Origin, Methode und Credentials-Modus Ihrer Anfrage vergleichen. Vom angegebenen Origin wird nichts angefordert.",
    "steps": [
      "Einen exakt serialisierten HTTP(S)-Request-Origin ohne abschließenden Schrägstrich oder null eingeben. Die Methode wählen und festlegen, ob die spätere Anfrage credentials: include verwendet.",
      "Die CORS-unsicheren Request-Header-Namen aus der echten Anfrage eingeben, nicht deren Werte. Beispielsweise ist Content-Type mit application/json unsicher. Leer bedeutet keine unsicheren Namen; dieses Werkzeug leitet keine Safelist-Zulassung aus Werten ab. Preflight nur erzwingen, wenn das Flag use-CORS-preflight zutrifft.",
      "Name: value-Zeilen in die separaten Felder für die eigentliche Antwort und die OPTIONS-Antwort einfügen. Keine Statuszeilen oder Bodys einfügen. Den OPTIONS-Status separat eingeben und dann die Bedingungstabelle prüfen. Bericht nur bei Bedarf exportieren."
    ],
    "exampleInput": "Origin: https://app.example\nMethod: PUT\ncredentials: include\nUnsafe names: authorization, content-type\n\nActual response:\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nVary: Origin\n\nOPTIONS response (204):\nAccess-Control-Allow-Origin: https://app.example\nAccess-Control-Allow-Credentials: true\nAccess-Control-Allow-Methods: PUT\nAccess-Control-Allow-Headers: Authorization, Content-Type\nVary: Origin",
    "exampleResult": "PUT und die beiden unsicheren Namen erfordern einen Preflight. Mit beiden exakten Origins, beiden kleingeschriebenen true-Credentials-Werten, Status 204, PUT und expliziten Einträgen für Authorization/Content-Type erlauben die angegebenen Bedingungen möglicherweise den Zugriff. Das Ändern von Allow-Origin auf * schlägt bei credentials: include fehl.",
    "limitations": [
      "Nur statische Bedingungen, keine Browser- oder Sicherheitsgarantie. Setzt Cross-Origin-Fetch voraus. Weiterleitungen, Preflight-Caches, CSP, DNS/TLS, Private-Network-Regeln und Cookie-Richtlinien liegen außerhalb des Umfangs. Ein CORS-Fehler verhindert nicht alle Nebeneffekte von Anfragen. Expose-Headers und Max-Age werden nicht ausgewertet.",
      "Jede Antwort: 16 KiB UTF-8 / 100 physische Zeilen. Origin: 2 KiB; Methode: 32 ASCII-Zeichen; unsichere Namen: 2 KiB / 32 Einträge; Antwortlisten: 128 Einträge. Zu große oder fehlerhafte Eingaben werden abgelehnt, niemals gekürzt. Lange Eingaben nutzen eine Verzögerung von 800 ms, manuelle Übernahme und Abbrechen. Alle Eingaben und Ergebnisse bleiben im Arbeitsspeicher.",
      "HTTP(S)-Origins müssen bereits serialisiert sein: Host in Kleinbuchstaben, Punycode und keinen Standardport verwenden. Vom Browser gesteuerte Header-Namen und Method-Override-Header-Namen werden nicht unterstützt. Methoden werden nach der Standardnormalisierung von Fetch unter Berücksichtigung der Groß-/Kleinschreibung abgeglichen; Allow-Headers ignoriert die Groß-/Kleinschreibung. Authorization benötigt immer einen expliziten Allow-Headers-Eintrag."
    ]
  },
  "html-entities": {
    "introduction": "Kodieren Sie Text sicher als HTML-Zeichenreferenzen und dekodieren Sie eine dokumentierte Auswahl benannter oder gültiger numerischer Referenzen, ohne Markup zu interpretieren.",
    "steps": [
      "Wählen Sie die Richtung sowie minimale oder vollständige Maskierung und geben Sie Ihren Text ein.",
      "Prüfen und kopieren Sie das Ergebnis. Die Dekodierung erfolgt in genau einem Durchlauf."
    ],
    "exampleInput": "<p title=\"Hello\">A & B 👋</p>",
    "exampleResult": "Minimale Kodierung ergibt &lt;p title=&quot;Hello&quot;&gt;A &amp; B 👋&lt;/p&gt;. Der vollständige Modus wandelt Nicht-ASCII-Zeichen in numerische Referenzen um.",
    "limitations": [
      "Max. 64 KiB Eingabe. Die Dekodierung benannter Referenzen unterstützt nur amp/lt/gt/quot/apos/nbsp/copy/reg/trade/euro/hellip/mdash/ndash/times/divide. Ungültige und unbekannte Referenzen bleiben wörtlich erhalten. Markup wird niemals ausgeführt."
    ]
  },
  "url-encode": {
    "introduction": "Konvertieren Sie Zeichenfolgen per Prozentkodierung für Komponenten, Formulare oder Pfade mit erhaltenen Schrägstrichen; es wird keine URL aufgerufen.",
    "steps": [
      "Wählen Sie die Konvertierungsrichtung und den Kodierungsmodus und geben Sie eine Zeichenfolge ein.",
      "Prüfen und kopieren Sie das Ergebnis."
    ],
    "exampleInput": "A B/日+?",
    "exampleResult": "Der Komponentenmodus kodiert A B/日+? als A%20B%2F%E6%97%A5%2B%3F; der Pfadmodus behält den Schrägstrich bei.",
    "limitations": [
      "Max. 64 KiB Eingabe. Nur der Formularmodus behandelt + beim Dekodieren als Leerzeichen. Fehlerhafte Escapesequenzen und ungültiges UTF-8 führen zu Fehlern. Das Werkzeug analysiert oder lädt keine URLs."
    ]
  },
  "dummy-text": {
    "introduction": "Erzeugen Sie reproduzierbaren Blindtext aus festen synthetischen Sätzen in sechs Sprachstilen.",
    "steps": [
      "Wählen Sie Sprache, Einheit (Absätze, Sätze oder Zeichen), Anzahl und Startwert.",
      "Kopieren Sie die Ausgabe oder laden Sie sie herunter."
    ],
    "exampleInput": "language=ja; unit=paragraphs; count=3; seed=42",
    "exampleResult": "Japanisch / 3 Absätze / Startwert 42 erzeugt immer dieselben drei Absätze.",
    "limitations": [
      "Höchstens 30 Absätze, 120 Sätze oder 10.000 Unicode-Skalarwerte; maximal 64 KiB Ausgabe. Die Sätze sind synthetisch und enthalten keine echten personenbezogenen Daten."
    ]
  },
  "css-specificity": {
    "introduction": "Vergleichen Sie die CSS-Selektorspezifität (a,b,c) mit Zuordnung des Beitrags jedes Tokens.",
    "steps": [
      "Geben Sie einen oder mehrere kommagetrennte Selektoren ein.",
      "Prüfen Sie die Komponentenwerte und kopieren Sie den Bericht."
    ],
    "exampleInput": "main#app .card:hover::before, p:where(#preview) > a",
    "exampleResult": "Der erste Selektor hat den Wert (1,2,2), der zweite (0,0,2). :where trägt null bei.",
    "limitations": [
      "Höchstens 4.096 Zeichen, 32 Selektoren und 8 Verschachtelungsebenen. Unterstützt wird eine strenge Teilmenge von Selectors 4; verschachteltes & und nicht unterstützte Pseudofunktionen führen zu Fehlern statt zu Schätzungen."
    ]
  },
  "fluid-type": {
    "introduction": "Erzeugen Sie einen linear interpolierten CSS-clamp-Ausdruck aus zwei Wertepaaren für Viewportbreite und Schriftgröße.",
    "steps": [
      "Geben Sie untere und obere Schriftgrößen und Viewportbreiten sowie den Basiswert in px pro rem ein.",
      "Bewegen Sie den Vorschauregler und kopieren Sie anschließend das erzeugte CSS."
    ],
    "exampleInput": "minSize=16px; maxSize=24px; minViewport=320px; maxViewport=1280px; rootSize=16px",
    "exampleResult": "Das Beispiel erzeugt font-size: clamp(1rem, calc(0.833333vw + 0.833333rem), 1.5rem);",
    "limitations": [
      "Schriftgrößen 0,5–256 px, Breiten 240–10.000 px, Basis 8–32 px. Die Viewportbreiten müssen aufsteigend sein. CSS-Koeffizienten werden auf sechs Dezimalstellen gerundet; der tatsächliche rem-Wert hängt von der Wurzelschriftgröße des Browsers ab."
    ]
  },
  "text-stats": {
    "introduction": "Zählen Sie Unicode-Grapheme, Wörter, Zeilen und Bytes; ändern Sie die Groß-/Kleinschreibung.",
    "steps": [
      "Geben Sie Text ein oder laden Sie das bereitgestellte Beispiel; wählen Sie bei Bedarf einen Modus oder eine Kategorie.",
      "Prüfen Sie Ergebnis, Diagnosehinweise und Einschränkungen. Kopieren Sie nur bei Bedarf. Eingaben werden weder gespeichert noch übertragen."
    ],
    "exampleInput": "Hello 👩‍💻\n日本語",
    "exampleResult": "Das zusammengesetzte Emoji ist ein einzelner Graphem-Cluster, besteht aber aus mehreren UTF-16-Code-Units und UTF-8-Bytes.",
    "limitations": [
      "UTF-8 max. 128 KiB. Wortgrenzen verwenden Intl.Segmenter; Änderungen von Groß-/Kleinschreibung und Trennzeichen können Informationen verlieren.",
      "Größere Eingaben nutzen die um 800 ms verzögerte bzw. manuelle Anwenden-Steuerung; kleinere Eingaben werden sofort aktualisiert. Ausgaben werden nicht als Code oder HTML ausgeführt."
    ]
  },
  "string-literals": {
    "introduction": "Kodieren oder dekodieren Sie strikte JSON-, JS-, C-, XML-, CSV- und SQL-Textliterale.",
    "steps": [
      "Geben Sie Text ein oder laden Sie das bereitgestellte Beispiel; wählen Sie bei Bedarf einen Modus oder eine Kategorie.",
      "Prüfen Sie Ergebnis, Diagnosehinweise und Einschränkungen. Kopieren Sie nur bei Bedarf. Eingaben werden weder gespeichert noch übertragen."
    ],
    "exampleInput": "Hello \"world\"\n日本語",
    "exampleResult": "Der JSON-Modus setzt umschließende doppelte Anführungszeichen und maskiert die eingebetteten Anführungszeichen sowie den Zeilenumbruch.",
    "limitations": [
      "Max. 64 KiB Eingabe. JS entspricht der JSON-kompatiblen Teilmenge; die Ausgabe wird niemals ausgewertet oder gerendert.",
      "Größere Eingaben nutzen die um 800 ms verzögerte bzw. manuelle Anwenden-Steuerung; kleinere Eingaben werden sofort aktualisiert. Ausgaben werden nicht als Code oder HTML ausgeführt."
    ]
  },
  "http-reference": {
    "introduction": "Schlagen Sie mitgelieferte HTTP-Statuscodes und Medientypen ohne Netzwerkanfrage nach.",
    "steps": [
      "Geben Sie Text ein oder laden Sie das bereitgestellte Beispiel; wählen Sie bei Bedarf einen Modus oder eine Kategorie.",
      "Prüfen Sie Ergebnis, Diagnosehinweise und Einschränkungen. Kopieren Sie nur bei Bedarf. Eingaben werden weder gespeichert noch übertragen."
    ],
    "exampleInput": "404",
    "exampleResult": "404 Not Found gehört zur 4xx-Klasse; das Cache-Verhalten hängt von der Antwortrichtlinie ab.",
    "limitations": [
      "Kleine kuratierte Offline-Auswahl, kein Live-Verzeichnis. Bis zu 128 Zeichen und 20 angezeigte Ergebnisse.",
      "Größere Eingaben nutzen die um 800 ms verzögerte bzw. manuelle Anwenden-Steuerung; kleinere Eingaben werden sofort aktualisiert. Ausgaben werden nicht als Code oder HTML ausgeführt."
    ]
  },
  "git-conflicts": {
    "introduction": "Finden Sie ungelöste Merge- und diff3-Konfliktmarker und vergleichen Sie beide Versionen.",
    "steps": [
      "Geben Sie Text ein oder laden Sie das bereitgestellte Beispiel; wählen Sie bei Bedarf einen Modus oder eine Kategorie.",
      "Prüfen Sie Ergebnis, Diagnosehinweise und Einschränkungen. Kopieren Sie nur bei Bedarf. Eingaben werden weder gespeichert noch übertragen."
    ],
    "exampleInput": "<<<<<<< HEAD\nours\n||||||| base\noriginal\n=======\ntheirs\n>>>>>>> topic",
    "exampleResult": "Zeigt ours und theirs getrennt an, zusammen mit der diff3-Basisversion (ancestor). Keine der beiden Seiten wird automatisch für Sie ausgewählt.",
    "limitations": [
      "Maximal 256 KiB und 32 vollständige Konflikte. Fehlerhafte und verschachtelte Marker werden markiert, nicht automatisch aufgelöst.",
      "Größere Eingaben nutzen die um 800 ms verzögerte bzw. manuelle Anwenden-Steuerung; kleinere Eingaben werden sofort aktualisiert. Ausgaben werden nicht als Code oder HTML ausgeführt."
    ]
  },
  "color-converter": {
    "introduction": "Rechnen Sie sRGB-Farben einschließlich Alpha-Kanal um und zeigen Sie eine Transparenz-Vorschau an.",
    "steps": [
      "Geben Sie Text ein oder laden Sie das bereitgestellte Beispiel; wählen Sie bei Bedarf einen Modus oder eine Kategorie.",
      "Prüfen Sie Ergebnis, Diagnosehinweise und Einschränkungen. Kopieren Sie nur bei Bedarf. Eingaben werden weder gespeichert noch übertragen."
    ],
    "exampleInput": "#33669980",
    "exampleResult": "Die sRGB-Kanäle sind (51,102,153), der Alpha-Wert beträgt 128/255; die letzten beiden HEX-Ziffern kodieren den Alpha-Kanal.",
    "limitations": [
      "Akzeptiert Hex- sowie numerische rgb/hsl/hsv-Notation. HSV ist keine CSS-Funktion; Rundungen sind verlustbehaftet.",
      "Größere Eingaben nutzen die um 800 ms verzögerte bzw. manuelle Anwenden-Steuerung; kleinere Eingaben werden sofort aktualisiert. Ausgaben werden nicht als Code oder HTML ausgeführt."
    ]
  },
  "sri": {
    "introduction": "SHA-256/384/512 Subresource Integrity für exakte lokale Bytes erstellen.",
    "steps": [
      "Eine lokale Datei auswählen (einschließlich leerer Dateien) oder rohe hexadezimale Bytes eingeben.",
      "SHA-256/384/512 wählen, den Digest prüfen und den Beispiel-Ressourcenpfad im HTML ersetzen."
    ],
    "exampleInput": "Hex: 63 6F 6E 73 6F 6C 65 2E 6C 6F 67 28 31 29 3B 0A",
    "exampleResult": "Die exakten Bytes ergeben eine Zeichenkette integrity=sha256-…. Eine Änderung des Zeilenendes ändert auch den Digest.",
    "limitations": [
      "Lokale Datei oder rohe hexadezimale Bytes, max. 8 MiB. HTML verwendet Platzhalterpfade. Es wird keine URL abgerufen."
    ]
  },
  "encoding": {
    "introduction": "Rohe UTF-8-/UTF-16-Bytes, BOM und CRLF/LF/CR-Zeilenenden prüfen.",
    "steps": [
      "Eine lokale Textdatei als Bytes laden; die strikte Kodierungs- und BOM-Interpretation einsehen.",
      "Die CRLF/LF/CR-Anzahlen prüfen. Nur gültiges Unicode kann in BOM-freies UTF-8 konvertiert werden."
    ],
    "exampleInput": "sample.txt: EF BB BF 41 0D 0A 42 0A 43 0D",
    "exampleResult": "Das Beispiel ist UTF-8 mit BOM und enthält ein CRLF, ein LF und ein CR.",
    "limitations": [
      "Max. 8 MiB. Legacy-Kodierungen werden nicht erraten. Strikte Konvertierung von Unicode zu UTF-8 ist opt-in."
    ]
  },
  "magic": {
    "introduction": "Häufige Dateisignaturen mit einer Dateinamenerweiterung vergleichen.",
    "steps": [
      "Eine lokale Binärdatei auswählen.",
      "Präfix- und End-Bytes, bekannte Signaturen und Abweichungen der Dateierweiterung prüfen."
    ],
    "exampleInput": "sample.png: 89 50 4E 47 0D 0A 1A 0A",
    "exampleResult": "Die acht Signatur-Bytes deuten auf einen PNG-Kandidaten hin. Dies allein beweist nicht, dass die Datei gültig oder sicher ist.",
    "limitations": [
      "Max. 8 MiB. Nur feste Signaturen, kein vollständiger Dateiparser oder Malware-Scanner."
    ]
  },
  "user-agent": {
    "introduction": "Wahrscheinlichen Browser, Engine, Betriebssystem, Gerät und Crawler aus einer UA-Zeichenkette erkennen.",
    "steps": [
      "Eine einzelne User-Agent-Zeichenkette einfügen oder ein synthetisches Beispiel laden.",
      "Erkannte Tokens prüfen und beachten, dass dies nicht vertrauenswürdige, potenziell eingefrorene oder gefälschte Hinweise sind."
    ],
    "exampleInput": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/129.0 Safari/537.36 Edg/129.0",
    "exampleResult": "Das Beispiel sieht nach Edge unter Windows mit Blink aus, aber das tatsächliche Betriebssystem und der Browser sind nicht authentifiziert.",
    "limitations": [
      "Heuristiken aus bis zu 8 KiB Text, kein Beweis für die Geräteidentität. Client Hints sind nicht vorhanden."
    ]
  },
  "set-cookie": {
    "introduction": "SameSite, Secure, HttpOnly, Partitioned und Präfix-Einschränkungen prüfen.",
    "steps": [
      "Einen Set-Cookie-Header pro Zeile einfügen. Header nicht mit Kommas verbinden.",
      "Flags pro Cookie, SameSite, Präfixe, Warnungen und ausgelassene Werte prüfen."
    ],
    "exampleInput": "Set-Cookie: __Host-session=sample; Secure; HttpOnly; Path=/; SameSite=Lax",
    "exampleResult": "__Host-session hat Secure, HttpOnly, Path=/ und SameSite=Lax; sein Wert wird im Bericht niemals angezeigt.",
    "limitations": [
      "Bis zu 64 KiB / 64 separate Header. Cookie-Werte werden niemals angezeigt oder exportiert. Es werden keine Cookies gesetzt."
    ]
  },
  "cubic-bezier": {
    "introduction": "Passen Sie eine CSS-Zeitfunktion mit einer abgetasteten Kurve und Bewegungsvorschau an.",
    "steps": [
      "Ändern Sie die Einstellungen oder fügen Sie Ihre Eingabe ein. Die Verarbeitung bleibt in diesem Browser.",
      "Prüfen Sie das Ergebnis und kopieren Sie es bei Bedarf oder laden Sie es herunter."
    ],
    "exampleInput": "x1=.25, y1=.1, x2=.25, y2=1; duration=600 ms",
    "exampleResult": "cubic-bezier(0.25, 0.1, 0.25, 1)",
    "limitations": [
      "x1/x2 müssen zwischen 0 und 1 liegen, y1/y2 zwischen −5 und 5; Dauer 50–20.000 ms. Die Kurve wird abgetastet, die Vorschau berücksichtigt reduzierte Bewegung."
    ]
  },
  "css-gradient": {
    "introduction": "Erstellen Sie lineare und radiale Verläufe mit bearbeitbaren Farbstopps.",
    "steps": [
      "Ändern Sie die Einstellungen oder fügen Sie Ihre Eingabe ein. Die Verarbeitung bleibt in diesem Browser.",
      "Prüfen Sie das Ergebnis und kopieren Sie es bei Bedarf oder laden Sie es herunter."
    ],
    "exampleInput": "linear 90deg; #3366FF 0%, #FF8C00CC 100%",
    "exampleResult": "linear-gradient(90deg, #3366FF 0%, #FF8C00CC 100%)",
    "limitations": [
      "2–8 Farbstopps mit sechs- oder achtstelligen HEX-Werten und Positionen von 0–100 %. Die Browserinterpolation folgt CSS; keine Netzwerkzugriffe."
    ]
  },
  "svg-placeholder": {
    "introduction": "Erstellen Sie ein lokal herunterladbares SVG- oder PNG-Bild mit Textbeschriftung.",
    "steps": [
      "Ändern Sie die Einstellungen oder fügen Sie Ihre Eingabe ein. Die Verarbeitung bleibt in diesem Browser.",
      "Prüfen Sie das Ergebnis und kopieren Sie es bei Bedarf oder laden Sie es herunter."
    ],
    "exampleInput": "640×360, #2D5B8A, label='640 × 360'",
    "exampleResult": "<svg xmlns=\"http://www.w3.org/2000/svg\" ...>…</svg> (SVG- und PNG-Export)",
    "limitations": [
      "Abmessungen 1–4096 px (max. 4 MP); Beschriftung höchstens 160 UTF-8-Bytes. SVG-Inhalte werden maskiert, ohne Skripte oder URLs."
    ]
  },
  "path-batch": {
    "introduction": "Prüfen Sie Änderungen an Präfix, Groß-/Kleinschreibung, Nummerierung und Trennzeichen, ohne Dateien anzufassen.",
    "steps": [
      "Ändern Sie die Einstellungen oder fügen Sie Ihre Eingabe ein. Die Verarbeitung bleibt in diesem Browser.",
      "Prüfen Sie das Ergebnis und kopieren Sie es bei Bedarf oder laden Sie es herunter."
    ],
    "exampleInput": "src/Report.txt\nsrc/report.txt; suffix=-new",
    "exampleResult": "src/Report-new.txt / src/report-new.txt; mögliche Kollision bei ignorierter Groß-/Kleinschreibung",
    "limitations": [
      "Bis zu 500 Zeilen / 64 KiB; Dateien werden niemals umbenannt. Die Kollisionserkennung ignoriert Groß-/Kleinschreibung und ist auf anderen Systemen als Windows näherungsweise."
    ]
  },
  "color-palette": {
    "introduction": "Erzeugen Sie analoge, komplementäre oder triadische Farbfelder auf HSL-Basis.",
    "steps": [
      "Ändern Sie die Einstellungen oder fügen Sie Ihre Eingabe ein. Die Verarbeitung bleibt in diesem Browser.",
      "Prüfen Sie das Ergebnis und kopieren Sie es bei Bedarf oder laden Sie es herunter."
    ],
    "exampleInput": "base=#3366FF, count=5, analogous",
    "exampleResult": "Fünf deterministische HSL-Farbtöne und kopierbare CSS-Variablen",
    "limitations": [
      "2–8 sRGB-Farben aus HEX-Werten, optional mit Alpha. HSL-Harmonie garantiert keinen WCAG-konformen Kontrast."
    ]
  },
  "chmod": {
    "introduction": "Prüfen Sie Linux-Dateiberechtigungsbits, bevor Sie einen Modus ändern. Konvertieren Sie Oktalwerte und rwx-Kontrollkästchen, prüfen Sie gezielte symbolische Änderungen in der Vorschau und vergleichen Sie Erstellungsberechtigungen unter umask.",
    "steps": [
      "Geben Sie drei oder vier Oktalziffern ein oder wählen Sie ein Beispiel und passen Sie die Bits für Eigentümer, Gruppe, Andere und Sonderbits an. Kleine Berechnungen werden sofort aktualisiert.",
      "Prüfen Sie einen Ausdruck mit expliziten Benutzerklassen wie u+x,g-w,o= in der Vorschau. Wählen Sie bei Bedarf die Verzeichnissemantik. Übernehmen Sie die Vorschau bewusst, um den ausgewählten Modus zu ersetzen.",
      "Geben Sie umask separat ein, um typische Beispiele für die Datei- und Verzeichniserstellung zu sehen. Kopieren Sie den GNU/Linux-Beispielbefehl nur bei Bedarf; ersetzen Sie ./path vor der Verwendung."
    ],
    "exampleInput": "mode: 0644\nsymbolic: u+x,g-w,o=\numask: 022",
    "exampleResult": "0644 entspricht rw-r--r--. Die symbolische Vorschau ergibt 0740 (rwxr-----). Bei angeforderten Erstellungsmodi 0666/0777 und ohne Standard-ACL ergibt umask 022 für Dateien 0644 und für Verzeichnisse 0755.",
    "limitations": [
      "Dies ist ein 12-Bit-Rechner, kein Simulator für effektiven Zugriff oder Dateisysteme. Befehle werden nicht ausgeführt; ACLs, Eigentümer, übergeordnete Berechtigungen und Einhängeoptionen liegen außerhalb des Umfangs.",
      "Symbolische Eingaben erfordern explizites u/g/o/a, einen Operator +, - oder = pro Abschnitt und rwxst. X, das Kopieren von Berechtigungen und innerer Leerraum werden nicht unterstützt. Höchstens 256 UTF-8-Bytes und 32 Abschnitte; Oktal-/umask-Eingaben dürfen höchstens 16 rohe Zeichen enthalten.",
      "Bei Verzeichnissen erhält = nicht genannte setuid-/setgid-Bits; explizites u-s/g-s löscht sie. Der kopierte fünfstellige GNU-Oktaloperand steuert alle Sonderbits. Die umask-Beispiele sind von chmod getrennt."
    ]
  },
  "base64": {
    "introduction": "Kodieren Sie UTF-8-Text als Base64 oder dekodieren Sie Base64 zurück zu UTF-8. Die Konvertierung erfolgt vollständig in Ihrem Browser.",
    "steps": [
      "Wählen Sie Kodieren oder Dekodieren sowie das Standard- oder URL-sichere Alphabet und geben Sie Text ein.",
      "Kurze Eingaben werden sofort aktualisiert. Längere Texte werden nach einer kurzen Verzögerung in einem Worker verarbeitet; manuelles Anwenden ist möglich.",
      "Kopieren Sie das Ergebnis, laden Sie es herunter oder tauschen Sie es mit der Eingabe, um die umgekehrte Konvertierung durchzuführen."
    ],
    "exampleInput": "こんにちは 👋",
    "exampleResult": "Die Standardkodierung ergibt 44GT44KT44Gr44Gh44GvIPCfkYs= und wandelt 20 UTF-8-Bytes in 28 Base64-Zeichen um.",
    "limitations": [
      "Die Eingabe ist auf 256 KiB begrenzt. Die Standardausgabe verwendet = als Auffüllzeichen; die URL-sichere Ausgabe ersetzt + und / und lässt Auffüllzeichen weg.",
      "Die Dekodierung akzeptiert kanonischen Text mit oder ohne Auffüllzeichen, jedoch keinen Leerraum, keine ungültigen Zeichen, keine von null verschiedenen ungenutzten Bits und kein ungültiges UTF-8. Beliebige Binärdateien werden nicht unterstützt.",
      "Ungepaarte UTF-16-Surrogate werden abgelehnt statt ersetzt. Große Eingaben verwenden einen abbrechbaren Worker mit einem Zeitlimit von 5 Sekunden. Die Eingabe wird weder gespeichert noch übertragen."
    ]
  },
  "timestamp": {
    "introduction": "Rechnen Sie RFC-3339-Zeitpunkte, vorzeichenbehaftete Unix-Epochensekunden und Unix-Millisekunden ohne Netzwerkanfragen um.",
    "steps": [
      "Wählen Sie das Eingabeformat und geben Sie einen Wert ein. RFC 3339 erfordert einen expliziten Zeitzonen-Offset.",
      "Wählen Sie eine IANA-Anzeigezone. Vergleichen Sie UTC, exakte Epocheneinheiten und die angezeigte Ortszeit."
    ],
    "exampleInput": "2026-10-12T12:30:00+09:00",
    "exampleResult": "2026-10-12T03:30:00.000Z in UTC. Das Umschalten der Anzeigezone ändert die Epochenzeit nicht.",
    "limitations": [
      "Bis zu 256 Eingabebytes, 80 Zeichen für die Zeitzone, vierstellige Jahreszahlen und bis zu 3 Nachkommastellen bei Sekunden. Ungültige Kalenderdaten, unbekannte Zonen und Werte außerhalb des JavaScript-Date-Bereichs werden abgelehnt. Eine lokale Uhrzeit ohne Offset kann nicht umgerechnet werden."
    ]
  },
  "jwt": {
    "introduction": "Dekodieren Sie JWT-Header und -Claims, ohne einem der Segmente zu vertrauen oder eine Signatur zu prüfen.",
    "steps": [
      "Fügen Sie ein dreiteiliges kompaktes JWT ein. Header und Payload müssen kanonische base64url-kodierte UTF-8-JSON-Objekte enthalten.",
      "Prüfen Sie den nicht vertrauenswürdigen Algorithmus, die Claims und die umgerechneten iat/nbf/exp-Zeitstempel; nutzen Sie dieses Tool niemals als Authentifizierungsprüfung."
    ],
    "exampleInput": "eyJhbGciOiJub25lIn0.eyJzdWIiOiJkZW1vIiwiZXhwIjoyMDAwMDAwMDAwfQ.",
    "exampleResult": "Das Beispiel deklariert alg=none, Subject demo und besitzt keine Signatur. Seine Claims bleiben weiterhin unverifiziert.",
    "limitations": [
      "Maximal 64 KiB. Keine Validierung von Issuer, Audience, Signatur, Schlüssel, Ablauf-Richtlinie oder Clock-Skew; keine Netzwerkabfrage. Hier eingefügte Secrets verbleiben im Arbeitsspeicher des Browsers, bis Sie das Tool verlassen."
    ]
  },
  "ids": {
    "introduction": "Erzeugen Sie UUID v4, RFC 9562 UUID v7 oder ULID-Kennungen mit der kryptografischen Zufallszahlenerzeugung des Browsers. Prüfen Sie zeitbasierte IDs.",
    "steps": [
      "Wählen Sie ein Format und erzeugen Sie 1–100 Kennungen auf einmal.",
      "Fügen Sie eine UUID v4/v7 oder ULID in den Inspektor ein, um deren Struktur zu prüfen und einen eingebetteten UTC-Zeitstempel anzuzeigen."
    ],
    "exampleInput": "Format: UUID v7 / Count: 5",
    "exampleResult": "UUID v7 beginnt mit einem 48-Bit-Unix-Millisekunden-Zeitstempel und enthält die Version-7- sowie RFC-Varianten-Bits.",
    "limitations": [
      "Maximal 100 IDs pro Durchgang. Die Erzeugung garantiert keine monoton steigenden Ergebnisse innerhalb derselben Millisekunde. IDs werden im Arbeitsspeicher erzeugt und nicht dauerhaft gespeichert."
    ]
  },
  "password": {
    "introduction": "Erzeugen Sie Passwörter oder hexadezimale Zufalls-Tokens mit dem sicheren Zufallszahlengenerator des Browsers und unverzerrtem Rejection Sampling.",
    "steps": [
      "Wählen Sie Passwort-Zeichengruppen oder Hex-Tokens, eine Länge von 8–128 und eine Anzahl von 1–20.",
      "Erzeugen Sie die Ergebnisse und kopieren Sie sie explizit. Passwörter enthalten mindestens ein Zeichen aus jeder ausgewählten Gruppe."
    ],
    "exampleInput": "Length: 24 / Count: 5 / a-z + A-Z + 0-9",
    "exampleResult": "Bei drei aktivierten Gruppen enthält jedes erzeugte Passwort mindestens einen Kleinbuchstaben, einen Großbuchstaben und eine Ziffer.",
    "limitations": [
      "Höchstens 20 Ergebnisse mit jeweils maximal 128 Zeichen; ausgeschlossene Zeichen bis zu 128. Leere ausgewählte Gruppen und ungerade Hex-Längen werden abgelehnt. Die angezeigte Entropie ist nur eine grobe Obergrenze, keine Sicherheitsgarantie. Ergebnisse werden niemals gespeichert."
    ]
  },
  "og-tags": {
    "introduction": "Erzeugen Sie maskierte Open-Graph- und Twitter-Card-Meta-Tags für ein lokales HTML-Snippet.",
    "steps": [
      "Geben Sie einen Titel und eine kanonische HTTP(S)-URL ein; fügen Sie optional Beschreibung, Bild-URL, Sprache und Artikeltyp hinzu.",
      "Prüfen Sie die reine Textvorschau und kopieren oder laden Sie die HTML-Tags herunter. Es werden keine externen Bilder geladen."
    ],
    "exampleInput": "Title: Example & Demo\nURL: https://example.com/\nDescription: A local preview",
    "exampleResult": "Der Titel Example & Demo wird im HTML-content-Attribut als Example &amp; Demo geschrieben.",
    "limitations": [
      "Titel ≤ 200 Zeichen, Beschreibung ≤ 1.000, jede URL ≤ 2.048 und Gesamteingabe ≤ 8 KiB. URL-Zugangsdaten und Nicht-HTTP(S)-Schemas werden abgelehnt. Keine Live-Crawler-Vorschau und kein externer Abruf."
    ]
  },
  "data-units": {
    "introduction": "Konvertieren Sie Bits und Bytes mit exakten SI-/IEC-Faktoren, getrennt nach Datenmengen und Übertragungsraten.",
    "steps": [
      "Geben Sie einen Wert ein oder verwenden Sie die Beispielschaltfläche. Wählen Sie das Konvertierungsformat und gegebenenfalls den passenden Kontext.",
      "Prüfen Sie die Ausgabe und die Detailtabelle; exportieren Sie das erzeugte Ergebnis mit Kopieren oder Herunterladen."
    ],
    "exampleInput": "1 (MiB → B)",
    "exampleResult": "1 MiB = 1.048.576 B; 1 MiB = 8.388.608 b. SI-MB ist nicht dasselbe wie IEC-MiB.",
    "limitations": [
      "Nur Dezimalwerte (bis zu 96 Zeichen, 24 Nachkommastellen). SI verwendet 1000, IEC 1024. Mit ≈ markierte Ergebnisse werden nach 24 Dezimalstellen abgeschnitten. Negative Werte sind mathematisch möglich, aber keine gültigen Dateigrößen.",
      "Läuft ausschließlich im Browser. Daten werden niemals an eine API gesendet oder in Einstellungen, Verlauf oder URLs gespeichert."
    ]
  },
  "css-units": {
    "introduction": "Vergleichen Sie CSS-Längeneinheiten anhand expliziter Größen für Wurzel, Element und Viewport.",
    "steps": [
      "Geben Sie einen Wert ein oder verwenden Sie die Beispielschaltfläche. Wählen Sie das Konvertierungsformat und gegebenenfalls den passenden Kontext.",
      "Prüfen Sie die Ausgabe und die Detailtabelle; exportieren Sie das erzeugte Ergebnis mit Kopieren oder Herunterladen."
    ],
    "exampleInput": "16 px; root font 16 px, element font 16 px, viewport 1440 × 900 px",
    "exampleResult": "16 px = 1 rem = 1 em; 16 px ≈ 1.111111 vw bei dieser Viewportgröße.",
    "limitations": [
      "Geben Sie eine Länge, die angenommenen Schriftgrößen von Wurzel und Element sowie Viewportbreite und -höhe in CSS-px ein. em basiert auf der angegebenen Elementschriftgröße. Brüche werden auf sechs Dezimalstellen gerundet; % und Container-Abfragen werden nicht berücksichtigt.",
      "Läuft ausschließlich im Browser. Daten werden niemals an eine API gesendet oder in Einstellungen, Verlauf oder URLs gespeichert."
    ]
  },
  "radix": {
    "introduction": "Rechnen Sie vorzeichenbehaftete Ganzzahlen exakt zwischen Binär, Oktal, Dezimal, Hexadezimal und Basis 36 um.",
    "steps": [
      "Geben Sie einen Wert ein oder nutzen Sie die Beispiel-Schaltfläche. Wählen Sie das Umrechnungsformat und ggf. den relevanten Kontext.",
      "Prüfen Sie die Ausgabe und Detailtabelle; nutzen Sie Kopieren oder Herunterladen, um das erzeugte Ergebnis zu exportieren."
    ],
    "exampleInput": "9007199254740993 (base 10)",
    "exampleResult": "Basis 2: 100000000000000000000000000000000000000000000000000001; Basis 8: 400000000000000001; Basis 16: 20000000000001; Basis 36: 2GOSA7PA2GX.",
    "limitations": [
      "Bis zu 4 KiB. Wählen Sie die Eingabebasis; bei Ziffern wird Groß-/Kleinschreibung ignoriert. Nur ein optionales Vorzeichen ist zulässig: keine Präfixe, Leerzeichen, Trennzeichen, Nachkommastellen oder Bitbreiten-Interpretation.",
      "Läuft ausschließlich im Browser. Daten werden niemals an eine API gesendet oder in Einstellungen, Verlauf oder URLs gespeichert."
    ]
  },
  "unicode-normalize": {
    "introduction": "Vergleichen Sie NFC-, NFD-, NFKC- und NFKD-Codepunkte, ohne den Ausgangstext zu verändern.",
    "steps": [
      "Geben Sie einen Wert ein oder verwenden Sie die Beispielschaltfläche. Wählen Sie das Konvertierungsformat und gegebenenfalls den passenden Kontext.",
      "Prüfen Sie die Ausgabe und die Detailtabelle; exportieren Sie das erzeugte Ergebnis mit Kopieren oder Herunterladen."
    ],
    "exampleInput": "é (e plus U+0301 COMBINING ACUTE ACCENT)",
    "exampleResult": "NFC erzeugt é (U+00E9); NFD behält U+0065 U+0301 bei. Kompatibilitätsformen können andere Zeichen verändern.",
    "limitations": [
      "Bis zu 16 KiB UTF-8-Text. Die Tabelle zeigt höchstens 32 Codepunkte pro Form. Kompatibilitätsnormalisierung kann Unterschiede entfernen; ungepaarte UTF-16-Surrogate bleiben durch JavaScript erhalten.",
      "Läuft ausschließlich im Browser. Daten werden niemals an eine API gesendet oder in Einstellungen, Verlauf oder URLs gespeichert."
    ]
  },
  "slug": {
    "introduction": "Erzeugen Sie stabile ASCII- oder Unicode-Slugs aus Textzeilen, mit Suffixen bei Kollisionen.",
    "steps": [
      "Geben Sie einen Wert ein oder verwenden Sie die Beispielschaltfläche. Wählen Sie das Konvertierungsformat und gegebenenfalls den passenden Kontext.",
      "Prüfen Sie die Ausgabe und die Detailtabelle; exportieren Sie das erzeugte Ergebnis mit Kopieren oder Herunterladen."
    ],
    "exampleInput": "Hello World\nHello World",
    "exampleResult": "hello-world und hello-world-2. Kollisionen werden über die bereitgestellten nicht leeren Zeilen hinweg aufgelöst.",
    "limitations": [
      "Bis zu 16 KiB, 100 nicht leere Zeilen. Verwendet NFKD, dann Kleinschreibung und Ersetzen von Trennzeichen. Der ASCII-Modus entfernt kombinierende Zeichen, transliteriert aber keine japanischen, chinesischen oder anderen Schriften. Wiederholte Slugs erhalten Suffixe -2 / _2.",
      "Läuft ausschließlich im Browser. Daten werden niemals an eine API gesendet oder in Einstellungen, Verlauf oder URLs gespeichert."
    ]
  },
  "unicode-escape": {
    "introduction": "Kodieren und dekodieren Sie U+-Codepunkte und JavaScript-Unicode-Escapesequenzen, ohne Code auszuwerten.",
    "steps": [
      "Geben Sie einen Wert ein oder verwenden Sie die Beispielschaltfläche. Wählen Sie das Konvertierungsformat und gegebenenfalls den passenden Kontext.",
      "Prüfen Sie die Ausgabe und die Detailtabelle; exportieren Sie das erzeugte Ergebnis mit Kopieren oder Herunterladen."
    ],
    "exampleInput": "A😀",
    "exampleResult": "Im U+-Modus ergibt die Kodierung U+0041 U+1F600; strenge Dekodierung stellt A😀 wieder her.",
    "limitations": [
      "Bis zu 16 KiB. Die Dekodierung akzeptiert nur U+XXXX-Token oder vollständige JS-Escapesequenzen, keinen beliebigen JavaScript-Code. Einzelne UTF-16-Surrogate, fehlerhafte Escapesequenzen und Werte außerhalb des Bereichs führen zu Fehlern.",
      "Läuft ausschließlich im Browser. Daten werden niemals an eine API gesendet oder in Einstellungen, Verlauf oder URLs gespeichert."
    ]
  },
  "ndjson": {
    "introduction": "Untersuchen Sie JSONL-Zeilen, Typen, Schlüssel und Fehler unabhängig voneinander.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "{\"id\":1}\n{\"id\":2}\n{bad}",
    "exampleResult": "NDJSON-Inspektor: Untersuchen Sie JSONL-Zeilen, Typen, Schlüssel und Fehler unabhängig voneinander.",
    "limitations": [
      "Bis zu 64 KiB / 2.000 Zeilen. Ungültige Zeilen bleiben in den Fehlerzählungen erhalten.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "json-pointer": {
    "introduction": "Erhalten Sie JSON-Arrays und leere Container mithilfe typisierter RFC-6901-Knoten.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "{\"a/b\":[1,{}],\"~\":null}",
    "exampleResult": "JSON Pointer verflachen / wiederherstellen: Erhalten Sie JSON-Arrays und leere Container mithilfe typisierter RFC-6901-Knoten.",
    "limitations": [
      "Typisierte Knoten erhalten die Struktur: 64 KiB Eingabe zum Verflachen, 128 KiB Eingabe zum Wiederherstellen, 2.000 Knoten, Tiefe 64.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "csv-insert": {
    "introduction": "Erzeugen Sie maskierte SQL-INSERT-Anweisungen lokal, ohne sie auszuführen.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "id,value\n1,\"O'Reilly\"\n2,<NULL>",
    "exampleResult": "CSV zu SQL INSERT: Erzeugen Sie maskierte SQL-INSERT-Anweisungen lokal, ohne sie auszuführen.",
    "limitations": [
      "Nur strikte Bezeichner, CSV-Kopfzeile erforderlich, 64 KiB Eingabe. Zellen bleiben Zeichenketten, sofern sie nicht dem NULL-Token entsprechen.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "sqlite-plan": {
    "introduction": "Zeigen Sie Knoten vom Typ SCAN / SEARCH / TEMP B-TREE aus der Ausgabe von EXPLAIN QUERY PLAN an.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "2|0|0|SCAN orders\n4|2|0|SEARCH orders USING INDEX i_orders",
    "exampleResult": "SQLite-Abfrageplan-Inspektor: Zeigen Sie Knoten vom Typ SCAN / SEARCH / TEMP B-TREE aus der Ausgabe von EXPLAIN QUERY PLAN an.",
    "limitations": [
      "Akzeptiert vierspaltige Pipe- / TSV-Zeilen oder ein JSON-Array. Es wird keine SQL-Abfrage ausgeführt.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "jsonl-logs": {
    "introduction": "Aggregieren Sie Level und Dienste, filtern Sie nach Request-ID und zeigen Sie eine Zeitleiste an.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "{\"timestamp\":\"2024-02-01T00:00:00Z\",\"level\":\"info\",\"service\":\"web\",\"requestId\":\"abc\"}",
    "exampleResult": "Strukturierte JSONL-Log-Analyse: Aggregieren Sie Level und Dienste, filtern Sie nach Request-ID und zeigen Sie eine Zeitleiste an.",
    "limitations": [
      "Verwendet level/service, string- oder numerische requestId/traceId sowie ganzzahlige Unix-ms oder RFC 3339 mit expliziter Zeitzone (Millisekundengenauigkeit). Ungültige Zeilen/Zeitstempel werden gezählt.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "stack-trace": {
    "introduction": "Gruppieren Sie Stack-Signaturen aus JavaScript, Python, Java und .NET.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "TypeError: sample\n at handle (/app/a.js:10:2)\n at run (/app/b.js:20:4)",
    "exampleResult": "Stacktrace-Gruppierung: Gruppieren Sie Stack-Signaturen aus JavaScript, Python, Java und .NET.",
    "limitations": [
      "Heuristik: Der Fingerprint ist kein kryptografischer Bezeichner; Pfade und Ausnahmemeldungen werden aus Exporten weggelassen.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "robots": {
    "introduction": "Gleichen Sie Allow- / Disallow-Regeln mit einem simulierten Pfad und User-Agent ab.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "User-agent: *\nDisallow: /private/\nAllow: /private/public/",
    "exampleResult": "robots.txt-Regeltester: Gleichen Sie Allow- / Disallow-Regeln mit einem simulierten Pfad und User-Agent ab.",
    "limitations": [
      "Offline-Annäherung an RFC 9309; kein Netzwerkabruf, keine Crawler-Ausführung und keine Kanonisierung kodierter Pfade.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "sitemap": {
    "introduction": "Zählen Sie Sitemap-URLs, Duplikate, Domains und fehlerhafte Einträge.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\"><url><loc>https://example.com/</loc></url></urlset>",
    "exampleResult": "sitemap.xml-Inspektor: Zählen Sie Sitemap-URLs, Duplikate, Domains und fehlerhafte Einträge.",
    "limitations": [
      "Unterstützt Sitemap-Index- und URL-Set-Namensräume; kein Crawling, keine DTDs, keine externen Ressourcen und keine Cross-Site-Anfragen.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "iso-duration": {
    "introduction": "Trennen Sie Kalendermonate von festen Sekunden und addieren Sie diese auf einen UTC-Zeitpunkt.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "P1M",
    "exampleResult": "ISO-8601-Dauer-Inspektor: Trennen Sie Kalendermonate von festen Sekunden und addieren Sie diese auf einen UTC-Zeitpunkt.",
    "limitations": [
      "Kalenderjahre/-monate entsprechen keinen festen Sekunden. UTC-Arithmetik, bis zu 3 Nachkommastellen bei Sekunden; keine lokale Sommerzeit (DST), Schaltsekunden oder Intervalle.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "pg-dsn": {
    "introduction": "Parsen Sie PostgreSQL-URLs und Schlüsselwort-DSNs mit maskierten Passwörtern.",
    "steps": [
      "Fügen Sie das synthetische Beispiel ein oder wählen Sie eine Datei aus; passen Sie bei Bedarf werkzeugspezifische Optionen an.",
      "Prüfen Sie Anzahlen, Zeilenvorschauen sowie Warnungen und kopieren Sie den generierten Bericht explizit oder laden Sie ihn herunter. Es erfolgen keine API-Anfragen."
    ],
    "exampleInput": "postgresql://user:example@localhost:5432/app?sslmode=require",
    "exampleResult": "PostgreSQL-Verbindungszeichenfolgen-Inspektor: Parsen Sie PostgreSQL-URLs und Schlüsselwort-DSNs mit maskierten Passwörtern.",
    "limitations": [
      "Stellt niemals eine Verbindung her. Benannte geheime Felder und Optionen werden in Berichten maskiert; andere Werte bleiben sichtbar. Keine Speicherung von Zugangsdaten.",
      "Eingabe: 64 KiB (JSON-Pointer-Wiederherstellung: 128 KiB), 2.000 Zeilen/Datensätze/Knoten (sofern zutreffend), 100 Vorschauzeilen, 128 KiB Export. Keine Speicherung oder Übertragung der Eingaben."
    ]
  },
  "csv": {
    "introduction": "Prüfen Sie eine Tabelle vor dem Import: Erkennen Sie fehlende Werte, gemischte Typen und wiederholte Überschriften, ohne Zellen umzuschreiben. Spaltenprofile und Zeilenvorschau helfen, Probleme der Datenqualität zu finden.",
    "steps": [
      "Fügen Sie CSV- oder TSV-Text ein oder öffnen Sie eine UTF-8-Datei. Wählen Sie das Trennzeichen und ob die erste Zeile Überschriften enthält.",
      "Prüfen Sie Zeilen- und Spaltenanzahl, leere Zellen und abgeleitete Typen. Drücken Sie Ausführen, wenn automatisches Anwenden deaktiviert ist."
    ],
    "exampleResult": "Mit Kommatrennung und aktivierten Überschriften enthält dieses Beispiel 3 Datenzeilen und 2 Spalten. Die Spalte score hat 1 leere Zelle; ihre übrigen Werte werden als Ganzzahlen erkannt.",
    "limitations": [
      "Bis zu 16 MiB, 100.000 Datensätze und 256 Spalten. Typen werden abgeleitet; Zellwerte bleiben Text. Zeilenvorschauen und die Erfassung unterschiedlicher Werte unterliegen Anzeige- oder Erfassungsgrenzen."
    ],
    "exampleInput": "name,score\nAda,98\nLinus,\nGrace,99"
  },
  "logs": {
    "introduction": "Grenzen Sie ein großes Protokoll auf relevante Zeilen ein, prüfen Sie Anzahlen pro Stufe und finden Sie wiederholte Meldungen. Das hilft, bei einer Störungsanalyse häufige Hinweise zu erkennen.",
    "steps": [
      "Fügen Sie Protokolle ein oder öffnen Sie eine UTF-8-Datei. Geben Sie bei Bedarf einen regulären Ausdruck wie ERROR|WARN ein.",
      "Prüfen Sie Trefferzahlen, Stufen, wiederholte Zeilen und die Vorschau. Aktivieren Sie bei Bedarf die Suche ohne Beachtung der Groß-/Kleinschreibung."
    ],
    "exampleResult": "Der Filter ERROR|WARN findet 3 Zeilen. ERROR database timeout erscheint zweimal mit identischem Text, hinzu kommt 1 WARN-Zeile.",
    "limitations": [
      "Protokolle und Filter unterstützen zusammen bis zu 16 MiB mit höchstens 100.000 Protokollzeilen. Filter verwenden Rust-Regex-Syntax ohne Lookarounds oder Rückreferenzen. Stufen werden heuristisch erkannt, die angezeigte Vorschau ist begrenzt."
    ],
    "exampleInput": "INFO server ready\nERROR database timeout\nWARN retrying\nERROR database timeout"
  },
  "sets": {
    "introduction": "Vergleichen Sie zeilenbasierte Listen als Mengen, um gemeinsame Einträge, Einträge nur einer Liste oder die vereinigten Inhalte zu ermitteln. Ergebnisse ohne Duplikate behalten die Eingabereihenfolge bei.",
    "steps": [
      "Geben Sie in den Listen A und B einen Eintrag pro Zeile ein. Die Markierungen A: und B: in diesem Beispiel trennen nur die Eingaben; fügen Sie die Markierungen nicht mit ein.",
      "Wählen Sie Schnittmenge, Vereinigung oder eine Differenzoperation. Prüfen Sie die Optionen für leere Zeilen, umgebenden Leerraum und Groß-/Kleinschreibung."
    ],
    "exampleResult": "Die Schnittmenge ist Rust. Die Vereinigung lautet Vue, Rust, Go in dieser Reihenfolge; Vue erscheint einmal, obwohl es in A wiederholt vorkommt.",
    "limitations": [
      "Beide Listen zusammen unterstützen bis zu 16 MiB und 100.000 Zeilen. Jede vollständige Zeile ist ein Eintrag. Der Modus ohne Groß-/Kleinschreibung verwendet Unicode-Kleinschreibung statt vollständigem Case Folding. Die Vorschau zeigt die ersten 1.000 Einträge; Kopieren und Herunterladen umfassen alle Ergebnisse."
    ],
    "exampleInput": "A:\nVue\nRust\nVue\n\nB:\nRust\nGo"
  },
  "cidr": {
    "introduction": "Berechnen Sie IPv4- und IPv6-Netzwerkbereiche, Masken und genaue Adressanzahlen aus der CIDR-Schreibweise. Sie sehen auch, ob bei der angegebenen Adresse Hostbits gesetzt sind.",
    "steps": [
      "Geben Sie eine IP-Adresse und Präfixlänge ein, beispielsweise 192.0.2.130/26.",
      "Prüfen Sie Netzwerkadresse, letzte Adresse, Maske und Adressanzahl. Zutreffende IPv4-Hostbereiche werden ebenfalls angezeigt."
    ],
    "exampleResult": "Das Netzwerk ist 192.0.2.128/26, die letzte Adresse ist 192.0.2.191 und die Maske lautet 255.255.255.192. Es enthält 64 Adressen; der übliche IPv4-Hostbereich reicht von .129 bis .190.",
    "limitations": [
      "Es werden ausschließlich Bereiche berechnet: keine DNS-Abfragen, Netzwerkanfragen oder Scans. IPv4-Broadcast- und nutzbare Hostanzahlen werden nicht auf IPv6 angewendet."
    ],
    "exampleInput": "192.0.2.130/26"
  },
  "unicode": {
    "introduction": "Untersuchen Sie Zeichenfolgen, die gleich aussehen, aber nicht übereinstimmen, oder finden Sie unsichtbare Zeichen in eingefügtem Code. Die Ergebnisse nennen Codepunkte und Positionen und stellen verborgene Zeichen mit Beschriftungen dar.",
    "steps": [
      "Fügen Sie den Originaltext ein. Beziehen Sie bei Bedarf gewöhnlichen Leerraum und Zeilenumbrüche in die Prüfung ein.",
      "Prüfen Sie Codepunkte, Zeilen, Spalten, Kategorien und die Darstellung. Entscheiden Sie vor dem Entfernen, ob das jeweilige Zeichen beabsichtigt ist."
    ],
    "exampleResult": "Zwischen user und Name befindet sich 1 U+200B ZERO WIDTH SPACE. Die Zeichenfolge ähnelt userName, enthält im Original aber ein zusätzliches Zeichen.",
    "limitations": [
      "Bis zu 512 KiB und 1.000 angezeigte Funde. Das Werkzeug diagnostiziert Text ohne automatische Korrektur. Verbindungszeichen und Richtungsmarkierungen können in Sprachen oder Emojis beabsichtigt sein."
    ],
    "exampleInput": "user​Name"
  },
  "json-diff": {
    "introduction": "Vergleichen Sie JSON-Struktur und -Werte unabhängig von Leerraum und der Reihenfolge von Objektschlüsseln. Hinzugefügte, entfernte und geänderte Werte werden durch JSON-Pointer-Pfade gekennzeichnet.",
    "steps": [
      "Geben Sie vorheriges und neues JSON in die beiden Eingabefelder ein. Die Markierungen A: und B: im Beispiel trennen die Eingaben und gehören nicht zum JSON.",
      "Prüfen Sie Typ und Pfad jeder Änderung. Identische Strukturen und Werte werden auch bei unterschiedlicher Formatierung als gleich gemeldet."
    ],
    "exampleResult": "/count ändert sich von 1 zu 2, und /tag wird mit dem Wert new hinzugefügt. Das Verschieben des Schlüssels active erzeugt keinen Unterschied, da sein Wert unverändert bleibt.",
    "limitations": [
      "Jede Eingabe ist auf 512 KiB und eine Tiefe von 64 begrenzt. Die Reihenfolge in Arrays zählt. Doppelte Schlüssel und Zahlen mit Präzisionsverlust werden abgelehnt; beim Erreichen der Änderungsgrenze wird ein gekennzeichnetes Teilergebnis ausgegeben."
    ],
    "exampleInput": "A:\n{\"count\":1,\"active\":true}\n\nB:\n{\"active\":true,\"count\":2,\"tag\":\"new\"}"
  },
  "json-format": {
    "introduction": "Validieren Sie JSON-Syntax und erzeugen Sie eine lesbar eingerückte oder kompakte Ausgabe. Das Werkzeug ändert die Formatierung und erhält Schlüssel und Werte.",
    "steps": [
      "Fügen Sie JSON ein oder öffnen Sie eine UTF-8-Datei.",
      "Wählen Sie 2, 4 oder 8 Leerzeichen zur Einrückung oder wählen Sie Minimieren. Prüfen Sie die formatierte Ausgabe und kopieren Sie sie oder laden Sie sie herunter."
    ],
    "exampleResult": "Bei einer Einrückung von 2 Leerzeichen werden name, scores und active mit Zeilenumbrüchen und Einrückungen angezeigt. Minimieren entfernt unnötigen Leerraum und erhält Array-Reihenfolge und Werte.",
    "limitations": [
      "Bis zu 512 KiB und eine Tiefe von 64. Doppelte Schlüssel und Zahlen mit Präzisionsverlust werden abgelehnt. JSONC-Kommentare und abschließende Kommas werden nicht unterstützt."
    ],
    "exampleInput": "{\"name\":\"Ada\",\"scores\":[98,99],\"active\":true}"
  },
  "contrast": {
    "introduction": "Berechnen Sie das Kontrastverhältnis zwischen Vorder- und Hintergrund und vergleichen Sie es mit den Grenzwerten von WCAG 2.x. Die Vorschau hilft bei der Beurteilung der gewählten Farbkombination.",
    "steps": [
      "Geben Sie Text- und Hintergrundfarben als drei- oder sechsstellige Hexwerte wie #000000 ein. Das Beispiel verwendet schwarzen Text auf Weiß.",
      "Prüfen Sie das Verhältnis und die Ergebnisse für normalen Text, großen Text und Bedienelemente. Ändern oder vertauschen Sie Farben, um neu zu berechnen."
    ],
    "exampleResult": "Schwarz und Weiß haben ein Kontrastverhältnis von 21:1. Es erfüllt die AA- und AAA-Grenzwerte für normalen und großen Text sowie den Grenzwert für Bedienelemente.",
    "limitations": [
      "Nur undurchsichtige sRGB-Hexfarben. Transparenz, Hintergrundbilder und Verläufe werden nicht modelliert. Diese Prüfung allein kann keine vollständige Konformität mit Anforderungen an Barrierefreiheit feststellen."
    ],
    "exampleInput": "#000000\n#FFFFFF"
  },
  "har": {
    "introduction": "Lesen Sie einen aus den Browser-DevTools exportierten HAR, um HTTP-Status, Gruppen nach Host und Medientyp sowie langsame Anfragen zu untersuchen. Das Werkzeug analysiert den aufgezeichneten Datenverkehr lokal.",
    "steps": [
      "Fügen Sie HAR-JSON ein oder öffnen Sie eine UTF-8-HAR-Datei. Dieses Beispiel enthält synthetische Daten mit einer Anfrage.",
      "Prüfen Sie Anfrageanzahlen, HTTP-Fehler, bekannte Antwortbytes und Dauern. Wechseln Sie zwischen der Gruppierung nach Host und Medientyp."
    ],
    "exampleResult": "Die einzelne Anfrage wird als HTTP-503-Fehler gezählt. Ihre aufgezeichnete Dauer beträgt 250 ms, ihre bekannte Antwortgröße 120 Bytes: headersSize plus bodySize.",
    "limitations": [
      "Bis zu 16 MiB und 100.000 Einträge. Aufgezeichnete URLs werden niemals aufgerufen. Unbekannte Größen und Zeiten bleiben unbekannt. Die Summe der Dauern gleichzeitiger Anfragen ist nicht die Seitenladezeit."
    ],
    "exampleInput": "{\"log\":{\"version\":\"1.2\",\"entries\":[{\"request\":{\"method\":\"GET\",\"url\":\"https://example.test/api\"},\"response\":{\"status\":503,\"headersSize\":100,\"bodySize\":20,\"content\":{\"mimeType\":\"application/json\"}},\"time\":250}]}}"
  },
  "env": {
    "introduction": "Vergleichen Sie zwei .env-Konfigurationen nach Schlüsseln, um geänderte Werte, fehlende Schlüssel, doppelte Definitionen und fehlerhafte Zeilen zu finden. Werte sind in der Tabelle standardmäßig verborgen.",
    "steps": [
      "Geben Sie .env A und .env B ein. Die Markierungen A: und B: im Beispiel trennen die Eingaben und müssen weggelassen werden.",
      "Prüfen Sie abweichende Schlüssel und Diagnosen. Blenden Sie bei Bedarf Werte ein oder schließen Sie unveränderte Schlüssel ein."
    ],
    "exampleResult": "LOG_LEVEL ändert sich von debug zu info. OLD_FLAG ist nur in A, CACHE nur in B vorhanden. APP_NAME ist unverändert und wird in der standardmäßigen Änderungsansicht nicht angezeigt.",
    "limitations": [
      "Jede Eingabe unterstützt bis zu 256 KiB, 10.000 Zeilen und 2.000 Definitionen. Variablen- und Befehlsexpansionen werden nicht ausgeführt; die letzte gültige Definition gilt. Andere dotenv-Implementierungen können abweichen. Kopieren und Herunterladen umfassen verborgene Werte."
    ],
    "exampleInput": "A:\nAPP_NAME=demo\nLOG_LEVEL=debug\nOLD_FLAG=true\n\nB:\nAPP_NAME=demo\nLOG_LEVEL=info\nCACHE=true"
  },
  "url": {
    "introduction": "Untersuchen Sie Schema, Host, Pfad und Fragment einer URL und bearbeiten Sie anschließend die Abfrageparameter einzeln. Der Editor erhält doppelte Schlüssel und die Reihenfolge der Einträge und zeigt die resultierende URL an.",
    "steps": [
      "Geben Sie eine absolute URL mit Schema und Host ein. Das Werkzeug öffnet die Zielwebsite nicht.",
      "Prüfen Sie die Bestandteile und bearbeiten, ergänzen oder entfernen Sie Parameterschlüssel und -werte. Kopieren Sie die fertige URL."
    ],
    "exampleResult": "Der Host ist example.test, der Pfad /search und das Fragment results. tag hat zwei Einträge, vue und rust; q wird zu hello world, da + als Leerzeichen dekodiert wird.",
    "limitations": [
      "Bis zu 16 KiB und 200 Abfrageparameter. Der Standard-URL-Parser kann die Adresse normalisieren. Die Parameterbearbeitung kodiert Leerzeichen als + und wörtliche Pluszeichen als %2B und lässt leere &-Segmente aus. Es werden keine Anfragen an die URL gesendet."
    ],
    "exampleInput": "https://example.test/search?tag=vue&tag=rust&q=hello+world#results"
  },
  "shortcuts": {
    "introduction": "Suchen Sie dokumentierte Standardtastenkürzel von Apps anhand einer Tastenkombination oder Folge in einem lokalen Verzeichnis. Filtern Sie nach Betriebssystem, App und Aktion und prüfen Sie Kontext und Quellen jeder Belegung.",
    "steps": [
      "Geben Sie ein Tastenkürzel manuell ein oder fokussieren Sie das Erfassungsfeld und drücken Sie die Tasten. Trennen Sie aufeinanderfolgende Tastenkombinationen durch then; bis zu 4 Kombinationen werden unterstützt.",
      "Wählen Sie Betriebssystem und App, dann exakte Übereinstimmung oder enthaltene Folge. Prüfen Sie bei jedem Ergebnis Aktion, Fokusbedingungen, Geltungsbereich der Dokumentation und Quelle."
    ],
    "exampleResult": "Mit Windows, Visual Studio Code und exaktem Abgleich findet dieses Beispiel die Belegung aus zwei Tastenkombinationen zum Hinzufügen von Zeilenkommentaren im Editor. Drücken Sie Ctrl+K und danach Ctrl+C; K und C werden nicht gleichzeitig gedrückt.",
    "limitations": [
      "Dieses Werkzeug erkennt keine laufenden Apps oder Prozesse, die eine Taste verwenden. Fehlende Verzeichnistreffer belegen nicht, dass ein Tastenkürzel unbenutzt oder konfliktfrei ist. Eigene Einstellungen, Versionen, Fokus und Tastaturlayouts können das Verhalten verändern.",
      "Tasten werden nur erfasst, solange das dafür vorgesehene Feld den Fokus hat. Tab verschiebt den Fokus und Escape beendet die Erfassung. Geben Sie vom Betriebssystem oder Browser reservierte Tasten manuell ein. Ctrl und Command sind unterschiedliche Modifikatoren."
    ],
    "exampleInput": "Ctrl+K then Ctrl+C"
  },
  "explain": {
    "introduction": "Lesen Sie die Ausgabe von PostgreSQL EXPLAIN FORMAT JSON, um Planknoten, geschätzte und tatsächliche Zeilen sowie aufgezeichnete Zeiten zu untersuchen. Es wird kein SQL ausgeführt und keine Datenbankverbindung hergestellt.",
    "steps": [
      "Fügen Sie vorhandenes EXPLAIN-JSON ein. Tatsächliche Zeilen und Zeiten sind verfügbar, wenn die ursprüngliche Ausgabe ANALYZE-Daten enthält.",
      "Prüfen Sie die Knotenliste und filtern Sie bei Bedarf nach Knotentyp oder Relationsname. Vergleichen Sie die Schätzungen mit den tatsächlichen Zeilen."
    ],
    "exampleResult": "Es gibt einen Seq-Scan-Knoten für users. Er schätzt 1.000 Zeilen und zeichnet 10 tatsächliche Zeilen pro Durchlauf auf; das Verhältnis tatsächlich/geschätzt beträgt 0,01. Die aufgezeichnete Ausführungszeit beträgt 0,3 ms.",
    "limitations": [
      "Bis zu 512 KiB, Tiefe 64, 20 Anweisungen und 1.000 Knoten. Actual Rows und Knotenzeiten sind Durchschnittswerte pro Durchlauf. Zeiten übergeordneter Knoten enthalten die Kindknoten, daher werden Knotenzeiten niemals addiert."
    ],
    "exampleInput": "[{\"Plan\":{\"Node Type\":\"Seq Scan\",\"Relation Name\":\"users\",\"Plan Rows\":1000,\"Actual Rows\":10,\"Actual Loops\":1,\"Actual Total Time\":0.2},\"Execution Time\":0.3}]"
  },
  "html-accessibility": {
    "introduction": "Prüfen Sie ein HTML-Fragment oder -Dokument auf eine kleine Auswahl häufiger Barrierefreiheitsprobleme. Das Markup wird in einem isolierten Template geparst; Skripte werden nicht ausgeführt und die Eingabe wird nicht in die Seite eingefügt.",
    "steps": [
      "Fügen Sie ein HTML-Fragment oder -Dokument ein oder laden Sie das Beispiel. Große Eingaben warten kurz vor der automatischen Analyse; Sie können den Scan anwenden oder abbrechen.",
      "Prüfen Sie die Regelanzahl, jede Element- oder ID-Position sowie das empfohlene Markup-Beispiel. Aktualisieren Sie den Quelltext und scannen Sie erneut.",
      "Nutzen Sie die Befunde als Prüfliste. Überprüfen Sie die fertige Seite mit assistiven Technologien und einem vollständigen Barrierefreiheitsprozess."
    ],
    "exampleInput": "<main>\n  <h1>Profile</h1>\n  <h3>Contact</h3>\n  <img src=\"/portrait.png\">\n  <label for=\"email\">Email</label><input id=\"email\">\n  <button></button>\n</main>",
    "exampleResult": "Der Scan meldet die übersprungene h2-Ebene, das Bild ohne alt-Attribut und den unbenannten Button. Das explizit zugeordnete Label „Email“ wird akzeptiert.",
    "limitations": [
      "Dies ist eine statische Heuristik und kein WCAG-Konformitätsnachweis. Sie prüft eine begrenzte Auswahl an HTML-Mustern und berechnet weder Accessible Names des Browsers noch berechnete Sichtbarkeit, externes CSS, Pseudoelemente oder generierte Inhalte.",
      "Die Eingabe ist auf 64 KiB begrenzt; maximal 10.000 Elemente werden gescannt und 500 Befundzeilen zurückgegeben. Gekappte Ergebnisse werden als unvollständig markiert. Die Eingabe bleibt im Arbeitsspeicher und wird nicht gesendet, gespeichert, ausgeführt oder in eine URL geschrieben."
    ]
  },
  "pkce": {
    "introduction": "S256-Verifier/Challenge-Paare und optionalen State generieren oder einen bestehenden Verifier lokal prüfen.",
    "steps": [
      "Generieren wählen, eine Verifier-Länge und optional eine State-Länge festlegen und dann ein neues Paar erzeugen. Jedes Feld bei Bedarf einzeln kopieren.",
      "Um einen bestehenden Verifier zu prüfen, diesen Vorgang auswählen und den Verifier einfügen oder das öffentliche RFC-Testbeispiel laden. Die S256-Challenge wird sofort aktualisiert."
    ],
    "exampleInput": "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk",
    "exampleResult": "code_challenge: E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM; code_challenge_method: S256",
    "limitations": [
      "Nur S256. Verifier: 43–128 nicht reservierte ASCII-Zeichen; generierte Zeichenketten nutzen das base64url-Alphabet. State: ausgelassen oder 16–128 Zeichen (Richtlinie dieses Werkzeugs). Ein Paar pro Aktion; Hashing von maximal 128 Bytes, fünf Sekunden Timeout.",
      "Die Generierung nutzt Web Crypto in einem sicheren Kontext. Abbrechen verwirft das Ergebnis; der zugrunde liegende native Digest kann nicht unterbrochen werden. Änderungen, Löschen, Navigation und Neuladen verwerfen Werte. Keine OAuth-Anfragen oder automatischen Exporte; keine Eingaben in URLs, Speicher oder Anfragen.",
      "Den Verifier geheim halten und für jede Anfrage ein neues Paar generieren. Ihr OAuth-Client muss den zurückgegebenen State binden und vergleichen. Dieses Werkzeug führt keine Autorisierung durch.",
      "Das RFC-Beispiel besteht aus öffentlichen Testdaten. Niemals als Geheimnis verwenden."
    ]
  }
} satisfies Record<ToolId, ToolGuide>;
