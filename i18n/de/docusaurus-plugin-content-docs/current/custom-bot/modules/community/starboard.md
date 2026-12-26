---
title: "Starboard-Modul: Einrichtung und Einstellungen"
sidebar_label: "Starboard"
description: "Was ein Starboard auf Discord ist und wie du es einrichtest: Kanal, Emoji, Mindestanzahl Sterne, Ausnahmen und Bilder, die erhalten bleiben."
---

# Starboard

Ein Starboard ist ein Kanal, der die besten Nachrichten deines Servers sammelt: Reagieren genug Mitglieder mit dem Stern (oder einem Emoji deiner Wahl) auf eine Nachricht, postet der Bot sie dort.

<ModuleOverview moduleName="starboard" />

## Wofür ist ein Starboard gut? {#use-case}

Ein Starboard sammelt die Nachrichten, die deine Mitglieder am besten finden, etwa Screenshots auf einem Gaming-Server oder Kunst auf einem Kreativ-Server. Für einen mittelgroßen Server sind "Mindestanzahl Sterne" `5` und "Sterne pro Nutzer pro Stunde" `5` ein guter Start: Ein Beitrag braucht echten Zuspruch, und niemand kann viele Nachrichten auf einmal nach oben drücken. Schalte "Selbst-Stern" aus, wenn der eigene Stern nicht zählen soll. Mit [Custom Commands](/docs/custom-commands/bot-modules) kann ein Flow reagieren, sobald eine Nachricht im Starboard landet, zum Beispiel mit einer Rolle für den Autor.

## Funktionen {#features}

- Nutzer können lustige, interessante oder anderweitig bemerkenswerte Nachrichten durch eine Reaktion hervorheben.
- Begrenze die Anzahl an Sternen, die ein Nutzer pro Stunde vergeben kann, damit wirklich besondere Nachrichten hervorgehoben werden.
- Schließe Rollen und Kanäle aus, um unerwünschte Nachrichten aus dem Starboard fernzuhalten.
- Der erste Anhang einer gestarrten Nachricht wird in der [Dateibibliothek](/docs/scnx/guilds/files) deines Servers archiviert. So behält ein alter Starboard-Post sein Bild, auch wenn der Discord-Link abgelaufen ist.

## Einrichtung {#setup}

- Erstelle zunächst einen Kanal auf deinem Server, der als Starboard-Kanal genutzt wird.
  Stelle sicher, dass der Bot die Berechtigungen `Kanal anzeigen`, `Nachrichten senden`,
  `Nachrichtenverlauf sehen` und `Links einbetten` in diesem Kanal hat.
