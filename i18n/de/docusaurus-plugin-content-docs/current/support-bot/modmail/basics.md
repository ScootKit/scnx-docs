---
sidebar_position: 2
title: "Modmail-Befehle: antworten, claimen, schließen"
description: "Alle Befehle im SCNX-Modmail fürs Team: auf DMs antworten, anonym schreiben, Snippets nutzen, Tickets claimen, pausieren, schließen und Logs lesen."
sidebar_label: "Starter-Guide"
---

# Starter-Guide (Modmail 101)

:::tip Gerne weitergeben!
Leite diesen Guide gerne an deine Teammitglieder weiter, damit sie sich schneller im Modmail-System zurechtfinden und alle Funktionen entdecken können!
:::

Willkommen zum Starter-Guide für das Modmail-System vom SCNX Support-Bot!

Wir wissen, dass Modmail am Anfang überwältigend sein kann und du vielleicht noch nicht jede Funktion komplett verstehst - das ist völlig normal.
Genau deshalb ist diese Seite aus der Perspektive eines Teammitglieds geschrieben, damit du dich schnell im Modmail-System zurechtfindest und alle Funktionen problemlos nutzen kannst.
Generell kann jeder Server unterschiedliche Funktionen für sein Modmail-System aktivieren, daher sind manche Funktionen möglicherweise nicht in deinem Server verfügbar.

Aber jetzt überlassen wir dir das Lesen und wünschen dir viel Erfolg!

