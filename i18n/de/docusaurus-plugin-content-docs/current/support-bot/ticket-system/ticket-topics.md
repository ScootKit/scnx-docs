---
sidebar_position: 4
title: "Ticket-System-Themen: Befehle und Einstellungen"
description: Kategorisiere Discord-Support-Tickets mit Themen, setze Limits pro Thema, verlange Formulare, passe Knöpfe an und leite Tickets an bestimmte Teams weiter.
sidebar_label: "Ticket-Themen"
---

# Ticket-Themen

## Funktionen {#features}

- Erstelle verschiedene Ticket-Themen, um unterschiedliche Anfragen besser zu kategorisieren.
- Übertrage ein Ticket in eine andere Kategorie, falls der Nutzer die falsche gewählt haben sollte.
- Überschreibe allgemein festgelegte Einstellungen wie Ticket-Rollen, Kategorie für neue Tickets, Ticket-Nachricht und vieles mehr für jedes einzelne Ticket-Thema.
- Ändere das Format des Kanalnamens, um beispielsweise mit unterschiedlichen Emojis die Ticket-Themen auf den ersten Blick zu erkennen.
- Lege fest, ob Nutzer vor der Erstellung des jeweiligen Ticket-Themas ein konfiguriertes [Formular](/de/docs/support-bot/general/forms) ausfüllen müssen.

## Einrichtung {#setup}

_Falls du (bestimmte) Einstellungen überschreiben möchtest:_

- _Erstelle eine Kategorie für neue Tickets auf deinem Discord-Server._
- _Erstelle entsprechende Rollen für Teammitglieder auf deinem Discord-Server, welche Zugriff auf Tickets erhalten sollen._
- _Erstelle einen privaten Textkanal auf deinem Discord-Server, welchen du als Log-Kanal setzen willst._

<br/>

