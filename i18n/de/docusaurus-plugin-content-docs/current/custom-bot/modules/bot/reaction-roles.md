---
title: "Reaktionsrollen: Einrichtung und Konfiguration"
sidebar_label: "Reaktionsrollen"
description: "Referenz zum Modul Reaktionsrollen: Nachrichtenlink, Reaktionen mit Emoji und Rollen, nötige Bot-Berechtigungen und Lösungen für typische Fehler."
---

# Reaktionsrollen

Lass Nutzer sich Rollen auf die gute alte Art selbst zuweisen – ganz einfach durch das Hinzufügen und Entfernen einer Reaktion.

<ModuleOverview moduleName="reaction-roles" />

## Wofür ist das gut? {#use-case}

Neue Mitglieder sollen Pings und Spiele selbst wählen: eine Nachricht in `#rollen`, bei der eine Reaktion die passende Rolle gibt oder nimmt.

## Funktionen {#features}

- Ermögliche es Nutzern, sich selbst Rollen zuzuweisen, indem sie mit einem bestimmten Emoji auf eine Nachricht reagieren.
- Automatisches Entfernen von Rollen beim Entfernen der Reaktion.
- Unterstützung für die Zuweisung mehrerer Rollen pro Nachricht durch die Verwendung verschiedener Emojis.
- Unterstützung für die Zuweisung mehrerer Rollen mit einer einzigen Reaktion.
- Der Bot fügt die konfigurierten Reaktionen selbst zur Nachricht hinzu.
- Unterstützt sowohl Standard- als auch benutzerdefinierte Emojis.

## Einrichtung {#setup}

1. [Aktiviere das Modul](https://scnx.app/de/glink?page=bot/modules?query=reaction-roles) auf deinem Server.
2. Sende eine Nachricht auf deinem Server, die du für Reaction Roles nutzen möchtest (oder verwende eine bereits bestehende Nachricht). Kopiere den Nachrichtenlink (Rechtsklick auf die Nachricht und „Nachrichtenlink kopieren").
3. Öffne die [Nachrichten-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=reaction-roles%7Cmessages) und erstelle ein neues Konfigurationselement.
4. Füge den Link in das Feld „Nachrichtenlink" ein.
5. Lege im Feld „Reaktionen" pro Emoji einen Eintrag an: Wähle das Emoji (Standard-Emoji oder eines deines Servers) mit der Emoji-Auswahl und dazu eine oder mehrere Rollen mit der Rollenauswahl.
6. Stelle sicher, dass der Bot über die Berechtigung **Rollen verwalten** verfügt und dass die höchste Rolle des Bots über den Rollen steht, die du zuweisen möchtest.
7. Der Bot benötigt außerdem die Berechtigungen **Kanal anzeigen** und **Nachrichtenverlauf anzeigen** in dem Kanal, in dem sich die Nachricht befindet.
8. Der Bot fügt nach dem Speichern alle konfigurierten Reaktionen automatisch zur Nachricht hinzu, sodass Mitglieder sie sofort nutzen können.

## Nutzung {#usage}

- Nutzer reagieren einfach mit dem festgelegten Emoji auf die konfigurierte Nachricht, um die zugehörige(n) Rolle(n) zu erhalten.
- Wenn ein Nutzer seine Reaktion entfernt, werden die zugehörigen Rollen automatisch wieder entzogen.
- Der Bot fügt die konfigurierten Reaktionen selbst zur Nachricht hinzu, nach dem Start und nach jedem Neuladen der Konfiguration.

## Konfiguration {#configuration}

Dies ist die Konfigurationsdatei für das Modul. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=reaction-roles%7Cmessages).

| Feld            | Beschreibung                                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Nachrichtenlink | Der Link zur Nachricht, die für die Rollenvergabe genutzt werden soll.                                                                    |
| Reaktionen      | Ein Eintrag pro Emoji mit einer oder mehreren Rollen. Früher als kommagetrennte Liste gespeicherte Rollen wurden automatisch umgewandelt. |

## Beispiel-Einrichtung {#example}

Eine Nachricht mit drei Ping-Rollen:

| Einstellung     | Wert                                  |
| --------------- | ------------------------------------- |
| Nachrichtenlink | Link zu deiner Nachricht in `#rollen` |
| Reaktion 📢     | `Ankündigungen`                       |
| Reaktion 🎮     | `Spieleabend`                         |
| Reaktion 🎁     | `Giveaways`                           |

Wer die Reaktion entfernt, verliert die Rolle wieder.

## Was kann das Modul nicht? {#limits}

- "Nur eine dieser Rollen" lässt sich nicht erzwingen. Mitglieder können auf jedes Emoji reagieren.
- Buttons oder Auswahlmenüs gibt es hier nicht. Dafür nimmst du [Self-Roles](/de/docs/scnx/guilds/message-editor) an einer Bot-Nachricht.
- Discord begrenzt, wie viele verschiedene Reaktionen eine Nachricht haben kann.

## Fehlerbehebung {#troubleshooting}

- **Der Bot reagiert nicht auf Reaktionen**: Stelle sicher, dass der Bot im Kanal über die Berechtigungen „Kanal anzeigen" und „Nachrichtenverlauf anzeigen" verfügt. Überprüfe außerdem, ob der Nachrichtenlink in der Konfiguration auf die Nachricht zeigt, auf die du reagierst.
- **Rollen werden nicht zugewiesen**: Stelle sicher, dass der Bot über die Berechtigung „Rollen verwalten" verfügt und dass die höchste Rolle des Bots oberhalb der Rollen positioniert ist, die er zuweisen soll. Überprüfe zudem, ob die Rollen in der Konfiguration korrekt sind.
- **Benutzerdefinierte Emojis funktionieren nicht**: Wähle das Emoji über die Emoji-Auswahl. Es muss aus einem Server stammen, dessen Emojis der Bot nutzen kann, sonst kann er die Reaktion nicht hinzufügen.
- **Ziehe in Erwägung, stattdessen einen Selbst-Rollen-Knopf zu verwenden**: Für eine bessere Benutzererfahrung solltest du die Verwendung von Selbst-Rollen-Knöpfen und Rollen-Elementen in Betracht ziehen. Diese sind über das [Als Bot anmelden](/docs/custom-bot/login-as-bot/) Feature auf SCNX verfügbar und bieten eine modernere Benutzeroberfläche.
