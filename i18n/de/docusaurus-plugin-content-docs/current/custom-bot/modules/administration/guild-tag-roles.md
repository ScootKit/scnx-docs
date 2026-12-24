---
title: "Server-Tag-Rollen: Einrichtung und Konfiguration"
sidebar_label: "Server-Tag-Rollen"
description: "Referenz zum Modul Server-Tag-Rollen: Rollen für Benutzer mit ausgerüstetem Server-Tag, Voraussetzungen, automatischer Sync und Hilfe bei fehlenden Rollen."
---

# Server-Tag-Rollen

Belohne Benutzer mit Rollen, die den Tag deines Servers tragen.

<ModuleOverview moduleName="guild-tag-roles" />

## Wofür ist das gut? {#use-case}

Dein Server hat ein Server-Tag und du willst allen, die es tragen, sichtbar Danke sagen, etwa mit einer Rolle `Tag-Fan` mit eigener Farbe und Zugang zu `#tag-lounge`.

## Funktionen {#features}

- Weise Benutzern, die den Server-Tag deines Servers ausgerüstet haben und anzeigen lassen, automatisch Rollen zu.
- Entferne die zugewiesenen Rollen automatisch, wenn ein Benutzer das Server-Tag ablegt oder ausblendet.
- Echtzeit-Erkennung über User-Update-Events, sobald Discord Änderungen am Server-Tag erkennt.
- Regelmäßiger vollständiger Sync alle 3 Stunden, um verpasste Änderungen zu erfassen.

## Einrichtung {#setup}

1. Stelle sicher, dass dein Server in den Discord-Servereinstellungen ein Server-Tag eingerichtet hat.
2. [Aktiviere das Modul](https://scnx.app/de/glink?page=bot/modules?query=guild-tag-roles) auf deinem Server.
3. Öffne die [Modul-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=guild-tag-roles%7Cconfig) und füge die Rollen hinzu, die Benutzern mit ausgerüstetem Server-Tag zugewiesen werden sollen.
4. Stelle sicher, dass der Bot über die Berechtigung **Rollen verwalten** verfügt und dass die höchste Rolle des Bots über den Rollen steht, die du zuweisen möchtest.

## Nutzung {#usage}

Einmal konfiguriert, arbeitet das Modul automatisch. Wenn ein Benutzer das Server-Tag deines Servers ausrüstet oder ablegt, versucht der Bot, die konfigurierten Rollen in Echtzeit zuzuweisen oder zu entfernen. Zusätzlich wird beim Bot-Start sowie alle 3 Stunden ein vollständiger Sync aller Mitglieder durchgeführt, um sicherzustellen, dass die Rollen korrekt bleiben.

## Konfiguration {#configuration}

Dies ist die Konfigurationsdatei für das Modul. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=guild-tag-roles%7Cconfig).

| Feld   | Beschreibung                                                                                                             |
| ------ | ------------------------------------------------------------------------------------------------------------------------ |
| Rollen | Rollen, die Benutzern zugewiesen werden sollen, die das Server-Tag deines Servers ausgerüstet haben und anzeigen lassen. |

## Gut zu wissen {#good-to-know}

Die eingetragenen Rollen verwaltet das Modul selbst. Der Bot entfernt sie bei allen Mitgliedern, die deinen Server-Tag
gerade nicht anzeigen, auch wenn jemand die Rolle von Hand vergeben hat. Nutze also Rollen, die nur dafür da sind.

## Beispiel-Einrichtung {#example}

Eine Rolle, die Mitglieder haben, solange sie dein Tag zeigen:

| Einstellung | Wert      |
| ----------- | --------- |
| Rollen      | `Tag-Fan` |

Die Rechte für `Tag-Fan` legst du in Discord fest. Der Bot vergibt und entfernt nur die Rolle.

## Was kann das Modul nicht? {#limits}

- Es zählt nur das Tag deines eigenen Servers, keine Tags anderer Server.
- Es gibt keine Nachricht und keinen Log-Kanal für neue Träger, nur die Rolle.
- Eigene Statustexte prüft es nicht. Dafür gibt es [Status-Rollen](/de/docs/custom-bot/modules/administration/status-roles).

## Fehlerbehebung {#troubleshooting}

- **Rollen werden nicht zugewiesen**: Stelle sicher, dass der Bot über die Berechtigung "Rollen verwalten" verfügt und dass die höchste Rolle des Bots über den Rollen steht, die du zuweisen möchtest. Überprüfe außerdem, ob der Benutzer das Server-Tag sowohl ausgerüstet als auch auf "sichtbar" gestellt hat.
- **Rollen werden nicht sofort aktualisiert**: Die Echtzeit-Erkennung hängt davon ab, dass Discord Daten zum Server-Tag in User-Update-Events sendet. Falls eine Änderung nicht sofort erfasst wird, korrigiert der regelmäßige Sync (alle 3 Stunden) dies nach.
- **Das Modul scheint Änderungen am Server-Tag nicht zu erkennen**: Stelle sicher, dass für deinen Discord-Server in den Server-Einstellungen tatsächlich ein Server-Tag konfiguriert wurde. Der Bot prüft, ob der primäre Server des Benutzers mit deinem Server übereinstimmt.