- Besuche die Seite [Ticket-Themen](https://scnx.app/glink?page=support-system/ticket-system/ticket-topics) in deinem Dashboard.
- [Konfiguriere](#main-configuration) verfügbare Optionen.
- Erstelle ein neues Ticket-Thema, indem du auf den Knopf "Ticket-Thema hinzufügen" klickst.
- [Konfiguriere](#manage-ticket-topics) verfügbare Optionen für das entsprechende Ticket-Thema.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl             | Beschreibung                                                                                                                                                                                                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/ticket transfer` | Verschiebt ein Ticket in das ausgewählte Thema.<br/><small><details><summary>Voraussetzung</summary><blockquote>_Nur verfügbar, wenn "Teammitglieder können Tickets auf ein anderes Thema übertragen" [aktiviert](#main-configuration) ist._</blockquote></details></small> |

## Konfiguration {#configuration}

### Hauptkonfiguration {#main-configuration}

| Feld                                                                   | Beschreibung                                                                                                                                       |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ticket-Themen aktivieren                                               | Schaltet die Themen ein. Starte deinen Support-Bot nach einer Änderung neu.                                                                        |
| Teammitglieder können Tickets auf ein anderes Thema übertragen         | Fügt `/ticket transfer` hinzu. Der Befehl ändert das Thema und kann den Kanal in eine andere Kategorie verschieben.                                |
| Ticket-Verschiebungsknopf anzeigen?                                    | Zeigt einen Verschiebe-Knopf unter der Ticket-Nachricht. Mitglieder sehen ihn auch, können ihn aber nicht nutzen. Nur mit aktivem Übertragen.      |
| Zugewiesenes Team-Mitglied entfernen, wenn ein Ticket verschoben wird? | Entfernt beim Übertragen die Zuweisung und sendet eine neue Claiming-Benachrichtigung mit den Rollen des neuen Themas. Nur mit aktivem Übertragen. |
| Inhalt des Verschiebe-Knopfes                                          | Inhalt des Knopfes. Nur mit aktivem Verschiebungsknopf.                                                                                            |

### Ticket-Themen verwalten {#manage-ticket-topics}

Jedes Thema braucht einen Namen und eine Beschreibung. Manche Felder erscheinen nur, wenn die zugehörige Funktion aktiv ist.

| Feld                                                                                          | Beschreibung                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Thema-Name                                                                                    | Wird Mitgliedern angezeigt.                                                                                                                                                                                                      |
| Thema-Beschreibung                                                                            | Wird Mitgliedern angezeigt.                                                                                                                                                                                                      |
| Thema-Emoji                                                                                   | Wird beim Thema angezeigt.                                                                                                                                                                                                       |
| Kategorie                                                                                     | Hier werden neue Tickets dieses Themas erstellt.                                                                                                                                                                                 |
| Anzahl der Tickets beschränken, die ein Nutzer gleichzeitig in diesem Thema offen haben kann? | Begrenzt offene Tickets pro Mitglied in diesem Thema. Gilt nur, solange "Insgesamt nur ein Ticket pro Nutzer erlauben" in den [Haupteinstellungen](/de/docs/support-bot/ticket-system/configuration#main-configuration) aus ist. |
| Limit gleichzeitig offener Tickets                                                            | Die Anzahl für das Limit oben.                                                                                                                                                                                                   |
| User können Tickets mit diesem Thema öffnen                                                   | Wenn aus, können Mitglieder das Thema nicht wählen.                                                                                                                                                                              |
| Dienen als FAQ-Eingabe                                                                        | Mitglieder erhalten die eingestellte Nachricht, es wird kein Ticket erstellt.                                                                                                                                                    |
| KI-Torwächter für dieses Thema                                                                | Lege fest, ob der [KI-Gatekeeper](/de/docs/support-bot/ai-faq/pre-ticket-gatekeeper) dieses Thema prüft.                                                                                                                         |
| Knopffarbe in der Öffnungsnachricht                                                           | Farbe des Knopfes in der Öffnungsnachricht.                                                                                                                                                                                      |
| Ticket-Nachricht / FAQ Nachricht                                                              | Die Nachricht im neuen Ticket bzw. die FAQ-Antwort.                                                                                                                                                                              |
| Bestätigungsnachricht bei Ticketöffnung                                                       | Sieht das Mitglied, nachdem das Ticket erstellt wurde.                                                                                                                                                                           |
| Notwendige Rollen zum Öffnen des Tickets                                                      | Nur Mitglieder mit einer der "Benötigten Rollen" können in diesem Thema ein Ticket öffnen.                                                                                                                                       |
| Fehlermeldung, wenn die Rollen nicht vorhanden sind                                           | Sehen Mitglieder ohne passende Rolle.                                                                                                                                                                                            |
| Absendung eines Formulars vor Öffnen verlangen                                                | Mitglieder füllen zuerst ein [Formular](/de/docs/support-bot/general/forms) aus. Wähle es unter "Formular, das ausgefüllt werden muss".                                                                                          |
| Übertragungsnachricht senden                                                                  | Sendet die "Übertragungsnachricht", wenn ein Ticket in dieses Thema verschoben wird.                                                                                                                                             |
| Eskalationsziel                                                                               | Thema, das bei einer [Eskalation](/de/docs/support-bot/general/escalation) genutzt wird.                                                                                                                                         |
| Unterstützungsrolle                                                                           | Rolle, die erwähnt wird, wenn dein Team [Unterstützung](/de/docs/support-bot/general/escalation) anfordert.                                                                                                                      |
| Teammitglieder-Rollen überschreiben                                                           | Nur diese Rollen gelten für das Thema als Team. Leer bedeutet: deine [eingestellten Teammitglieder-Rollen](/de/docs/support-bot/ticket-system/configuration#main-configuration).                                                 |
| Priorität in der Warteschlange                                                                | Reihenfolge dieses Themas in der [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue).                                                                                                                              |
| Log-Channel überschreiben                                                                     | Eigener Log-Kanal für dieses Thema.                                                                                                                                                                                              |
| Ticket Kanalname überschreiben?                                                               | Eigenes "Ticket-Kanalname-Format" für dieses Thema.                                                                                                                                                                              |

## Themen archivieren und löschen {#delete-topics}

Mitglieder können archivierte Themen nicht sehen. Du kannst ein archiviertes Thema jederzeit wiederherstellen oder [endgültig löschen](/de/docs/support-bot/general/ticket-deletion#delete-topics). Tickets aus einem gelöschten Thema bleiben erhalten.

## Häufige Probleme {#common-problems}

- **Ein Thema wird nicht angezeigt:** Es braucht Namen und Beschreibung, "User können Tickets mit diesem Thema öffnen" muss aktiv sein, und die Öffnungsnachricht kann auf bestimmte Themen beschränkt sein. Speichere und lade deinen Bot neu.
- **Es erscheinen gar keine Themen:** Starte deinen Support-Bot neu, nachdem du die Themen aktiviert hast.
- **`/ticket transfer` fehlt:** Aktiviere das Übertragen in der Hauptkonfiguration und lade deinen Bot neu.
