---
title: "Sticky-Nachrichten-Modul: Felder und Rechte"
sidebar_label: "Sticky-Nachrichten"
description: "Nachschlageseite für Sticky-Nachrichten: Kanal, Nachricht und die Option Antworten auf Bots, nötige Bot-Berechtigungen und Hilfe, wenn nichts erscheint."
---

# Sticky-Nachrichten

Lasse eine festgelegte Nachricht immer am Ende eines Kanals erscheinen.

<ModuleOverview moduleName="sticky-messages" />

## Wofür ist eine angeheftete Nachricht am Kanalende gut? {#use-case}

Nutze sie, wenn ein Hinweis in einem lebhaften Kanal sichtbar bleiben soll: Regeln im Handelskanal, die Vorlage im Mitspielersuche-Kanal oder "So stellst du deine Frage" im Hilfekanal. Anders als eine angepinnte Nachricht steht sie immer direkt dort, wo Mitglieder gerade schreiben.

## Funktionen {#features}

- Konfiguriere Nachrichten, die immer als die aktuellste Nachricht in einem Kanal angezeigt werden.
- Wann immer eine neue Nachricht in den Kanal gesendet wird, löscht der Bot automatisch die alte Sticky-Nachricht und postet sie neu.
- Beliebig viele Sticky-Nachrichten, in verschiedenen Kanälen oder mehrere im selben Kanal (sie stehen dann in der Reihenfolge der Liste untereinander).
- Integrierte Ratenbegrenzung zur Vermeidung von Spam bei schnellem Nachrichtenversand (5 Sekunden Cooldown).
- Optionales Reagieren auf Nachrichten von anderen Bots im Kanal.
- Sticky-Nachrichten unterstützen sowohl reinen Text als auch Embed-Formatierungen.

## Einrichtung {#setup}

1. Stelle sicher, dass der Bot in den Kanälen mit Sticky-Nachrichten die Berechtigungen `Kanal anzeigen`, `Nachrichten senden`, `Links einbetten` und `Nachrichtenverlauf anzeigen` hat.
2. Konfiguriere deine Sticky-Nachrichten in der [Modul-Konfiguration](#configuration).

## Nutzung {#usage}

Dieses Modul arbeitet automatisch – es gibt keine Befehle. Einmal konfiguriert, hält der Bot die Sticky-Nachricht am Ende jedes konfigurierten Kanals aufrecht.

Wenn eine neue Nachricht in einem Kanal mit einer Sticky-Nachricht gesendet wird:

1. Der Bot löscht die vorherige Sticky-Nachricht.
2. Der Bot postet die Sticky-Nachricht als die aktuellste Nachricht neu.

Eine neu angelegte Sticky-Nachricht erscheint spätestens mit der nächsten Nachricht in ihrem Kanal. Das Modul [Auto-Delete](/de/docs/custom-bot/modules/administration/auto-delete) lässt die aktuelle Sticky-Nachricht stehen.

Wenn Nachrichten schnell hintereinander gesendet werden (innerhalb von 5 Sekunden), wartet der Bot und bündelt das erneute Senden, um eine Ratenbegrenzung zu vermeiden.

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du deine Sticky-Nachrichten verwalten. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=sticky-messages%7Cconfigs%2Fsticky-messages).

Jeder Eintrag in der Liste stellt eine Sticky-Nachricht mit den folgenden Feldern dar:

| Feld               | Beschreibung                                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Kanal              | Der Kanal, in dem die Sticky-Nachricht erscheinen soll.                                                                        |
| Nachricht          | Der anzuzeigende Nachrichtentext. Unterstützt Embed-Formatierung.                                                              |
| Antworten auf Bots | Falls aktiviert, wird die Sticky-Nachricht auch dann neu gepostet, wenn Nachrichten von anderen Bots im Kanal gesendet werden. |

## Fehlerbehebung {#troubleshooting}

<details>
  <summary>Die Sticky-Nachricht wird nicht angezeigt</summary>
  <ul>
    <li>Stelle sicher, dass der konfigurierte Kanal existiert und der Bot die Berechtigungen <code>Kanal anzeigen</code>, <code>Nachrichten senden</code>, <code>Links einbetten</code> und <code>Nachrichtenverlauf anzeigen</code> hat.</li>
    <li>Schreibe eine Nachricht in den Kanal: Spätestens dann erscheint die Sticky-Nachricht.</li>
    <li>Überprüfe, ob deine Sticky-Nachrichten-Konfiguration einen gültigen Nachrichtentext enthält.</li>
  </ul>
</details>

<details>
  <summary>Die Sticky-Nachricht wird nicht aktualisiert, wenn Bots Nachrichten senden</summary>

Standardmäßig reagiert der Bot nicht auf Nachrichten von anderen Bots. Aktiviere die Option „Antworten auf Bots" in der Sticky-Nachrichten-Konfiguration für den entsprechenden Kanal.

</details>

## Gespeicherte Daten {#data-usage}

Zu jeder Sticky-Nachricht speichert der Bot die ID der aktuellen Nachricht und ihres Kanals, damit er sie vor dem erneuten Posten löschen kann. Um diese Daten zu löschen, [setze die Modul-Datenbank zurück](/de/docs/custom-bot/additional-features#reset-module-database).
