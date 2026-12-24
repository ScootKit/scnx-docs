---
title: "Vorschläge-Modul: Befehle und Konfiguration"
sidebar_label: "Vorschläge"
description: "Referenz zum Vorschläge-Modul: /suggestion und /manage-suggestion, Kontextmenü-Befehle, Felder für Kanal, Reaktionen, Threads und PNs sowie gespeicherte Daten."
---

# Vorschläge

Fortschrittliches Modul, um Vorschläge auf deinem Server zu bearbeiten.

<ModuleOverview moduleName="suggestions" />

## Wofür ist das gut? {#use-case}

Ideen gehen im Chat unter. Mit Vorschlägen ist jede Idee eine Nachricht mit Abstimmung, Diskussions-Thread und einem klaren Ja oder Nein vom Team.

## Funktionen {#features}

- Lasse deine Nutzer Vorschläge auf Discord einreichen, indem sie
  - Befehle nutzen
  - Nachrichten in einen ausgewählten Kanal schicken (optional)
- Nimm Vorschläge von Nutzern an / lehne sie ab
- Lasse Nutzer über Vorschläge mit Reaktionen abstimmen
- Öffne automatisch Threads unter neuen Vorschlägen (optional)

## Einrichtung {#setup}

1. Erstelle für die Vorschläge einen Kanal (oder wähle einen aus). Der Bot braucht dort die Berechtigungen "Kanal ansehen",
   "Nachrichten senden", "Links einbetten", "Nachrichtenverlauf anzeigen", "Reaktionen hinzufügen", "Nachrichten verwalten"
   und "Öffentliche Threads erstellen".
2. Standardmäßig können nur Mitglieder mit der Berechtigung "Nachrichten verwalten" `/manage-suggestion` nutzen. Ändern
   kannst du das in den [Befehlsberechtigungen](/docs/custom-bot/slash-commands) deines Servers.
