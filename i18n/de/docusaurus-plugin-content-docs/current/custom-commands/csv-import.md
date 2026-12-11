---
sidebar_position: 7.5
title: "Daten aus CSV-Dateien in Flows importieren"
description: "Lass einen Flow eine CSV-Datei lesen, die ein Mitglied an einen Befehl anhängt, sie in Zeilen aufteilen oder in Strukturwerte umwandeln und die Daten danach nutzen, zum Beispiel um Rollen zu vergeben oder den Speicher zu füllen."
sidebar_label: "CSV-Import"
---

# Daten aus CSV-Dateien importieren

Drei Aktionen in der Kategorie [Daten-Tools](./reference/actions/data-manipulation/other.md) lassen einen Flow Tabellen lesen. Ein Mitglied, meistens ein Admin, hängt eine CSV-Datei an einen Slash-Befehl an, und der Flow macht daraus Daten, mit denen er arbeiten kann.

## Was du bauen kannst {#use-cases}

- **Belohnungen in großer Zahl.** Gib allen Mitgliedern, die in einer Tabelle stehen, eine Rolle oder eine Belohnung.
- **Eine Liste importieren.** Fülle deinen [Datenspeicher](./storage.md) aus einer Tabelle, zum Beispiel mit Shop-Artikeln, Quizfragen oder einer Liste verbotener Wörter.
- **Eine Liste prüfen.** Lies eine Datei mit IDs oder Namen und melde, welche Zeilen nicht gültig sind.

Weil du einen Befehl auf bestimmte Rollen beschränken kannst, entscheidest du, wer Dateien importieren darf.

## Die drei Aktionen {#actions}

