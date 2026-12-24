---
sidebar_position: 5.65
title: "Flows für Bot-Module"
description: "Lass Flows auf die eingebauten Module deines Bots reagieren und sie steuern, etwa Levels, Tickets, Moderation oder die saisonalen Events. Welche Module unterstützt werden, was du bauen kannst und was im Dezember neu ist."
sidebar_label: "Bot-Module"
---

# Flows für Bot-Module

:::note Braucht die Beta-Version deines Bots
Die Flow-Unterstützung für Zahlenraten, Wichteln, das Halloween-Event, die winterlichen Feiertage und die Team-Ziele ist noch nicht in der stabilen Bot-Version. Stelle deinen Bot auf die [Public Beta](/docs/scnx/guilds/bots#beta) um, um sie zu nutzen.
:::

Flows reagieren nicht nur auf Discord-Ereignisse. Sie können auch auf die eingebauten Module deines Bots reagieren und sie steuern. Du kannst den Gewinner eines Zahlenspiels mit einer Rolle belohnen, einem Mitglied danken, wenn ein Boss-Kampf gewonnen ist, oder einen Wochenbericht in deinen eigenen Worten posten, alles im Flow-Editor.

## So funktioniert es {#how-it-works}

In der Auswahl für Schritte und Auslöser erscheint jedes Modul mit Flow-Unterstützung unter einer eigenen Kategorie, die wie das Modul heißt. Jedes Modul bietet bis zu drei Arten von Bausteinen:

- **Auslöser** starten einen Flow, wenn im Modul etwas passiert, zum Beispiel **Spiel gewonnen** bei Zahlenraten.
- **Lese-Schritte** schlagen etwas nach und geben das Ergebnis an die nächsten Schritte weiter, zum Beispiel **Spiel abrufen** oder **Rangliste auflisten**. Sie ändern nie etwas.
- **Aktions-Schritte** ändern etwas im Modul, zum Beispiel **Spiel starten** oder **Süßigkeiten geben**.

Das Modul muss auf deinem Server aktiviert sein, damit seine Schritte funktionieren. Ein Schritt auf einem ausgeschalteten Modul schlägt mit dem Fehler **Modul deaktiviert** (`MODULE_DISABLED`, siehe [Werttypen](./value-types.md)) fehl, den du mit **Versuchen** abfangen kannst, und die Flow-Prüfung zeigt eine Warnung am Schritt oder Auslöser. Lese-Schritte schlagen genauso fehl, auch in Testläufen. Testläufe ändern bei Aktions-Schritten nichts.

## Unterstützte Module {#modules}

Diese Module haben Auslöser und Schritte. Auf den Referenzseiten findest du die genauen Eingaben, Ausgaben und Grenzen jedes Auslösers und Schritts.

| Modul                 | Was du bauen kannst                                                                                                                                                          | Referenz                                                                                                                                                                      |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Aktivitäts-Streaks    | Reagiere auf Streaks, die wachsen, abbrechen oder einen Meilenstein erreichen; füge Streaks hinzu, entferne, stelle wieder her oder setze sie zurück und lies die Rangliste. | [Auslöser](./reference/triggers/builtin-modules/bot-module-activity-streak.md), [Schritte](./reference/actions/builtin-modules/bot-module-activity-streak.md)                 |
| Admin-Tools           | Ändere Mitgliederrollen, auch zeitlich begrenzte, und reagiere, wenn eine Rollenänderung geplant oder fällig ist.                                                            | [Auslöser](./reference/triggers/builtin-modules/bot-module-admin-tools.md), [Schritte](./reference/actions/builtin-modules/bot-module-admin-tools.md)                         |
| AFK-System            | Reagiere, wenn Mitglieder AFK gehen oder zurückkommen; setze, entferne und rufe den AFK-Status ab.                                                                           | [Auslöser](./reference/triggers/builtin-modules/bot-module-afk-system.md), [Schritte](./reference/actions/builtin-modules/bot-module-afk-system.md)                           |
| Anti-Nuke             | Reagiere auf erkannte Nuke-Versuche, lies Ereignisse und Whitelist und mache ein Nuke-Ereignis rückgängig.                                                                   | [Auslöser](./reference/triggers/builtin-modules/bot-module-anti-nuke.md), [Schritte](./reference/actions/builtin-modules/bot-module-anti-nuke.md)                             |
| Bewerbungen           | Reagiere auf eingereichte, angenommene und abgelehnte Bewerbungen; entscheide sie, poste Panels und rufe Bewerbungen ab.                                                     | [Auslöser](./reference/triggers/builtin-modules/bot-module-applications.md), [Schritte](./reference/actions/builtin-modules/bot-module-applications.md)                       |
| Geburtstage           | Verkünde Geburtstage von heute oder bald; setze, entferne und rufe Geburtstage ab.                                                                                           | [Auslöser](./reference/triggers/builtin-modules/bot-module-birthday.md), [Schritte](./reference/actions/builtin-modules/bot-module-birthday.md)                               |
| Economy               | Reagiere auf Kontostandänderungen, Belohnungen, Raubüberfälle und Shop-Käufe; ändere Kontostände, übertrage Geld und verwalte den Shop.                                      | [Auslöser](./reference/triggers/builtin-modules/bot-module-economy-system.md), [Schritte](./reference/actions/builtin-modules/bot-module-economy-system.md)                   |
| Gewinnspiele          | Reagiere auf erstellte, beendete, neu ausgeloste und betretene Gewinnspiele; erstelle, beende und lose neu aus und verwalte Teilnahmen.                                      | [Auslöser](./reference/triggers/builtin-modules/bot-module-giveaways.md), [Schritte](./reference/actions/builtin-modules/bot-module-giveaways.md)                             |
| Zahlenraten           | Reagiere, wenn ein Zahlenspiel startet, gewonnen oder abgebrochen wird; starte und beende Spiele und lies die Rangliste.                                                     | [Auslöser](./reference/triggers/builtin-modules/bot-module-guess-the-number.md), [Schritte](./reference/actions/builtin-modules/bot-module-guess-the-number.md)               |
| Halloween-Event       | Reagiere auf Süßigkeiten, Kürbisse, Shop-Käufe und Boss-Kämpfe; gib oder zieh Süßigkeiten ab, wirf Kürbisse ab und kaufe Shop-Artikel.                                       | [Auslöser](./reference/triggers/builtin-modules/bot-module-halloween.md), [Schritte](./reference/actions/builtin-modules/bot-module-halloween.md)                             |
| Winterliche Feiertage | Reagiere auf tägliche Geschenke, Adventstürchen, Käufe und Boss-Kämpfe; gib oder zieh Event-Währung ab und öffne Adventstürchen.                                             | [Auslöser](./reference/triggers/builtin-modules/bot-module-holidays.md), [Schritte](./reference/actions/builtin-modules/bot-module-holidays.md)                               |
| Code-Jagd             | Reagiere, wenn Codes eingelöst werden oder eine Jagd abgeschlossen ist; erstelle Codes, löse sie ein und beende eine Jagd.                                                   | [Auslöser](./reference/triggers/builtin-modules/bot-module-hunt-the-code.md), [Schritte](./reference/actions/builtin-modules/bot-module-hunt-the-code.md)                     |
| Invite-Tracking       | Reagiere auf verfolgte Beitritte und Austritte; rufe ab, wer ein Mitglied eingeladen hat und wie viele Leute jemand eingeladen hat.                                          | [Auslöser](./reference/triggers/builtin-modules/bot-module-invite-tracking.md), [Schritte](./reference/actions/builtin-modules/bot-module-invite-tracking.md)                 |
| Levels                | Reagiere auf Level-Ups, XP-Gewinne und Zurücksetzungen; lies Profile und Rangliste, vergib oder ändere XP und Levels.                                                        | [Auslöser](./reference/triggers/builtin-modules/bot-module-levels.md), [Schritte](./reference/actions/builtin-modules/bot-module-levels.md)                                   |
| Moderation            | Reagiere auf Fälle, Raids, Lockdowns, Meldungen und Spam; verwarne, stumme, banne, isoliere und verwalte Fälle und Notizen.                                                  | [Auslöser](./reference/triggers/builtin-modules/bot-module-moderation.md), [Schritte](./reference/actions/builtin-modules/bot-module-moderation.md)                           |
| Partnerliste          | Reagiere, wenn Partner hinzugefügt oder entfernt werden; füge Partner hinzu, bearbeite, entferne und liste sie auf.                                                          | [Auslöser](./reference/triggers/builtin-modules/bot-module-partner-list.md), [Schritte](./reference/actions/builtin-modules/bot-module-partner-list.md)                       |
| Ping-Schutz           | Reagiere auf geschützte Pings und Strafen; lies Ping-Zahlen, pausiere den Schutz und lösche Ping-Daten.                                                                      | [Auslöser](./reference/triggers/builtin-modules/bot-module-ping-protection.md), [Schritte](./reference/actions/builtin-modules/bot-module-ping-protection.md)                 |
| Umfragen              | Reagiere auf erstellte, geschlossene und abgestimmte Umfragen; erstelle Menü-Umfragen, schließe Umfragen und lies Abstimmende.                                               | [Auslöser](./reference/triggers/builtin-modules/bot-module-polls.md), [Schritte](./reference/actions/builtin-modules/bot-module-polls.md)                                     |
| Erinnerungen          | Reagiere, wenn eine Erinnerung auslöst; erstelle, lösche und liste Erinnerungen auf.                                                                                         | [Auslöser](./reference/triggers/builtin-modules/bot-module-reminders.md), [Schritte](./reference/actions/builtin-modules/bot-module-reminders.md)                             |
| Team-Verwaltung       | Reagiere auf Verstöße, Beförderungen, Bewertungen, Dienstschichten und Statusanträge; erteile Verstöße, befördere, steuere Dienst und Aktivitätschecks.                      | [Auslöser](./reference/triggers/builtin-modules/bot-module-staff-management-system.md), [Schritte](./reference/actions/builtin-modules/bot-module-staff-management-system.md) |
| Starboard             | Reagiere, wenn Nachrichten ins Starboard kommen oder daraus entfernt werden; markiere Nachrichten, entferne sie und lies Einträge.                                           | [Auslöser](./reference/triggers/builtin-modules/bot-module-starboard.md), [Schritte](./reference/actions/builtin-modules/bot-module-starboard.md)                             |
| Vorschläge            | Reagiere auf neue und entschiedene Vorschläge; erstelle und entscheide Vorschläge und rufe sie ab.                                                                           | [Auslöser](./reference/triggers/builtin-modules/bot-module-suggestions.md), [Schritte](./reference/actions/builtin-modules/bot-module-suggestions.md)                         |
| Team-Ziele            | Gratuliere Mitgliedern, die ihr Wochenziel erreichen, poste Wochenberichte und lies oder ändere den Fortschritt.                                                             | [Auslöser](./reference/triggers/builtin-modules/bot-module-team-goals.md), [Schritte](./reference/actions/builtin-modules/bot-module-team-goals.md)                           |
| Temporäre Kanäle      | Reagiere, wenn temporäre Kanäle erstellt, archiviert oder gelöscht werden; rufe sie ab und füge Mitglieder hinzu oder entferne sie.                                          | [Auslöser](./reference/triggers/builtin-modules/bot-module-temp-channels.md), [Schritte](./reference/actions/builtin-modules/bot-module-temp-channels.md)                     |
| Tickets               | Reagiere auf erstellte und geschlossene Tickets; erstelle und schließe Tickets und rufe sie ab.                                                                              | [Auslöser](./reference/triggers/builtin-modules/bot-module-tickets.md), [Schritte](./reference/actions/builtin-modules/bot-module-tickets.md)                                 |
| Wochenaktivität       | Reagiere, wenn der Wochenlauf abgeschlossen ist; lies Wochenwerte und Rangliste und füge Punkte hinzu.                                                                       | [Auslöser](./reference/triggers/builtin-modules/bot-module-weekly-activity.md), [Schritte](./reference/actions/builtin-modules/bot-module-weekly-activity.md)                 |
| Wichteln              | Reagiere auf Anmeldung, Auslosung und Geschenke; melde Mitglieder an, starte, lose aus und brich eine Runde ab.                                                              | [Auslöser](./reference/triggers/builtin-modules/bot-module-wichteln.md), [Schritte](./reference/actions/builtin-modules/bot-module-wichteln.md)                               |

## Neu im Dezember {#new-in-december}

Im Dezember haben fünf weitere Module Auslöser und Schritte bekommen.

### Zahlenraten {#guess-the-number}

- **Einsatzideen:** belohne den Gewinner mit einer Rolle oder XP oder starte jeden Tag ein Spiel.
- **Auslöser:** [Spiel gestartet](./reference/triggers/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--game-started), [Spiel gewonnen](./reference/triggers/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--game-won) und [Spiel abgebrochen](./reference/triggers/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--game-cancelled).
- **Schritte:** Spiel abrufen, Spiele auflisten, Beendete Spiele auflisten, Zahlenraten-Werte abrufen, Rangliste auflisten, [Spiel starten](./reference/actions/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--start-game) und [Spiel beenden](./reference/actions/builtin-modules/bot-module-guess-the-number.md#bm-guess-the-number--end-game).
- **Gut zu wissen:** die geheime Zahl eines laufenden Spiels wird nie an einen Flow gegeben. Sie ist erst nach dem Ende des Spiels Teil des Ergebnisses.

### Wichteln {#secret-santa}

- **Einsatzideen:** begrüße Mitglieder, die dazukommen, kündige die Auslosung an und bedanke dich, wenn Geschenke ankommen.
- **Auslöser:** Wichteln-Anmeldung geöffnet, Wichteln-Mitglied angemeldet, Wichteln-Mitglied ausgetreten, Wichteln ausgelost, Wichteln-Runde abgebrochen, Wichteln-Runde beendet, Wichtel-Geschenk gesendet, Wichtel-Geschenk erhalten und Wichtel-Geschenknachricht gespeichert.
- **Schritte:** Wichteln-Runde abrufen, Wichteln-Teilnahme abrufen, Wichteln-Teilnehmer auflisten, Zum Wichteln anmelden, Aus dem Wichteln entfernen, Wichteln starten, Wichteln auslosen und Wichteln abbrechen.
- **Gut zu wissen:** wer wen beschenkt, Briefe und Geschenknachrichten sind für Flows nie verfügbar. Entfernen, Auslosen und Abbrechen zählen bei den [Flow-Limits](./limits-and-safety.md) als destruktive Schritte.

### Halloween-Event {#halloween-event}

- **Einsatzideen:** danke einem Mitglied, wenn ein Boss-Kampf gewonnen ist, belohne einen Kauf mit einer Rolle oder poste einen eigenen Kürbis-Drop nach Zeitplan.
- **Auslöser:** Süßigkeiten verdient, Süßigkeiten verloren, Süßes oder Saures eingelöst, Kürbis eingelöst, Halloween-Artikel gekauft, Halloween-Boss entschieden, Halloween-Saisonfinale und Süßigkeiten gestohlen.
- **Lese-Schritte:** Halloween-Status abrufen, Halloween-Spieler abrufen, Halloween-Bestenliste auflisten, Halloween-Shop-Artikel auflisten, Halloween-Käufe auflisten und Halloween-Boss abrufen.
- **Aktions-Schritte:** Süßigkeiten geben, Süßigkeiten abziehen, Süßigkeiten setzen, Süßigkeiten übertragen, Kürbis abwerfen, Halloween-Bestenliste aktualisieren, Halloween-Spieler zurücksetzen, Halloween-Shop-Artikel kaufen und Süßes oder Saures einlösen.

### Winterliche Feiertage {#winter-holidays}

- **Einsatzideen:** reagiere auf tägliche Geschenke und geöffnete Adventstürchen, belohne Event-Käufe oder gib Währung aus einem Befehl heraus.
- **Auslöser:** Event-Währung verdient, Event-Währung verloren, Tägliches Geschenk eingelöst, Geschenk eingelöst, Winter-Event-Artikel gekauft, Winter-Event-Boss entschieden, Winter-Event-Saisonfinale und Adventstürchen geöffnet.
- **Lese-Schritte:** Winter-Event-Status abrufen, Winter-Event-Spieler abrufen, Winter-Event-Bestenliste auflisten, Winter-Event-Shop-Artikel auflisten, Winter-Event-Käufe auflisten, Winter-Event-Boss abrufen und Adventsfortschritt abrufen.
- **Aktions-Schritte:** Event-Währung geben, Event-Währung abziehen, Event-Währung setzen, Event-Währung übertragen, Geschenk abwerfen, Winter-Event-Bestenliste aktualisieren, Winter-Event-Spieler zurücksetzen, Winter-Event-Shop-Artikel kaufen, Tägliches Geschenk einlösen und Adventstürchen öffnen.
- **Gut zu wissen:** Währung geben funktioniert in der Live-Phase vom 1. bis 26. Dezember. Währung abziehen, der Shop und Zurücksetzungen funktionieren auch in der Auslaufphase vom 27. Dezember bis 2. Januar.

### Team-Ziele {#staff-goals}

- **Einsatzideen:** gratuliere Mitgliedern, wenn sie ihr Ziel erreichen, oder poste einen eigenen Wochenbericht.
- **Auslöser:** [Ziel erreicht](./reference/triggers/builtin-modules/bot-module-team-goals.md#bm-team-goals--goal-reached) (der Wochenzähler eines Mitglieds überschreitet das Ziel) und [Wochenzusammenfassung abgeschlossen](./reference/triggers/builtin-modules/bot-module-team-goals.md#bm-team-goals--weekly-summary-completed) (wer es geschafft hat und wer nicht, auch wenn der Bot eine verpasste Woche nachholt).
- **Schritte:** Fortschritt eines Mitglieds abrufen, Status der Mitglieder auflisten, Verlauf eines Mitglieds abrufen, Fortschritt eines Mitglieds hinzufügen, Fortschritt eines Mitglieds entfernen und Zielfortschritt zurücksetzen.
- **Gut zu wissen:** **Zielfortschritt zurücksetzen** kann nicht rückgängig gemacht werden.

## Beispiel: den Gewinner bei Zahlenraten mit einer Rolle belohnen {#example}

Dieser Flow gibt dem Gewinner jedes Zahlenspiels eine Rolle.

1. Erstelle einen neuen Flow und wähle den Auslöser **Spiel gewonnen** in der Kategorie **Zahlenraten**.
2. Füge den Schritt **Mitglied nach ID abrufen** hinzu. Setze **Benutzer-ID** auf den Auslöser-Wert **Gewinner**. Der Auslöser liefert nur die ID des Gewinners, dieser Schritt macht daraus ein Server-Mitglied.
3. Füge den Schritt **Rolle zu Mitglied hinzufügen** hinzu. Setze **Mitglied** auf die Ausgabe **Mitglied** des vorherigen Schritts und **Rolle** auf die Rolle, die du vergeben willst.
4. Optional: füge vor dem Rollen-Schritt ein **Wenn** ein, das prüft, dass **Mitglied** nicht leer ist, zum Beispiel falls der Gewinner den Server inzwischen verlassen hat.
5. Speichere den Flow und schalte ihn ein. Das Modul Zahlenraten muss aktiviert sein.

Der Auslöser liefert dir außerdem die **Zahl**, die Anzahl der **Tipps** und **Siege des Gewinners**, damit du dem Gewinner in einer Nachricht danken oder die Rolle erst ab einer bestimmten Anzahl an Siegen vergeben kannst.

## Verwandte Seiten {#related}

- [Flows](./flows.md)
- [Auslöser](./triggers.md)
- [Limits und Sicherheit](./limits-and-safety.md)
- [Module](./modules.md)
- [SCNX-Dienste in Flows](./scnx-services.md)