- Anschließend kannst du das Modul [konfigurieren](#configuration). Hier kannst du unter anderem den Starboard-Kanal auswählen.

## Nutzung {#usage}

- Sobald das Modul [eingerichtet](#setup) ist, können Nutzer auf Nachrichten mit dem konfigurierten Starboard-Emoji reagieren.
- Solange sie ihr Sterne-Kontingent pro Stunde nicht ausgenutzt haben, wird die Nachricht entweder in den Starboard-Kanal gesendet oder die Anzahl der Sterne wird um eins erhöht.
- Nehmen Mitglieder ihre Reaktionen zurück und die Nachricht fällt unter **Mindestanzahl Sterne**, wird der Starboard-Post wieder entfernt.

### Dauerhafte Bildarchivierung {#image-archival}

Sobald eine Nachricht ins Starboard kommt, wird nur ihr **erster Anhang** in die [Dateibibliothek](/docs/scnx/guilds/files) deines Servers hochgeladen, und der Starboard-Post nutzt diese dauerhafte Adresse. Weitere Anhänge derselben Nachricht zeigt der Post nicht, und sie werden auch nicht archiviert. Bei mehreren Bildern zählt also das erste.

Eine Nachricht ohne Anhang kann trotzdem ein Bild zeigen: Der Post nimmt dann den ersten Link im Text, der auf `.png`, `.jpg`, `.jpeg`, `.gif` oder `.webp` endet. Solche verlinkten Bilder werden nicht archiviert.

Archivierte Bilder zählen auf das [Datei-Speicherkontingent](/docs/scnx/guilds/files#understanding-storage-limits) deines Servers. Um dies zu deaktivieren, aktiviere **Anhang-Archivierung deaktivieren** in der allgemeinen Konfiguration des Bots; in diesem Fall greift das Starboard wieder auf Discords ablaufende URLs zurück, und alte Posts werden mit der Zeit erneut defekt sein.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                   | Beschreibung                                                                                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `Star Message` (Nachrichten-Kontextmenü) | Fügt diese Nachricht sofort zum Starboard hinzu, unabhängig von der Einstellung **Mindestanzahl Sterne**. Für alle verfügbar. |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

In der Konfiguration kannst du den Starboard-Kanal, die Nachricht und die Nutzungsmöglichkeiten für Nutzer in Discord festlegen. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=starboard%7Cconfig).

| Feld                         | Beschreibung                                                                                                                                                                                                                                          |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Starboard-Kanal              | Hier wird der Kanal festgelegt, in den Nachrichten mit Sternen von Nutzern gesendet werden.                                                                                                                                                           |
| Emoji                        | Nutzer können eine Nachricht mit diesem Emoji "starren" – einfach durch eine Reaktion mit dem Emoji. Standard: ⭐.                                                                                                                                    |
| Nachricht                    | Dies ist die Nachricht, die im Starboard-Kanal gepostet wird, wenn Nutzer auf eine Nachricht mit dem konfigurierten Emoji reagieren. Verfügbare Parameter siehst du im Dashboard.                                                                     |
| Ausgenommene Kanäle          | In diesen Kanälen können Nutzer keine Nachrichten starren. Die Reaktion wird nicht entfernt, aber der Bot ignoriert sie einfach.                                                                                                                      |
| Ausgenommene Rollen          | Mitglieder dieser Rollen können keine Nachrichten starren. Die Reaktion bleibt, aber der Bot ignoriert sie.                                                                                                                                           |
| Mindestanzahl Sterne         | Die Mindestanzahl an Sternen, die eine Nachricht braucht, um in den Starboard-Kanal gesendet zu werden. Mehrfachreaktionen zählen wie eine normale Reaktion. Standard: 3.                                                                             |
| Sterne pro Nutzer pro Stunde | Legt fest, wie oft ein Nutzer pro Stunde auf Nachrichten reagieren kann. Es gilt ein "dynamisches Fenster", d.h. wenn das Limit auf 10 steht und ein Nutzer um 12:00 fünfmal und um 12:30 noch fünfmal reagiert, ist das Limit erreicht. Standard: 5. |
| Selbst-Stern                 | Legt fest, ob Nutzer ihre eigenen Nachrichten starren können. Wenn sie auf ihre eigene Nachricht reagieren, wird die Reaktion entfernt, um Verwirrung zu vermeiden.                                                                                   |

## Fehlerbehebung {#troubleshooting}

<details>
  <summary>Es passiert nichts beim Reagieren</summary>
  <ul>
    <li>Stelle sicher, dass du einen gültigen Starboard-Kanal ausgewählt hast und der Bot mindestens die Berechtigungen <code>Kanal anzeigen</code>, <code>Nachrichten senden</code>,
      <code>Nachrichtenverlauf lesen</code> und <code>Links einbetten</code> besitzt.</li>
    <li>Stelle sicher, dass das Starboard-Emoji korrekt und gültig ist.</li>
    <li>Stelle sicher, dass Nutzer tatsächlich mit dem Starboard-Emoji reagieren.</li>
    <li>Stelle sicher, dass deine konfigurierte Starboard-Nachricht gültig ist – prüfe ggf. den Fehler-Log im Dashboard.</li>
    <li>Stelle sicher, dass die Nutzer ihr Sternen-Limit in der letzten Stunde nicht überschritten haben. Versuche, das Limit zu erhöhen oder warte, bis das Zeitfenster abgelaufen ist.</li>
  </ul>
</details>

<details>
  <summary>Nachrichten von Mitgliedern, die den Server verlassen haben</summary>
  <p>Nachrichten von Autoren, die den Server verlassen haben, können weiterhin im Starboard gepostet werden.</p>
</details>

<details>
  <summary>Reaktionen in altersbeschränkten (NSFW) Kanälen werden nicht gepostet</summary>
  <p>Um zu verhindern, dass altersbeschränkte Inhalte in Kanäle ohne Altersbeschränkung gelangen, ignoriert der Bot stillschweigend Sterne auf Nachrichten aus einem altersbeschränkten Kanal, wenn der Starboard-Kanal nicht ebenfalls altersbeschränkt ist. Nachrichten aus Kanälen in einer altersbeschränkten Kategorie gelten ebenfalls als altersbeschränkt. Damit Nachrichten aus altersbeschränkten Kanälen ins Starboard gelangen, markiere deinen Starboard-Kanal in den Discord-Kanaleinstellungen ebenfalls als <strong>altersbeschränkt</strong>. Posts aus nicht altersbeschränkten Kanälen funktionieren unabhängig von dieser Einstellung weiterhin. Dieses Verhalten ist zur Einhaltung der Discord-Richtlinien vorgesehen und kann nicht deaktiviert werden.</p>
</details>

## Gespeicherte Daten {#data-usage}

Folgende Daten werden zu jeder vom Bot gesendeten Starboard-Nachricht gespeichert:

- Die Nachrichten-ID der "gesternten" Nachricht
- Die Nachrichten-ID der Nachricht im Starboard-Kanal
- Metadaten zum Eintrag (Datum der Erstellung und der letzten Aktualisierung)

Der Bot speichert außerdem folgende Daten zu jedem Nutzer, der auf eine Nachricht reagiert hat:

- Die Nutzer-ID des Nutzers
- Die Nachrichten-ID der Nachricht, die er/sie gestarrt hat
- Metadaten zum Eintrag (Datum der Erstellung und der letzten Aktualisierung)

Einmal täglich werden alle Starboard-Nutzer-Daten, die älter als eine Stunde sind, aus der Datenbank entfernt.
Du kannst eine Starboard-Nachricht aus der Datenbank entfernen, indem du alle Reaktionen darauf löschst. Um sämtliche Starboard-Daten zu entfernen, [lösche die Modul-Datenbank](/de/docs/custom-bot/additional-features#reset-module-database).