| Aktion                                                                                                         | Was sie tut                                                             |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [Text eines Anhangs lesen](./reference/actions/data-manipulation/other.md#read-attachment-text)                | Liest eine an einen Befehl angehängte Datei als Text.                   |
| [CSV in Zeilen aufteilen](./reference/actions/data-manipulation/other.md#csv-parse)                            | Macht aus CSV-Text eine Liste von Zeilen, jede eine Liste von Zellen.   |
| [CSV als Liste von Strukturwerten lesen](./reference/actions/data-manipulation/other.md#csv-parse-record-list) | Macht aus CSV-Text mit Kopfzeile Strukturwerte einer deiner Strukturen. |

### Text eines Anhangs lesen {#read-attachment}

Nutze sie mit einer Slash-Befehl-Option vom Typ Anhang. Gelesen werden nur Dateien, die Mitglieder in Discord hochgeladen haben, ein Link auf eine andere Website funktioniert also nicht. Die Datei muss UTF-8-Text mit höchstens 512 KiB sein. Bilder, Audio, Video, Zip-Dateien und andere Binärdateien werden abgelehnt. Discord-Links laufen nach einiger Zeit ab, lies die Datei deshalb im selben Durchlauf, in dem das Mitglied sie sendet. Die Aktion wartet höchstens 10 Sekunden auf den Download. Kann die Datei nicht gelesen werden, schlägt die Aktion fehl. Das kannst du mit **Versuchen** abfangen und freundlich antworten.

### CSV in Zeilen aufteilen {#split}

Das Ergebnis ist eine Liste von Zeilen, und jede Zeile ist eine Liste von Texten. Die Aktion kommt zurecht mit:

- Zellen in Anführungszeichen, auch mit Trennzeichen und Zeilenumbrüchen darin
- Windows-Zeilenenden
- einer Byte-Order-Mark am Dateianfang, die manche Tabellenprogramme hinzufügen

Als Trennzeichen sind Komma, Semikolon, senkrechter Strich oder Tabulator möglich. Mit "auto" wählt die Aktion das häufigste in der ersten Zeile. Jede Zelle bleibt ein Text, auch wenn sie wie eine Zahl aussieht, und Zeilen dürfen unterschiedlich lang sein. Nutze diese Aktion, wenn du volle Kontrolle brauchst, zum Beispiel bei Dateien ohne Kopfzeile.

### CSV als Liste von Strukturwerten lesen {#shape-values}

Nutze diese Aktion, wenn die erste Zeile der Datei eine Kopfzeile ist und du eine [Struktur](./storage.md#declare) hast, die eine Zeile beschreibt. Jede Zeile wird zu einem Strukturwert, über den du eine Schleife laufen lassen kannst.

- Die Namen der Kopfzeile werden den Feldern der Struktur zugeordnet, ohne auf Groß- und Kleinschreibung, Leerzeichen, Unterstriche und Bindestriche zu achten. Eine Spalte "Item Name" füllt das Feld `item-name`.
- Spalten, die die Struktur nicht hat, werden ignoriert. Die Aktion schlägt fehl, wenn die Kopfzeile für kein Feld der Struktur eine Spalte hat.
- Zellen werden in den Typ des Felds umgewandelt: Zahlen mit Punkt (1.5), Ja/Nein-Werte (true, false, yes, no, 1 und 0) und Datumswerte.
- Passt eine Zeile nicht, entscheidest du: Der Import stoppt mit einer Meldung, die Zeile und Feld nennt, oder die Zeile wird übersprungen und gemeldet. Die Ausgänge nennen dann, wie viele Zeilen übersprungen wurden, und enthalten eine Meldung für bis zu 50 davon.

## Beispiel: allen Mitgliedern aus einer Datei eine Rolle geben {#example}

Ein Admin hängt eine Tabelle mit der Spalte "Member ID" an und führt den Befehl aus. Der Flow gibt jedem aufgeführten Mitglied eine Rolle.

1. [Lege](./storage.md#declare) im Speicher deines Moduls eine Struktur "Import-Zeile" mit dem Feld `member-id` (Text) an.
2. Füge den Trigger [**Slash-Befehl**](./reference/triggers/bot-interactions/bot-interactions-slash-commands.md#slash-command) mit einer Option vom Typ Anhang hinzu. Beschränke den Befehl auf deine Admin-Rolle.
3. Setze **Versuchen** um die nächsten Schritte, damit eine defekte Datei den Durchlauf nicht stillschweigend beendet.
4. Füge darin **Text eines Anhangs lesen** hinzu und übergib den Anhang der Befehl-Option.
5. Füge **CSV als Liste von Strukturwerten lesen** hinzu, übergib den Text aus Schritt 4, wähle die Struktur "Import-Zeile" und stelle **Wenn eine Zeile nicht passt** auf Zeile überspringen.
6. Füge **Für jeden Eintrag** über die Liste der Strukturwerte hinzu.
7. Lies in der Schleife das Feld `member-id` mit **Feld eines Strukturwerts lesen** und gib diesem Mitglied die Rolle mit **Rolle zu Mitglied hinzufügen**.
8. Antworte nach der Schleife, wie viele Zeilen gelesen und wie viele übersprungen wurden. Antworte im Fehlerzweig von **Versuchen**, dass die Datei nicht gelesen werden konnte.

Willst du stattdessen deinen Speicher füllen, ersetze Schritt 7 durch **Wert speichern** für jede Zeile.

Mitglieder-IDs in einer Datei sind Text. Lass nur vertrauenswürdige Personen einen Importbefehl ausführen und bedenke, dass sich ein Fehler in der Datei auf jedes aufgeführte Mitglied auswirkt.

## Grenzen {#limits}

| Grenze                         | Wert        |
| ------------------------------ | ----------- |
| Größe des Texts                | 512 KiB     |
| Zeilen, Kopfzeile eingerechnet | 5.000       |
| Zellen insgesamt               | 10.000      |
| Spalten pro Zeile              | 100         |
| Zeichen pro Zelle              | 4.000       |
| Wartezeit für den Download     | 10 Sekunden |

Überschreitet eine Datei eine Grenze, schlägt die Aktion mit einem Limit-Fehler fehl. Die allgemeinen Grenzen von Flows stehen unter [Tarife, Limits und Sicherheit](./limits-and-safety.md).

## Wo du die Aktionen findest {#reference}

Alle Eingaben und Ausgänge stehen in der [Referenz der weiteren Daten-Tools](./reference/actions/data-manipulation/other.md).