Das sind die Befehle des Modmail im SCNX Support-Bot. Andere Modmail-Bots haben eigene Befehle. Du bist Mitglied und willst das Team eines Servers erreichen? Siehe [wie du das Modmail eines Servers anschreibst](/docs/support-bot/modmail/intro#contact-modmail).

## Tickets erstellen {#create-tickets}

Nutzer können Tickets entweder erstellen, indem sie dem Bot eine Direktnachricht senden, oder über eine Ticket-Eröffnungsnachricht (Knopf/Dropdown-Menü) auf deinem Server.
Wenn Ticket-Themen eingerichtet sind, müssen Nutzer ein Thema auswählen, bevor sie ein Ticket öffnen können.

Sobald ein Ticket erstellt wurde, erstellt dein Bot einen neuen Kanal in der konfigurierten Kategorie.
Nachrichten, die der Nutzer per DM sendet, erscheinen automatisch im Ticket-Kanal, und Nachrichten von Teammitgliedern im Ticket-Kanal werden per DM an den Nutzer weitergeleitet.

## Tickets claimen {#claim-tickets}

:::note Hinweis:
Wenn dein Server kein Ticket-Claiming verwendet, kannst du direkt zum nächsten Schritt springen.
:::

Um Tickets besser über Teammitglieder hinweg zu organisieren, musst du ein Ticket zuerst dir selbst zuweisen (auch "Claimen" genannt).

Um ein Ticket zu claimen, verwende den Befehl `/modmail claim` oder den Claim-Knopf (falls aktiviert). Nachdem das Ticket dir zugewiesen wurde, werden andere Teammitglieder benachrichtigt.
Wenn du deine Zuweisung entfernen möchtest, verwende `/modmail remove-claim`. Um ein bestimmtes Teammitglied zuzuweisen, verwende `/modmail assign`.

## Nachrichten senden {#send-messages}

Sobald du Zugriff auf den Ticket-Kanal hast, kannst du dem Nutzer Nachrichten senden, indem du einfach im Kanal schreibst. Deine Nachricht wird per DM an den Nutzer weitergeleitet.

Um interne Nachrichten zu senden, die **nicht** an den Nutzer weitergeleitet werden, stelle deiner Nachricht ein `!` voran (zum Beispiel `!Das ist eine interne Notiz`).

:::note Antwort-Präfix-Modus
Dein Server kann das auch umkehren: Wenn der **Antwort-Präfix-Modus** aktiviert ist, bleibt alles, was du schreibst, eine interne Notiz, **außer** du beginnst die Nachricht mit einem konfigurierten Antwort-Präfix (zum Beispiel `!r Deine Antwort` oder `+Deine Antwort`). Snippets (`!!`) und anonyme Antworten (`!ar`) werden weiterhin normal gesendet. Dies wird von einem Admin in den Modmail-Einstellungen konfiguriert.
:::

## Anonyme Nachrichten {#anonymous-messages}

Manchmal möchten Teammitglieder ihren Namen nicht mit dem Nutzer teilen. Um eine anonyme Nachricht zu senden (die statt deinem Namen deine höchste Rolle anzeigt), stelle deiner Nachricht `!ar ` voran (zum Beispiel `!ar Deine Anfrage wurde bearbeitet.`).

Obwohl die Identität von Teammitgliedern dem Nutzer bei anonymen Nachrichten nicht angezeigt wird, ist sie weiterhin im Log und im Ticket-Kanal sichtbar.

[Snippets](#snippets) können auch anonym gesendet werden, indem `!!!<SnippetKey>` oder der Befehl `/as` verwendet wird.

<a id="use-commands"></a>

## Befehle verwenden {#use-commands}

Modmail beinhaltet eine Reihe von Befehlen, die je nach Konfiguration verschiedene Aktionen ermöglichen.
Wenn ein Befehl nicht im Ticket-Kanal angezeigt wird, hast du entweder keine Berechtigung für diesen Befehl, oder die Funktion wurde nicht konfiguriert.

| Befehl                        | Beschreibung                                                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `/blocklist add`              | Fügt einen Nutzer zur Blockierungsliste hinzu.                                                                      |
| `/blocklist list`             | Zeigt alle aktuell blockierten Nutzer an.                                                                           |
| `/blocklist remove`           | Entfernt einen Nutzer von der Blockierungsliste.                                                                    |
| `/blocklist status`           | Zeigt den Blockierungsstatus des ausgewählten Nutzers an.                                                           |
| `/modmail new-thread`         | Öffnet ein neues Ticket mit dem ausgewählten Nutzer.                                                                |
| `/modmail claim`              | Claimt das aktuelle Ticket.                                                                                         |
| `/modmail remove-claim`       | Entfernt deine Zuweisung vom aktuellen Ticket.                                                                      |
| `/modmail assign`             | Weist einem bestimmten Teammitglied das aktuelle Ticket zu.                                                         |
| `/modmail queue next`         | Beansprucht das nächste Ticket aus der [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue).           |
| `/modmail queue view`         | Zeigt die wartenden Tickets, die du beanspruchen kannst.                                                            |
| `/modmail autoclose`          | Schaltet das automatische Schließen für das aktuelle Ticket ein oder aus.                                           |
| `/modmail close`              | Schließt das aktuelle Ticket.                                                                                       |
| `/modmail transfer`           | Verschiebt ein Ticket in ein anderes Thema.                                                                         |
| `/modmail rename`             | Benennt den aktuellen Ticket-Kanal um.                                                                              |
| `/modmail form`               | Sendet ein Formular in das aktuelle Ticket.                                                                         |
| `/modmail s`                  | Sendet ein Snippet in das aktuelle Ticket.                                                                          |
| `/modmail as`                 | Sendet ein Snippet anonym in das aktuelle Ticket.                                                                   |
| `/modmail edit`               | Bearbeitet eine zuvor gesendete Nachricht anhand der Team-Nachrichten-ID.                                           |
| `/modmail delete`             | Löscht eine zuvor gesendete Nachricht anhand der Team-Nachrichten-ID.                                               |
| `/modmail summary`            | Erstellt eine KI-Zusammenfassung des aktuellen Tickets (falls aktiviert).                                           |
| `/modmail escalate`           | Gibt das Ticket an ein anderes Thema oder Team weiter. Siehe [Eskalation](/de/docs/support-bot/general/escalation). |
| `/modmail assistance`         | Holt eine weitere Rolle zur Hilfe ins Ticket.                                                                       |
| `/modmail snippets`           | Erstellt, bearbeitet, listet und zeigt [Snippets](#snippets) an.                                                    |
| `/ticket-history user:<User>` | Zeigt frühere Modmail-Tickets eines Nutzers. Braucht die Berechtigung Administrator.                                |

### Blockierungsliste {#blocklist}

Mit der Blockierungsliste kannst du Nutzer vom gesamten Support-Bot sperren. Diese Sperre gilt für alle Support-Systeme.

Wenn du einen Nutzer blockieren möchtest, verwende den Befehl [`/blocklist add`](#use-commands) und wähle den entsprechenden Nutzer aus - optional kannst du den Grund und die Dauer der Sperre angeben.
Wenn du einen Nutzer von der Blockierungsliste entfernen möchtest, verwende den Befehl [`/blocklist remove`](#use-commands).

Siehst du `/blocklist` nicht, aktiviere in den Einstellungen deines Support-Bots **Blockierungsliste aktivieren** und lade den Bot neu. Standardmäßig sehen den Befehl Mitglieder mit der Berechtigung "Nachrichten verwalten".

## Snippets {#snippets}

Manchmal müssen ähnliche oder sich wiederholende Nachrichten an Nutzer gesendet werden. Um nicht immer wieder dieselbe Nachricht eintippen zu müssen,
können Snippets verwendet werden. Snippets sind Textbausteine, die Teammitglieder erstellen und in Tickets verwenden können. Jedes Snippet hat einen
eigenen einzigartigen Snippet-Key, der bei der Erstellung festgelegt wird. Optional kann ein [Formular](/de/docs/support-bot/general/forms) an ein Snippet angehängt werden,
um ein Snippet und ein Formular nicht separat senden zu müssen. Snippets können auch Knöpfe enthalten, die dem Nutzer erlauben, das Ticket direkt zu schließen.

<SlashCommandExplanation />

Um Snippets zu verwenden, können Teammitglieder:

- `/modmail s snippet:<SnippetKey>` verwenden, um ein Snippet direkt in ein Ticket zu senden. Ein Autovervollständigungs-Menü hilft bei der Auswahl des richtigen Snippets.
- `!!<SnippetKey>` schreiben (ersetze `<SnippetKey>` durch den Key des Snippets), um den Inhalt eines Snippets direkt in ein Ticket zu senden.
- `{{<SnippetKey>}}` in eine beliebige Nachricht einbauen (ersetze `<SnippetKey>` durch den Key des Snippets). Der Platzhalter wird durch den Snippet-Inhalt ersetzt, während der Rest der Nachricht unverändert bleibt.

Um Snippets zu verwalten, stehen Teammitgliedern folgende Befehle zur Verfügung:

- `/modmail snippets create key:<SnippetKey> [form:<Form>]` - Erstellt ein neues Snippet. Gib einen neuen, unbenutzten Snippet-Key als `key` Parameter ein. Anschließend öffnet sich ein Dialog, in dem du den Inhalt eingibst, **Schließen-Knöpfe anhängen** aktivierst, um einen Schließen-Knopf unter der Snippet-Nachricht hinzuzufügen, und über das Dropdown-Menü **Formular anhängen** ein Formular auswählst (oder _Keines_). Der optionale `form` Slash-Parameter wird nur als Fallback verwendet, wenn du mehr als 24 Formulare hast (zu viele für das Dropdown-Menü).
- `/modmail snippets edit key:<SnippetKey> [form:<Form>]` - Bearbeitet ein bestehendes Snippet. Wähle einen existierenden Snippet-Key; derselbe Dialog öffnet sich mit dem aktuellen Inhalt, der Einstellung für Schließen-Knöpfe und dem angehängten Formular vorausgefüllt, sodass du sie ändern kannst.
- `/modmail snippets delete key:<SnippetKey>` - Löscht ein Snippet dauerhaft. Dies kann nicht rückgängig gemacht werden.
- `/modmail snippets preview key:<SnippetKey>` - Zeigt eine Vorschau des Snippet-Inhalts und seiner Details.
- `/modmail snippets list [page:<Number>]` - Listet alle verfügbaren Snippets mit ihren Nutzungszahlen auf.

### Dynamische Variablen {#snippet-variables}

Snippet-Inhalte können `%variablen%` enthalten, die beim Senden des Snippets automatisch durch aktuelle Daten ersetzt werden.
So kann ein einzelnes Snippet jeden Nutzer mit Namen begrüßen, das aktuelle Thema nennen, den Ticket-Kanal verlinken und mehr.
Variablen funktionieren sowohl in `!!<SnippetKey>`- als auch in Inline-`{{<SnippetKey>}}`-Snippets. Jede Variable ohne Wert (zum
Beispiel ein nicht gesetzter Nickname) wird durch einen leeren Text ersetzt. Text, der keine bekannte Variable ist, bleibt
unverändert.

#### Ticket-Ersteller

| Variable                      | Beschreibung                                                                        |
| ----------------------------- | ----------------------------------------------------------------------------------- |
| `%userID%`                    | Die Discord-Nutzer-ID des Ticket-Erstellers                                         |
| `%userTag%`                   | Der Benutzername des Ticket-Erstellers                                              |
| `%userUsername%`              | Der rohe Benutzername des Ticket-Erstellers                                         |
| `%userName%`                  | Der Anzeigename des Ticket-Erstellers (Nickname, falls gesetzt, sonst Benutzername) |
| `%userMention%`               | Erwähnt den Ticket-Ersteller                                                        |
| `%userAvatar%`                | URL des Avatars des Ticket-Erstellers                                               |
| `%userNickname%`              | Der Server-Nickname des Ticket-Erstellers                                           |
| `%userCreatedAt%`             | Wann der Account des Erstellers erstellt wurde                                      |
| `%userCreatedAtRelative%`     | Account-Erstellung, relativ (z. B. "vor 2 Jahren")                                  |
| `%userJoinedAt%`              | Wann der Ersteller dem Server beigetreten ist                                       |
| `%userJoinedAtRelative%`      | Server-Beitritt, relativ                                                            |
| `%userHighestRole%`           | Name der höchsten Rolle des Erstellers                                              |
| `%userHighestRoleID%`         | ID der höchsten Rolle des Erstellers                                                |
| `%userRoleColor%`             | Hex-Farbe der höchsten Rolle des Erstellers                                         |
| `%userBoostingSince%`         | Seit wann der Ersteller den Server boostet                                          |
| `%userBoostingSinceRelative%` | Boostet seit, relativ                                                               |

#### Antwortendes Teammitglied

| Variable                   | Beschreibung                                      |
| -------------------------- | ------------------------------------------------- |
| `%staffID%`                | Die Nutzer-ID des antwortenden Teammitglieds      |
| `%staffTag%`               | Der Benutzername des Teammitglieds                |
| `%staffUsername%`          | Der rohe Benutzername des Teammitglieds           |
| `%staffName%`              | Der Anzeigename des Teammitglieds                 |
| `%staffMention%`           | Erwähnt das Teammitglied                          |
| `%staffAvatar%`            | URL des Avatars des Teammitglieds                 |
| `%staffNickname%`          | Der Server-Nickname des Teammitglieds             |
| `%staffCreatedAt%`         | Wann der Account des Teammitglieds erstellt wurde |
| `%staffCreatedAtRelative%` | Account-Erstellung, relativ                       |
| `%staffJoinedAt%`          | Wann das Teammitglied dem Server beigetreten ist  |
| `%staffJoinedAtRelative%`  | Server-Beitritt, relativ                          |
| `%staffHighestRole%`       | Name der höchsten Rolle des Teammitglieds         |
| `%staffHighestRoleID%`     | ID der höchsten Rolle des Teammitglieds           |
| `%staffRoleColor%`         | Hex-Farbe der höchsten Rolle des Teammitglieds    |

#### Ticket

| Variable                    | Beschreibung                                            |
| --------------------------- | ------------------------------------------------------- |
| `%ticketID%`                | Die angezeigte ID des Tickets                           |
| `%ticketTopic%`             | Der Name des Ticket-Themas                              |
| `%ticketTopicID%`           | Die ID des Ticket-Themas                                |
| `%ticketState%`             | Der aktuelle Status des Tickets                         |
| `%ticketCreatedAt%`         | Wann das Ticket erstellt wurde                          |
| `%ticketCreatedAtRelative%` | Ticket-Erstellung, relativ                              |
| `%ticketChannel%`           | Erwähnt den Ticket-Kanal                                |
| `%ticketChannelID%`         | Die ID des Ticket-Kanals                                |
| `%ticketClaimedBy%`         | Erwähnt das Teammitglied, dem das Ticket zugewiesen ist |
| `%ticketClaimedByID%`       | ID des zugewiesenen Teammitglieds                       |
| `%ticketCustomName%`        | Der benutzerdefinierte Name des Tickets                 |

#### Global

Diese allgemeinen Variablen sind auch in Snippets verfügbar:

| Variable                                                                                                                       | Beschreibung                                            |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------- |
| `%botName%`, `%botID%`, `%botAvatar%`, `%botTag%`, `%botMention%`                                                              | Details zum Bot                                         |
| `%guildName%`, `%guildID%`, `%guildIcon%`                                                                                      | Details zum Server                                      |
| `%timestamp%`, `%shortTime%`, `%longTime%`, `%shortDate%`, `%longDate%`, `%shortDateTime%`, `%longDateTime%`, `%relativeTime%` | Die aktuelle Zeit in verschiedenen Discord-Zeitformaten |
| `%openingHours%`                                                                                                               | Die gerenderten Öffnungszeiten                          |

### Formulare senden {#send-forms}

Damit du nicht immer manuell Informationen abfragen musst, kannst du Nutzer einfach ein konfiguriertes Formular ausfüllen lassen, um benötigte Daten schnell und sicher zu erhalten.

Um ein Formular in einen Ticket-Kanal zu senden, verwende den Befehl [`/modmail form`](#use-commands) und wähle das entsprechende Formular aus der Liste.
Wenn kein Formular in der Liste angezeigt wird oder ein bestimmtes Formular fehlt, wurde es entweder noch nicht konfiguriert oder es liegt ein Fehler in der Konfiguration vor.

### Tickets pausieren {#hold-tickets}

Modmail hat keinen Pausieren-Befehl, das gibt es nur im [Ticket-System](/de/docs/support-bot/ticket-system/basics). Muss ein Ticket warten, verhindert `/modmail autoclose`, dass es wegen Inaktivität geschlossen wird (falls dein Server das erlaubt).

### Tickets umbenennen {#rename-tickets}

Wenn du ein Ticket umbenennen möchtest, führe den Befehl [`/modmail rename`](#use-commands) aus und gib den neuen Ticket-Namen im Dialog ein.
Beim Verschieben in ein anderes Ticket-Thema wird der Name automatisch geändert, wenn dies konfiguriert ist.

:::caution Wichtig:
Sobald ein Ticket umbenannt wurde, kann der Bot den Ticket-Namen beim Verschieben in ein anderes Ticket-Thema nicht mehr automatisch ändern!
:::

### Ticket-Thema ändern {#change-ticket-topic}

Wenn ein Nutzer das falsche Thema für sein Ticket ausgewählt hat, kannst du es mit dem Befehl [`/modmail transfer`](#use-commands) in das richtige Thema verschieben.
Der Name wird automatisch aktualisiert und das Ticket wird erneut zum Claimen freigegeben.

### Nutzer hinzufügen und entfernen {#add-and-remove-users}

Ein Modmail-Ticket gehört zu einem Nutzer, weitere Nutzer kannst du nicht hinzufügen. Alle Teammitglieder mit Zugriff auf den Kanal können mithelfen.

### Nachrichten bearbeiten und löschen {#edit-delete-messages}

Um eine zuvor gesendete Nachricht zu bearbeiten, verwende den Befehl [`/modmail edit`](#use-commands) und gib die Team-Nachrichten-ID an.
Um eine Nachricht zu löschen, verwende [`/modmail delete`](#use-commands). Wenn konfiguriert, können Teammitglieder auch Nachrichten anderer Teammitglieder bearbeiten oder löschen.

## Tickets schließen {#close-tickets}

Ist das Anliegen geklärt, schließe das Ticket mit [`/modmail close`](#use-commands). Je nach Einstellung kannst du einen Grund angeben oder leise schließen, ohne den Nutzer zu benachrichtigen. Geplantes Schließen gibt es nur im Ticket-System.

## Support-Feedback {#support-feedback}

Wenn Support-Feedback im Modmail-System deines Servers aktiviert ist, erhalten Nutzer nach dem Schließen des Tickets automatisch eine DM, in der sie Feedback für das Ticket hinterlassen können.
Dieses Feedback ist optional und wird, falls abgegeben, an den konfigurierten Kanal gesendet, wo du es einsehen kannst.

## Ticket-Logs {#ticket-logs}

Alle Nachrichten eines Tickets werden protokolliert und nach dem Schließen des Tickets in einem Ticket-Log angezeigt.
Wenn dein Server KI-Zusammenfassungen aktiviert hat, siehst du auch eine kurze Zusammenfassung des Ticket-Inhalts in der Log-Kanal-Nachricht.
Über den Knopf unter der Nachricht gelangst du entweder zu einer modmail.net-Webseite (falls aktiviert), auf der die Logs in einem formatierten Web-Layout angezeigt werden, oder zu einer Textdatei,
die du herunterladen kannst.

## Fertig {#done}

Du hast das Ende des Guides erreicht und hast hoffentlich jetzt einen guten Überblick darüber, wie das Modmail-System vom SCNX Support-Bot funktioniert und wie du es nutzen kannst.

Wenn du noch Fragen hast oder etwas unklar ist, frage gerne die verantwortliche Person auf deinem Server oder erstelle ein Ticket auf unserem [Discord-Server](https://scootk.it/dc-de) - wir helfen dir gerne weiter!
