---
title: "Automatisches Thread-Erstellen: Einstellungen"
sidebar_label: "Automatisches Thread-Erstellen"
description: "Die Felder Kanäle, Threadname und Archivierungsdauer für automatisch erstellte Threads unter Nachrichten, dazu Berechtigungen und Prüfpunkte bei Fehlern."
---

# Automatisches Thread-Erstellen

Lasse automatisch Threads unter jeder Nachricht erstellen, die in einen ausgewählten Kanal gesendet wird.

<ModuleOverview moduleName="auto-thread" />

## Wofür ist das gut? {#use-case}

In `#showcase` oder `#clips` gehen Beiträge zwischen Kommentaren unter. Mit Auto-Thread bekommt jeder Beitrag seinen eigenen Kommentar-Thread.

## Funktionen {#features}

- Erstelle automatisch einen Thread unter Nachrichten, die in einen konfigurierten Kanal gesendet wurden.
- Personalisiere den Namen des Threads und die Standardarchivierungsdauer.

## Einrichtung {#setup}

1. Stelle sicher, dass dein Bot in jedem Kanal, in dem du die Funktion nutzen willst, die Berechtigungen "Kanal ansehen" ("View Channel") und "Öffentliche Threads erstellen" ("Create Public Threads") hat.
2. [Konfiguriere](#configuration), in welchen Kanälen Threads automatisch erstellt werden sollen.
3. Lade deine Konfiguration neu, um die Änderungen zu übernehmen.

## Nutzung {#usage}

Nach dem [Einrichten](#setup) des Moduls wird der Bot automatisch unter jeder Nachricht, welche in einen konfigurierten Kanal gesendet wurde,
einen Thread erstellen - es sind keine weiteren Aktionen erforderlich. Das gilt auch für Nachrichten anderer Bots.
Systemnachrichten (zum Beispiel angepinnt oder beigetreten) und Antworten auf Slash-Befehle bekommen keinen Thread.

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du konfigurieren, in welchen Kanälen der Bot automatisch Threads erstellen soll.
Öffne [diese Datei in deinem Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=auto-thread|config).

| Feld               | Beschreibung                                                                                                                                                      |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanäle             | Wenn eine Nachricht in einen hier konfigurierten Kanal gesendet wird, erstellt der Bot unter der Nachricht automatisch einen Thread.                              |
| Threadname         | Name jedes neuen Threads (Standard: `Comments`). Platzhalter werden nicht ersetzt. Discord erlaubt bis zu 100 Zeichen.                                            |
| Archivierungsdauer | Nach wie viel Inaktivität Discord den Thread archiviert: 60, 1440, 4320 oder 10080 Minuten (1 Stunde, 1 Tag, 3 Tage, 1 Woche). `MAX` (Standard) bedeutet 1 Woche. |

## Beispiel-Einrichtung {#example}

Ein aufgeräumter Showcase-Kanal:

| Einstellung        | Wert            |
| ------------------ | --------------- |
| Kanäle             | `#showcase`     |
| Threadname         | `Kommentare`    |
| Archivierungsdauer | `4320` (3 Tage) |

Willst du, dass nur in Threads geschrieben wird, regle das zusätzlich über Slowmode oder Kanalrechte in Discord.

## Was kann das Modul nicht? {#limits}

- Der Thread-Name ist bei jeder Nachricht gleich. Verfasser oder Nachrichtentext kann er nicht enthalten.
- Nach Inhalt wird nicht gefiltert, auch reine Textnachrichten bekommen einen Thread.
- Nachrichten von vor der Einrichtung bekommen keinen Thread.

## Fehlerbehebung {#troubleshooting}

Wenn der Bot nicht automatisch Threads erstellt, stelle bitte sicher dass

- der Kanal, in den du schreibst, zur [Konfiguration](#configuration) hinzugefügt ist.
- der [konfigurierte](#configuration) Thread-Name weniger als 100 Zeichen lang ist.
- der Bot im Kanal die Berechtigungen "Kanal ansehen" ("View Channel") und "Öffentliche Threads erstellen" ("Create Public Threads") hat.
- bisher kein Thread unter der Nachricht erstellt wurde.