3. Öffne die [Modul-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=suggestions%7Cconfig).
4. [Konfiguriere](#configuration) das Modul.
5. Lade die Konfiguration neu, um Änderungen zu übernehmen.

## Nutzung {#usage}

- Nutzer können einen neuen Vorschlag mit `/suggestion` einreichen. Neue Vorschläge werden in den konfigurierten Kanal gesendet.
- Wenn aktiviert, werden Nachrichten von Mitgliedern im Vorschläge-Kanal automatisch zu Vorschlägen, die ursprüngliche
  Nachricht wird gelöscht.
- Andere Nutzer können mit den konfigurierten Reaktionen abstimmen und mit Threads zu den Vorschlägen kommentieren.
- Admins können Vorschläge mit `/manage-suggestion` annehmen oder ablehnen und optional auch einen Kommentar zu ihrer Entscheidung angeben. Darüber
  wird der Vorschlag-Ersteller, wenn konfiguriert, über PNs informiert.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                       | Beschreibung                                                                                                                                    |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `/suggestion suggestion:<Text>`                              | Erlaubt es Nutzern, einen neuen Vorschlag in den Vorschläge-Kanal einzureichen.                                                                 |
| `/manage-suggestion accept id:<VorschlagsID> comment:<Text>` | Erlaubt es Admins, einen von einem Nutzer eingereichten Vorschlag zu akzeptieren. Der Kommentar wird in der aktualisierten Nachricht angezeigt. |
| `/manage-suggestion deny id:<VorschlagsID> comment:<Text>`   | Erlaubt es Admins, einen von einem Nutzer eingereichten Vorschlag abzulehnen. Der Kommentar wird in der aktualisierten Nachricht angezeigt.     |

| Befehl                  | Typ                       | Beschreibung                                                                                                                                                                                                                         |
| ----------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Approve Suggestion`    | Nachrichten-Kontextbefehl | Öffnet ein Formular mit optionalem Kommentar, um den Vorschlag anzunehmen, zu dem die ausgewählte Nachricht gehört. Erfordert die Berechtigung **Nachrichten verwalten**. Funktioniert nur bei Vorschlags-Nachrichten dieses Moduls. |
| `Deny Suggestion`       | Nachrichten-Kontextbefehl | Öffnet ein Formular mit optionalem Grund, um den Vorschlag abzulehnen, zu dem die ausgewählte Nachricht gehört. Erfordert die Berechtigung **Nachrichten verwalten**. Funktioniert nur bei Vorschlags-Nachrichten dieses Moduls.     |
| `Convert to Suggestion` | Nachrichten-Kontextbefehl | Wandelt die ausgewählte Nachricht in einen Vorschlag um. Der Vorschlag wird dem Autor der Nachricht zugeordnet, nicht dir. Erfordert die Berechtigung **Nachrichten verwalten**.                                                     |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

Mit dieser Konfigurationsdatei kannst du Funktionen des Moduls konfigurieren und das Aussehen von Nachrichten verändern.
Öffne sie in
deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=suggestions%7Cconfig).

| Feld                                          | Beschreibung                                                                                                                                                                                                                             |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vorschlagskanal                               | Kanal, in welchen neue Vorschläge gesendet und (wenn "Vorschläge von Nachrichten im Kanal erstellen" aktiviert ist) erstellt werden.                                                                                                     |
| Vorschläge von Nachrichten im Kanal erstellen | Wenn aktiviert, werden Nachrichten, die von Nutzern in den Vorschläge-Kanal gesendet werden, automatisch zu Vorschlägen konvertiert.                                                                                                     |
| Reaktionen                                    | Diese Reaktionen setzt der Bot unter Vorschläge, zum Beispiel „👍" und „👎" zum Abstimmen. Du wählst sie mit der Emoji-Auswahl.                                                                                                          |
| Nutzerkommentare in Threads                   | Wenn aktiviert, wird der Bot unter jedem Vorschlag einen neuen Thread erstellen, damit Nutzer kommentieren können. Kommentieren über Befehle wurde entfernt.                                                                             |
| Thread-Name                                   | _Nur sichtbar, wenn "Nutzerkommentare in Threads" aktiviert ist_<br/>Das ist der Name der Threads, die unter Vorschlägen erstellt werden.                                                                                                |
| "Erfolgreich eingereicht"-Nachricht           | Dies ist die Nachricht, welche Nutzer sehen, nachdem sie ihren Vorschlag über den Befehl [`/suggestion`](#commands) eingereicht haben.                                                                                                   |
| Benachrichtigungsrolle                        | Diese Rolle wird jedes mal erwähnt, wenn ein neuer Vorschlag erstellt wurde.                                                                                                                                                             |
| PN-Benachrichtigungen senden                  | Wenn aktiviert, bekommt der Ersteller eine PN, wenn ein Administrator seinen Vorschlag bearbeitet hat.                                                                                                                                   |
| PN-Statusbenachrichtigung                     | _Nur sichtbar, wenn "PN-Benachrichtugungen senden" aktiviert ist_<br/>Das ist die Nachricht, welche dem Ersteller gesendet wird, wenn sein Vorschlag von einem Administrator bearbeitet wurde.                                           |
| Unbeantwortete Vorschlags-Nachricht           | So sieht ein Vorschlag im Vorschläge-Kanal aus, wenn noch kein Admin den Vorschlag bearbeitet hat. Die Nachricht wird bearbeitet, wenn ein Admin den Vorschlag bearbeitet hat.                                                           |
| Abgelehnte Vorschlags-Nachricht               | So sieht ein Vorschlag im Vorschläge-Kanal aus, wenn ein Admin den Vorschlag abgelehnt hat. Die originale Nachricht ("Unbeantwortete Vorschlags-Nachricht") wird zu diesem Wert verändert, wenn ein Admin den Vorschlag abgelehnt hat.   |
| Angenommene Vorschlags-Nachricht              | So sieht ein Vorschlag im Vorschläge-Kanal aus, wenn ein Admin den Vorschlag angenommen hat. Die originale Nachricht ("Unbeantwortete Vorschlags-Nachricht") wird zu diesem Wert verändert, wenn ein Admin den Vorschlag angenommen hat. |

## Beispiel-Einrichtung {#example}

Eine Vorschlagsbox für deine Community:

| Einstellung                                   | Wert          |
| --------------------------------------------- | ------------- |
| Vorschlagskanal                               | `#vorschläge` |
| Vorschläge von Nachrichten im Kanal erstellen | Aktiviert     |
| Reaktionen                                    | 👍 👎         |
| Nutzerkommentare in Threads                   | Aktiviert     |
| Benachrichtigungsrolle                        | `Admin`       |
| PN-Benachrichtigungen senden                  | Aktiviert     |

Dein Team antwortet mit `/manage-suggestion`, das Mitglied bekommt das Ergebnis per DM.

## Was kann das Modul nicht? {#limits}

- Es gibt einen Vorschlagskanal, nicht einen je Kategorie.
- Stimmen nehmen keinen Vorschlag automatisch an. Entschieden wird vom Team.
- Eine Option für anonyme Vorschläge gibt es nicht.

## Fehlerbehebung {#troubleshooting}

<details>
<summary>Ein Vorschlag wird nicht erstellt</summary>

Bitte überprüfe Folgendes:

<ul>
    <li>Stelle sicher, dass die Felder "Unbeantwortete Vorschlags-Nachricht", "Abgelehnte Vorschlags-Nachricht" und "Angenommene Vorschlags-Nachricht" richtig konfiguriert sind.</li>
    <li>Stelle sicher, dass der Bot die benötigten Berechtigungen auf den Vorschläge-Kanal hat: "Kanal anzeigen" ("View channel"), "Nachrichten senden ("Send messages") und "Nachrichtenverlauf sehen" ("View message history").</li>
    <li>Stelle sicher, dass die konfigurierte Benachrichtigungsrolle korrekt ist (oder das Feld leer).</li>
    <li>Stelle sicher, dass der Thread-Name kürzer als 100 Zeichen ist.</li>
    <li>Stelle sicher, dass die eigenen Emojis unter "Reaktionen" noch existieren.</li>
    <li>Wenn du die Funktion "Vorschläge von Nachrichten im Kanal erstellen" aktiviert hast, stelle bitte sicher, dass der Bot die Berechtigung "Nachrichten verwalten" ("Manage messages") hat.</li>
</ul>
</details>

<details>
    <summary>Ich kann nicht als Admin auf einen Vorschlag antworten</summary>

Bitte überprüfe Folgendes:

<ul>
    <li>Stelle sicher, dass die Felder "Abgelehnte Vorschlags-Nachricht" und "Angenommene Vorschlags-Nachricht" richtig konfiguriert sind.</li>
    <li>Stelle sicher, dass der Bot die benötigten Berechtigungen auf den Vorschläge-Kanal hat: "Kanal anzeigen" ("View channel"), "Nachrichten senden ("Send messages") und "Nachrichtenverlauf sehen" ("View message history").</li>
    <li>Stelle sicher, dass der Vorschlag nicht bereits von einem Admin beantwortet wurde. Wenn du noch nicht die <a href="/docs/custom-bot/slash-commands">Berechtigungen</a> für <code>/manage-suggestion</code> <a href="/docs/custom-bot/slash-commands">eingestellt hast</a>, können Nutzer eventuell als Admin auf den Vorschlag geantwortet haben.</li>
</ul>
</details>

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jeden Vorschlag, der über [Befehle](#commands) oder durch Senden einer Nachricht in
den [konfigurierten](#configuration) Kanal (wenn aktiviert) gespeichert:

- Eine eindeutige Zahl, die den Datenbankeintrag identifiziert
- Der Inhalt des Vorschlags (`suggestion`-Parameter des [`/suggestion`](#commands)-Befehls oder der Inhalt der
  gesendeten Nachricht)
- Die ID der Nachricht, die vom Bot in den konfigurierten Kanal gesendet wurde
- ID des Nutzers, der den Vorschlag eingereicht hat
- Die Antwort des Admins, beinhaltet folgendes:
  - Typ der Antwort (`deny` oder `approve`)
  - Grund für die Antwort (`comment`-Parameter vom Befehl [`/manage-suggestion`](#commands))
  - ID des Admins
- Für Vorschläge, die vor Version v3.4.6 erstellt wurden: Alle Kommentare, die über Befehle eingereicht wurden, beinhaltet folgendes:
  - Inhalt des Kommentars
  - ID des Nutzers, der den Kommentar hinzugefügt hat
- Metadaten zum Eintrag (Datum der Erstellung und letzte Aktualisierung)

Es gibt keinen Weg, einen Vorschlag aus der Datenbank zu entfernen (du kannst natürlich die Vorschlags-Nachricht löschen). Um
alle Vorschläge zu entfernen, [lösche die Modul-Datenbank](/docs/custom-bot/additional-features#reset-module-database).
