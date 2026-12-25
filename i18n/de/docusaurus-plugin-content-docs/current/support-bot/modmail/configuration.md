---
sidebar_position: 3
title: "Modmail-Konfiguration: Tickets, Schließen, Erinnerungen"
description: "Alle Modmail-Einstellungen: Ticket-Kanäle, Öffnungsnachrichten, Schließen und Gründe, automatisches Schließen, Erinnerungen, Nachrichtenformate, Statistik-Kanäle."
sidebar_label: "Konfiguration"
---

# Konfiguration

Du findest diese Einstellungen im Dashboard unter [Modmail-Konfiguration](https://scnx.app/de/glink?page=support-system/modmail/configuration). Speichere und lade den Bot neu, damit er deine Änderungen übernimmt.

## Hauptkonfiguration {#main-configuration}

### Funktionen {#main-configuration-features}

- Aktiviere oder deaktiviere Modmail für deinen Discord-Server.
- Wähle Ticket-Kategorie, Log-Kanal und wer Tickets sehen darf.
- Lege fest, welche Nachrichten deines Teams beim Nutzer ankommen.
- Erhalte nach dem Schließen eine KI-Zusammenfassung.

### Einrichtung {#main-configuration-setup}

- Lege auf deinem Server eine Kategorie für neue Tickets und einen privaten Textkanal für Ticket-Logs an.
- Lege die Rollen an, die Zugriff auf Tickets bekommen sollen.
- Öffne den Abschnitt [Hauptkonfiguration](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=main) im Dashboard.
- <a href="#main-configuration-configuration">Konfiguriere</a> die Optionen.

### Befehle {#main-configuration-commands}

<SlashCommandExplanation />

Die folgenden Befehle beginnen mit `/modmail`. Schaltest du "/modmail als Befehlsprefix hinzufügen?" aus, heißen sie `/new-thread`, `/close` und so weiter.

| Befehl                                           | Beschreibung                                                                                  |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `/modmail new-thread user:<User> [topic:<Text>]` | Öffnet im Namen eines Mitglieds ein Ticket.                                                   |
| `/modmail close`                                 | Schließt das Ticket im aktuellen Kanal. Siehe <a href="#ticket-closing">Ticketschließung</a>. |
| `/modmail form`                                  | Sendet ein [Formular](/de/docs/support-bot/general/forms) ins Ticket.                         |

Alle Befehle für dein Team im Ticket stehen in [Modmail 101](/de/docs/support-bot/modmail/basics).

### Konfiguration {#main-configuration-configuration}

| Feld                                                                       | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Modmail-Funktion aktivieren?                                               | Schaltet Modmail für deinen Server ein oder aus.                                                                                                                                                                                                                                                                                                                                                                    |
| Kategorie für neue Tickets                                                 | Hier entstehen neue Ticket-Kanäle. Pro [Ticket-Thema](/de/docs/support-bot/modmail/ticket-topics) überschreibbar.                                                                                                                                                                                                                                                                                                   |
| Standardmäßige Ticket-Zugriffsrechte                                       | Wer neue Tickets sieht: **Zugriffsrechte mit der Kategorie synchronisieren**, **Ausgewählte Rollen** oder **Nur Nutzer mit ADMINISTRATOR-Berechtigung**. Pro [Ticket-Thema](/de/docs/support-bot/modmail/ticket-topics) überschreibbar.                                                                                                                                                                             |
| Rollen mit standardmäßigem Ticketzugriff                                   | _Nur bei "Ausgewählte Rollen"._ Diese Rollen bekommen Zugriff auf neue Tickets. Pro [Ticket-Thema](/de/docs/support-bot/modmail/ticket-topics) überschreibbar.                                                                                                                                                                                                                                                      |
| Log-Kanal                                                                  | Hier werden geschlossene Tickets und weitere Support-Meldungen protokolliert. Pro [Ticket-Thema](/de/docs/support-bot/modmail/ticket-topics) überschreibbar.                                                                                                                                                                                                                                                        |
| Ticket-Willkommens-Nachricht                                               | Bekommt der Nutzer, wenn ein neues Ticket geöffnet wird. Pro [Ticket-Thema](/de/docs/support-bot/modmail/ticket-topics) überschreibbar.                                                                                                                                                                                                                                                                             |
| Teammitgliedern geöffnete Willkommensnachricht                             | Wird gesendet, wenn dein Team mit `/modmail new-thread` ein Ticket öffnet.                                                                                                                                                                                                                                                                                                                                          |
| Ticket-Schließungs-Nachricht                                               | Bekommt der Nutzer, wenn dein Team sein Ticket schließt.                                                                                                                                                                                                                                                                                                                                                            |
| Neuer-Thread-Ping                                                          | Wer bei einem neuen Ticket gepingt wird: **Kein Ping**, **@here**, **@everyone** oder **Custom Rollen**.                                                                                                                                                                                                                                                                                                            |
| Rollen, welche bei einem neuen Ticket gepingt werden                       | _Nur bei "Custom Rollen"._                                                                                                                                                                                                                                                                                                                                                                                          |
| Erlaube deinen Teammitgliedern, ihre Nachrichten gegenseitig zu bearbeiten | Teammitglieder können Antworten anderer bearbeiten oder löschen.                                                                                                                                                                                                                                                                                                                                                    |
| Ticketnachricht anheften?                                                  | Pinnt die erste Nachricht im neuen Ticket-Kanal (standardmäßig an). Der Bot braucht dafür die Berechtigung **Nachrichten anpinnen**.                                                                                                                                                                                                                                                                                                                                                 |
| Antworten nur mit einem Präfix senden (Notizen standardmäßig)              | Nachrichten im Ticket bleiben interne Notizen, außer sie beginnen mit einem deiner Antwortpräfixe. Snippets (`!!`) und anonyme Antworten (`!ar`) werden weiterhin gesendet.                                                                                                                                                                                                                                         |
| Antwortpräfixe                                                             | _Nur mit der Option darüber._ Zum Beispiel `!r ` oder `+`.                                                                                                                                                                                                                                                                                                                                                          |
| Interne Notizen speichern                                                  | Speichert Team-Nachrichten, die nicht an den Nutzer gehen, als interne Notizen (standardmäßig an).                                                                                                                                                                                                                                                                                                                  |
| Notizen in Transkripte aufnehmen                                           | Zeigt Notizen in der Team-Version der Ticket-Logs. Nutzer sehen sie nie.                                                                                                                                                                                                                                                                                                                                            |
| Ticket-Bearbeitung deaktivieren (/ Wartungsmodus)                          | DMs werden nicht verarbeitet und mit deiner Ablehnungs-Nachricht beantwortet. Weder Nutzer noch Team können Tickets öffnen oder beantworten.                                                                                                                                                                                                                                                                        |
| Nachricht-Ablehnungs-Nachricht                                             | _Nur mit der Option darüber._                                                                                                                                                                                                                                                                                                                                                                                       |
| Nutzern, die nicht auf deinem Discord sind, erlauben, dem Bot zu schreiben | Auch Personen, die nicht Mitglied sind, können Tickets öffnen.                                                                                                                                                                                                                                                                                                                                                      |
| KI-Zusammenfassung von Ticket-Transkripten                                 | Nach dem Schließen wird eine KI-Zusammenfassung in den Log-Kanal gesendet.<br/><small><details><summary>Hinweis</summary><blockquote>_Dafür wird [KI-Guthaben](https://faq.scnx.app/ki-auf-scnx/) deines Servers verbraucht und bestimmte Daten werden mit "modmail.net" (ein SCNX-Produkt) geteilt. Unsere Datenschutzerklärung findest du [hier](https://scootk.it/scnx-privacy)._</blockquote></details></small> |
| Teammitgliedern erlauben, Tickets umzubenennen?                            | Schaltet `/modmail rename` frei. Nach einer manuellen Umbenennung benennt der Bot das Ticket beim Weiterleiten nicht mehr um, auch wenn das in den [Ticket-Themen](/de/docs/support-bot/modmail/ticket-topics) aktiv ist.                                                                                                                                                                                           |
| /modmail als Befehlsprefix hinzufügen?                                     | Standardmäßig an: Die Befehle heißen `/modmail close` und so weiter, getrennt von den `/ticket`-Befehlen.                                                                                                                                                                                                                                                                                                           |

## Ticketöffnungsnachricht {#ticket-open-messages}

### Funktionen {#ticket-open-messages-features}

- Poste eine Nachricht mit Button in einen Kanal, damit Mitglieder mit einem Klick ein Modmail-Ticket starten.
- Poste mehrere davon in verschiedene Kanäle, jede mit eigenen [Ticket-Themen](/de/docs/support-bot/modmail/ticket-topics).

### Einrichtung {#ticket-open-messages-setup}

- Öffne den Abschnitt [Nachrichten öffnen](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=modmail-info) im Dashboard.
- Füge eine neue Nachricht hinzu und <a href="#ticket-open-messages-configuration">konfiguriere</a> sie.

### Konfiguration {#ticket-open-messages-configuration}

| Feld                                                     | Beschreibung                                                                                          |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Kanal, in welchen die Nachricht verschickt werden sollen | Hier postet der Bot deine Nachricht.                                                                  |
| Nachricht                                                | Erstellst du im [Nachrichten-Editor](/de/docs/scnx/guilds/message-editor).                            |
| Nur bestimmte Ticket-Themen anzeigen?                    | Beschränkt die Nachricht auf ausgewählte [Ticket-Themen](/de/docs/support-bot/modmail/ticket-topics). |
| Knopf-Beschriftung                                       | Text des Buttons. Verfügbar, wenn du alle Themen oder genau eines anzeigst.                           |

## Ticketschließung {#ticket-closing}

### Funktionen {#ticket-closing-features}

- Lass Nutzer ihre Tickets selbst schließen.
- Verlange oder erlaube Schließungsgründe, auch mit eigener Vorschlagsliste.
- Schließe Tickets leise, ohne den Nutzer zu benachrichtigen.
- Lösche den Ticket-Kanal nach dem Schließen oder archiviere ihn und erlaube erneutes Öffnen oder späteres Löschen.
- Sende dem Nutzer nach dem Schließen das Ticket-Log.

### Einrichtung {#ticket-closing-setup}

- Öffne den Abschnitt [Ticketschließung](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=ticket-close) im Dashboard.
- <a href="#ticket-closing-configuration">Konfiguriere</a> die Optionen.

### Befehle {#ticket-closing-commands}

<SlashCommandExplanation />

| Befehl                                                    | Beschreibung                                                                                                                                  |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `/modmail close [close-reason:<Text>] [silent:<Boolean>]` | Schließt das aktuelle Ticket. `close-reason` und `silent` gibt es nur, wenn du sie <a href="#ticket-closing-configuration">hier</a> erlaubst. |

Geplantes Schließen und Schließanfragen gibt es nur im [Ticket-System](/de/docs/support-bot/ticket-system/configuration#ticket-closing).

### Konfiguration {#ticket-closing-configuration}

| Feld                                                                     | Beschreibung                                                                                                                       |
| ------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Erlaube Nutzern das Ticket zu schließen                                  | Nutzer können ihr Ticket mit `!close` oder dem Button unter der Willkommensnachricht schließen.                                    |
| Logs an Nutzer nach Ticket-Schließung senden                             | Hängt das Ticket-Log an die Schließnachricht an, die der Nutzer bekommt.                                                           |
| Erlaube Teammitgliedern beim Schließen von Tickets einen Grund anzugeben | Ergänzt die Option `close-reason`.                                                                                                 |
| Erzwinge einen Schließungs-Grund                                         | _Nur mit Schließungsgründen._ Ein Grund ist Pflicht.                                                                               |
| Teammitglieder können eigene Schließungsgründe angeben                   | _Nur mit Schließungsgründen._ Das Team kann neben deiner Liste eigene Gründe tippen.                                               |
| Schließungsgründe                                                        | _Nur mit Schließungsgründen._ Vorschläge im Schließbefehl.                                                                         |
| Teammitgliedern erlauben, Tickets leise zu schließen                     | Ergänzt die Option `silent`: Der Nutzer bekommt keine Schließnachricht.                                                            |
| Ticket-Kanal nach Schließung löschen                                     | Löscht den Kanal nach dem Schließen. Schalte es aus, um Kanäle zu behalten oder zu archivieren.                                    |
| Kategorie für archivierte Tickets                                        | _Nur wenn "Ticket-Kanal nach Schließung löschen" aus ist._ Geschlossene Kanäle werden hierher verschoben.                          |
| Archivierungs-Nachricht                                                  | _Nur wenn "Ticket-Kanal nach Schließung löschen" aus ist._ Wird nach dem Archivieren im Kanal gepostet.                            |
| Erneutes Öffnen aktivieren?                                              | _Nur wenn "Ticket-Kanal nach Schließung löschen" aus ist._ Ergänzt unter der Schließnachricht einen Button zum erneuten Öffnen.    |
| Löschung erlauben?                                                       | _Nur wenn "Ticket-Kanal nach Schließung löschen" aus ist._ Ergänzt unter der Schließnachricht einen Button zum Löschen des Kanals. |

## Zusätzliche Ticketmitglieder {#additional-ticket-members}

<a id="additional-ticket-members-features"></a>
<a id="additional-ticket-members-setup"></a>
<a id="additional-ticket-members-commands"></a>
<a id="additional-ticket-members-configuration"></a>

Ein Modmail-Ticket gehört zu einem Nutzer. Weitere Personen hinzufügen kannst du nur im [Ticket-System](/de/docs/support-bot/ticket-system/configuration#additional-ticket-members).

## Automatisches Ticket-Schließen {#auto-close-tickets}

### Funktionen {#auto-close-tickets-features}

- Schließe Tickets automatisch, wenn der Nutzer länger nicht antwortet.
- Warne ihn vorher.
- Schließe Tickets, wenn der Nutzer deinen Server verlässt.

### Einrichtung {#auto-close-tickets-setup}

- Öffne den Abschnitt [Automatisches Ticket-Schließen](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=auto-close) im Dashboard.
- <a href="#auto-close-tickets-configuration">Konfiguriere</a> die Optionen.

### Konfiguration {#auto-close-tickets-configuration}

| Feld                                                                  | Beschreibung                                                                                                       |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Ticket automatisch schließen, wenn ein Nutzer den Server verlässt     | Schließt das Ticket, wenn der Nutzer den Server verlässt.                                                          |
| Inaktive Tickets automatisch schließen                                | Schließt Tickets, wenn der Nutzer inaktiv ist.                                                                     |
| Team darf das automatische Schließen für einzelne Tickets ausschalten | Ergänzt `/modmail autoclose`, zum Beispiel für längere Anliegen.                                                   |
| Automatische-Schließungs-Nachricht                                    | Wird gesendet, wenn ein Ticket wegen Inaktivität geschlossen wird.                                                 |
| Zeitfenster für das automatische Schließen von Tickets                | Wie lange der Nutzer inaktiv sein muss, im SCNX-[Dauer-Format](/de/docs/custom-bot/additional-features#durations). |
| Nutzer vor automatischen Schließen benachrichtigen                    | Sendet vorher eine Warnung.                                                                                        |
| Benachrichtigungs-Nachricht                                           | Die Warnung. Unterstützt `%autoCloseRelative%`, `%autoCloseTimestamp%`, `%autoCloseTime%` und `%autoCloseDate%`.   |
| Benachrichtigungs-Zeitraum                                            | Wann die Warnung verschickt wird, im SCNX-[Dauer-Format](/de/docs/custom-bot/additional-features#durations).       |

## Ticketerinnerungen {#ticket-reminders}

### Funktionen {#ticket-reminders-features}

- Erinnere das zuständige Teammitglied an ein Ticket, das auf Antwort wartet.
- Pinge erneut, wenn ein neues Ticket noch keine Antwort vom Team hat.
- Die Erinnerungen erscheinen im Ticket-Kanal.

### Einrichtung {#ticket-reminders-setup}

- Öffne den Abschnitt [Ticketerinnerungen](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=ticket-reminders) im Dashboard.
- <a href="#ticket-reminders-configuration">Konfiguriere</a> die Optionen.

### Konfiguration {#ticket-reminders-configuration}

| Feld                                                                                    | Beschreibung                                                                                                                                            |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Letztes (oder zugewiesenes) Teammitglied erinnern?                                      | Erinnert das zugewiesene oder zuletzt antwortende Teammitglied.                                                                                         |
| Letztes Teammitglied Erinnerungszeitraum                                                | Nach welcher Zeit erinnert wird.                                                                                                                        |
| Erinnerungsnachricht für das letzte Teammitglied                                        | Text dieser Erinnerung.                                                                                                                                 |
| Erneut erwähnen, wenn ein Ticket noch keine Antwort von einem Teammitglied erhalten hat | Erinnert an Tickets, auf die noch niemand geantwortet hat.                                                                                              |
| Zeitraum vor Erinnerung aufgrund eines nicht zugewiesenen Tickets                       | Nach welcher Zeit diese Erinnerung kommt.                                                                                                               |
| Unzugewiesene Ticketerinnerungsnachricht                                                | Text dieser Erinnerung.                                                                                                                                 |
| Erinnerungen nur während Öffnungszeiten verschicken?                                    | Verschiebt Erinnerungen bis zum Beginn deiner [Öffnungszeiten](/de/docs/support-bot/general/opening-hours). Dafür müssen Öffnungszeiten aktiviert sein. |

## Ticket-Pausierung {#ticket-hold}

<a id="ticket-hold-features"></a>
<a id="ticket-hold-setup"></a>
<a id="ticket-hold-commands"></a>
<a id="ticket-hold-configuration"></a>

Modmail hat keinen Pausieren-Befehl. Tickets pausieren kannst du nur im [Ticket-System](/de/docs/support-bot/ticket-system/configuration#ticket-hold). Damit ein Modmail-Ticket offen bleibt, während ihr daran arbeitet, nutze `/modmail autoclose`.

## Erweiterte Nachrichten-Konfiguration {#advanced-message-configuration}

### Funktionen {#advanced-message-configuration-features}

- Lege fest, wie Kanalnamen und Ticket-IDs aussehen.
- Ändere, wie weitergeleitete Nachrichten im Kanal und in den DMs aussehen.
- Leite Tipp-Anzeigen weiter und zeige vergangene Tickets.

### Einrichtung {#advanced-message-configuration-setup}

- Öffne den Abschnitt [Erweiterte Nachrichtenkonfiguration](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=advanced-messaging) im Dashboard.
- <a href="#advanced-message-configuration-configuration">Konfiguriere</a> die Optionen.

### Konfiguration {#advanced-message-configuration-configuration}

| Feld                                                             | Beschreibung                                                                                                                                    |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Weiterleiten des Schreibens des Nutzers ans Team                 | Zeigt im Ticket-Kanal, dass der Nutzer schreibt.                                                                                                |
| Vergangene Tickets & -Knopf in Ticket-Öffnungsnachricht anzeigen | Zeigt in neuen Tickets die früheren Tickets des Nutzers und einen Button dazu.                                                                  |
| Weiterleiten des Schreibens des Teams an den Nutzer              | Zeigt in den DMs des Nutzers, dass dein Team schreibt.                                                                                          |
| Nachricht-Erhalten-Reaktion                                      | Wird an die Nachricht des Nutzers gehängt, sobald sie ankommt.                                                                                  |
| Nachricht eines Teammitglieds an einen Nutzer                    | Format einer Antwort in der DM.                                                                                                                 |
| Anonyme Nachricht eines Teammitglieds an einen Nutzer            | Dasselbe für anonyme Antworten.                                                                                                                 |
| Nachricht eines Teammitglieds, angezeigt im Ticket-Kanal         | Wie eine Antwort im Kanal erscheint.                                                                                                            |
| Anonyme Nachricht eines Teammitglieds, angezeigt im Ticket-Kanal | Dasselbe für anonyme Antworten.                                                                                                                 |
| Nutzer-Antwort auf ein Ticket                                    | Wie Nachrichten des Nutzers im Kanal erscheinen.                                                                                                |
| User-Antwort zu einem Ticket (editiert)                          | Wird genutzt, wenn der Nutzer eine Nachricht bearbeitet.                                                                                        |
| User-Antwort auf ein Ticket (gelöscht)                           | Wird genutzt, wenn der Nutzer eine Nachricht löscht.                                                                                            |
| Ticket-Kanalname-Format                                          | Name neuer Ticket-Kanäle. Pro [Ticket-Thema](/de/docs/support-bot/modmail/ticket-topics) überschreibbar.                                        |
| Ticket ID Generator                                              | Die ID im Kanalnamen: fortlaufende Zahl, Zufallszahl oder UUID.                                                                                 |
| Zusammenfassungsnachricht                                        | _Nur mit aktiviertem [Zusammenfassungsbefehl](/de/docs/support-bot/general/bot-configuration#staff-commands)._ Aussehen von `/modmail summary`. |

## Statistik-Kanäle {#statistics-channels}

### Funktionen {#statistics-channels-features}

- Zeige Modmail-Statistiken in Kanalnamen.
- Füge pro Statistik einen Eintrag hinzu und passe den Namen an.

### Einrichtung {#statistics-channels-setup}

- Lege mindestens einen Sprachkanal für Statistiken an.
- Öffne den Abschnitt [Statistik-Kanäle](https://scnx.app/de/glink?page=support-system/modmail/configuration?show=stats-channel) im Dashboard.
- Füge einen Statistik-Kanal hinzu und <a href="#statistics-channels-configuration">konfiguriere</a> ihn.

### Konfiguration {#statistics-channels-configuration}

| Feld                                                     | Beschreibung                                                                            |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Kanal                                                    | Der Sprachkanal, der die Statistik zeigt.                                               |
| Nur Tickets mit bestimmten Ticket-Themen berücksichtigen | Zählt nur die ausgewählten [Ticket-Themen](/de/docs/support-bot/modmail/ticket-topics). |
| Name des Kanales                                         | Der Kanalname inklusive Statistik-Platzhaltern.                                         |

## Eskalation und Hilfe {#escalation}

Hier schaltest du auch `/modmail escalate` und `/modmail assistance` frei und legst Standard-Thema, Standard-Rolle und Nachrichten fest. Siehe [Eskalation](/de/docs/support-bot/general/escalation).
