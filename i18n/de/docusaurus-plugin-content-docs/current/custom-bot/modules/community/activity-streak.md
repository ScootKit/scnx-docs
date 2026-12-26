---
title: "Discord Streak-Bot: tägliche Aktivitäts-Streaks und Streak-Rollen"
sidebar_label: "Aktivitäts-Streaks"
description: "So richtest du Activity Streaks auf Discord ein: tägliche, wöchentliche oder monatliche Streaks, Streak-Rollen, Anzeige im Nicknamen, Bestenliste, Wiederherstellen."
---

# Aktivitäts-Streaks

Ein Aktivitäts-Streak zählt, an wie vielen Tagen, Wochen oder Monaten in Folge ein Mitglied auf deinem Discord-Server geschrieben hat. Die erste Nachricht in jedem Zeitraum erhöht den Streak um eins, ein komplett verpasster Zeitraum setzt ihn zurück. Dazu kann der Bot Streak-Rollen vergeben, die Zahl im Nicknamen anzeigen und eine Live-Bestenliste pflegen.

<ModuleOverview moduleName="activity-streak" />

## Wofür kann ich Streaks auf meinem Server nutzen? {#use-case}

Streaks geben Mitgliedern einen Grund, jeden Tag wiederzukommen, zum Beispiel auf einem Lern- oder Sprachserver mit täglichem Check-in. So kann die Einrichtung dafür aussehen:

| Einstellung                                      | Wert                                                     | Wirkung                                                          |
| ------------------------------------------------ | -------------------------------------------------------- | ---------------------------------------------------------------- |
| Streak-Zeitraum                                  | daily                                                    | Eine Nachricht pro Tag hält den Streak am Leben.                 |
| Streak-Belohnungsrollen                          | `7` → @Stammgast, `30` → @Dauerbrenner, `100` → @Legende | Rollen nach 7, 30 und 100 Tagen in Folge.                        |
| Nur die höchste Streak-Rolle behalten            | an                                                       | Bei 30 Tagen hat man @Dauerbrenner, nicht zusätzlich @Stammgast. |
| Streak-Rollen bei Verlust des Streaks entfernen? | aus                                                      | Verdiente Rollen bleiben nach einer Pause.                       |
| Streak im Nicknamen anzeigen?                    | an                                                       | Der aktuelle Stand steht neben dem Namen.                        |
| Streak-Wiederherstellung aktivieren?             | an                                                       | Wer einen Tag verpasst, kann den Streak einmal zurückholen.      |
| Wiederherstellungsfrist (Tage)                   | `3`                                                      | Das geht nur innerhalb von 3 Tagen nach dem Verlust.             |
| Live-Bestenliste aktiviert?                      | an, "Bestenlisten-Kanal" #streaks                        | Alle sehen, wer vorne liegt.                                     |

Wer Montag, Dienstag und Mittwoch schreibt, hat damit einen Streak von 3. Kommt am Donnerstag keine Nachricht, endet der Streak. Innerhalb von 3 Tagen lässt er sich mit `/streak restore` zurückholen.

## Wann beginnt und endet ein Streak-Tag, eine Woche oder ein Monat? {#periods}

Das Streak-Modul rechnet in Kalenderzeiträumen, nicht in "24 Stunden seit deiner letzten Nachricht":

- **daily**: Ein Tag läuft von 00:00 bis 23:59 UTC. In Deutschland beginnt der neue Tag also im Winter um 01:00 Uhr und im Sommer um 02:00 Uhr.
- **weekly**: Eine Woche läuft von Sonntag bis Samstag.
- **monthly**: Kalendermonate.

Eine Nachricht pro Zeitraum reicht. Weitere Nachrichten im selben Zeitraum erhöhen den Streak nicht. Abgelaufene Streaks werden kurz nach dem Wechsel des Zeitraums und beim Start des Bots zurückgesetzt.

## Was zählt als Aktivität, und zählen Sprachkanäle? {#what-counts}

Für Aktivitäts-Streaks zählen nur Nachrichten. Zeit im Sprachkanal, Reaktionen und Nachrichten von Bots zählen nicht. Nachrichten in "Ignorierte Kanäle" und von Mitgliedern mit einer der "Ignorierten Rollen" zählen auch nicht.

Sollen Streaks für etwas anderes stehen, etwa die Teilnahme an Events:

- Aktiviere "Mitarbeiter-verwaltete Streaks?" und lass dein Team mit `/streak add` Punkte vergeben. Auch dann braucht jeder Zeitraum mindestens eine Gutschrift, sonst endet der Streak.
- Oder nutze [Custom Commands mit Bot-Modulen](/docs/custom-commands/bot-modules): Ein Flow kann den Streak erhöhen, wenn auf deinem Server etwas anderes passiert.

Willst du Nachrichten und Sprachzeit zusammen auswerten, nimm [Weekly Activity](/docs/custom-bot/modules/community/weekly-activity) oder das [Level-System](/docs/custom-bot/modules/community/levels).

## Funktionen {#features}

- Verfolge die Aktivitäts-Streaks von Nutzern basierend auf einem konfigurierbaren Zeitraum (täglich, wöchentlich oder monatlich).
- Streaks werden auf Null zurückgesetzt, wenn ein Nutzer für einen gesamten Zeitraum inaktiv bleibt.
- Weise automatisch Rollen als Belohnung zu, wenn Nutzer bestimmte Streak-Meilensteine erreichen.
- Behalte optional nur die höchste Streak-Rolle eines Nutzers, indem niedrigere Stufen automatisch entfernt werden, sobald er aufsteigt.
- Entferne Streak-Rollen optional wieder, wenn ein Mitglied seine Streak verliert oder unter die Schwelle einer Rolle fällt.
- Zeige die aktuelle Streak-Anzahl optional im Nicknamen eines Nutzers an.
- Der „Mitarbeiter-verwaltete Streaks?"-Modus ermöglicht es Moderatoren, Streaks manuell hinzuzufügen und zurückzusetzen, anstatt des automatischen Trackings.
- Nutzer können einen verlorenen Streak einmal pro Verlust wiederherstellen (sofern aktiviert).
- Der längste Streak wird separat erfasst und niemals zurückgesetzt.
- Bestenliste zeigt die 20 aktivsten Streaks auf deinem Server.
- Optionale Live-Bestenliste: eine Nachricht in einem Kanal deiner Wahl, die sich bei Streak-Änderungen selbst aktualisiert.
- Anpassbare Streak-Emojis, auch eigene Server-Emojis.
- Nutzer können deaktivieren, dass ihr Streak in ihrem Nickname angezeigt wird.

## Einrichtung {#setup}

1. [Aktiviere das Modul](https://scnx.app/de/glink?page=bot/modules?query=activity-streak) auf deinem Server.
2. Öffne die [Konfiguration](#configuration) und wähle den gewünschten Streak-Zeitraum aus (täglich, wöchentlich oder monatlich).
3. Wenn du Streak-Belohnungsrollen nutzen möchtest, erstelle die Rollen auf deinem Server und konfiguriere sie im Feld „Streak-Belohnungsrollen".
4. Wenn die Streak-Anzahl auch im Nicknamen erscheinen soll, aktiviere die Option „Streak im Nicknamen anzeigen?". Stelle sicher, dass der Bot über die Berechtigung `Nicknames verwalten` verfügt.
5. Wenn du den „Mitarbeiter-verwaltete Streaks?"-Modus anstelle der automatischen Verfolgung nutzen möchtest, aktiviere diesen und konfiguriere die entsprechenden Team-Rollen.
6. Wenn du die Streak-Emojis ändern möchtest, setze „Emoji für aktive Streaks" und „Emoji für unterbrochene Streaks". Siehe [Streak-Emojis](#emojis).
7. Wenn du eine Live-Bestenliste möchtest, aktiviere „Live-Bestenliste aktiviert?" und wähle einen „Bestenlisten-Kanal". Siehe [Live-Bestenliste](#live-leaderboard).

## Nutzung {#usage}

- Im automatischen Modus verfolgt der Bot die Nutzeraktivität basierend auf gesendeten Nachrichten. Wenn ein Nutzer während eines neuen Zeitraums eine Nachricht sendet, wird sein Streak erhöht. Verpasst er einen gesamten Zeitraum, wird sein Streak automatisch auf Null zurückgesetzt.
- Im „Mitarbeiter-verwaltete Streaks?"-Modus verwenden Teammitglieder den Befehl [`/streak add`](#commands), um Nutzern manuell Streak-Punkte hinzuzufügen.
- Nutzer können ihren aktuellen und ihren längsten Streak einsehen, indem sie den Befehl [`/streak view`](#commands) nutzen.
- Falls die Streak-Wiederherstellung aktiviert ist, können Nutzer, die ihren Streak verloren haben, diesen einmalig über [`/streak restore`](#commands) wiederherstellen. Du kannst optional ein Zeitlimit (in Tagen) festlegen, nach dem ein verlorener Streak nicht mehr wiederhergestellt werden kann. Bei der Wiederherstellung wird der höhere Wert aus aktuellem und vorherigem Streak behalten, sodass ein Mitglied, das bereits einen neuen Streak begonnen hat, keinen Fortschritt verliert.
- Wenn ein Nutzer eine Streak-Anzahl erreicht, die einer konfigurierten Rollenbelohnung entspricht, wird die Rolle automatisch zugewiesen.

## Streak-Emojis {#emojis}

Das Emoji neben Streaks ist konfigurierbar. „Emoji für aktive Streaks" (Standard 🔥) wird bei aktiven Streaks angezeigt, „Emoji für unterbrochene Streaks" (Standard ❄️) wird angezeigt, wenn ein Nutzer keinen aktiven Streak hat. Beide werden in `/streak view` und in den Bestenlisten verwendet.

Du kannst ein Unicode-Emoji oder ein eigenes Server-Emoji im Format `<:name:123456789012345678>` eintragen. Für den Zusatz im Nickname gibt es die eigene Einstellung „Emoji in Nicknames" (Standard 🔥). Sie nimmt nur Unicode-Emojis an, weil Discord eigene Emojis in Nicknames nicht anzeigt.

## Live-Bestenliste {#live-leaderboard}

Wenn „Live-Bestenliste aktiviert?" eingeschaltet ist, pflegt der Bot im „Bestenlisten-Kanal" eine Nachricht, die sich selbst aktualisiert. Sie wird bei jeder Streak-Änderung und etwa alle 5 Minuten aktualisiert. Jede Zeile zeigt den Rang, den Nutzer, den aktuellen Streak (mit dem Streak-Emoji) und den längsten Streak.

- Mit „Bestenlisten-Embed" legst du Titel, Farbe, Thumbnail, Bild und Beschreibung fest.
- „Maximale Einträge" bestimmt, wie viele Nutzer angezeigt werden (1 bis 25).
- „Benutzeranzeigemodus" steuert, ob Nutzer als Tag, Erwähnung oder Nickname angezeigt werden.
- „Components-V2-Layout verwenden" stellt die Bestenliste mit Discords Components V2 statt als klassisches Embed dar.
- „Nachrichten von Nutzern löschen" löscht bei jeder Aktualisierung Nachrichten anderer Nutzer im Bestenlisten-Kanal. Dafür braucht der Bot die Berechtigung `Nachrichten verwalten` in diesem Kanal.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                               | Beschreibung                                                                                                                                                                                                                                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/streak view [user:<User>]`         | Sieh dir deinen eigenen aktuellen oder längsten Streak oder den eines anderen Nutzers an.                                                                                                                                                                                                 |
| `/streak add user:<User>`            | Füge einem Nutzer manuell einen Streak-Punkt hinzu. Nur im „Mitarbeiter-verwaltete Streaks?"-Modus verfügbar. Erfordert eine konfigurierte Team-Rolle.                                                                                                                                    |
| `/streak remove user:<User>`         | Zieht einen Punkt vom Streak-Zähler eines Nutzers ab. Hilfreich, um Fehler zu korrigieren, ohne den Streak vollständig zurückzusetzen. Nur im „Mitarbeiter-verwaltete Streaks?"-Modus verfügbar. Erfordert eine konfigurierte Team-Rolle.                                                 |
| `/streak reset user:<User>`          | Setzt den Streak eines Nutzers vollständig zurück. Dabei werden sowohl der aktuelle Streak als auch alle gespeicherten Backups gelöscht und sämtliche streakbezogenen Rollen entfernt. Nur im „Mitarbeiter-verwaltete Streaks?"-Modus verfügbar. Erfordert eine konfigurierte Team-Rolle. |
| `/streak restore [user:<User>]`      | Stelle einen zuvor verlorenen Streak wieder her. Nur verfügbar, wenn die Streak-Wiederherstellung aktiviert ist. Kann nur einmal pro Streak-Verlust und nur innerhalb des konfigurierten Zeitlimits (falls gesetzt) verwendet werden.                                                     |
| `/streak leaderboard`                | Zeigt die 20 aktivsten Streaks auf dem Server an. Verfügbar sowohl im „Mitarbeiter-verwaltete Streaks?"- als auch im automatischen Modus.                                                                                                                                                 |
| `/streak hide`                       | Schaltet die Anzeige deines Streaks in deinem Nickname an oder aus. Nur verfügbar, wenn die Nickname-Anzeige aktiviert ist und die Option „Nutzern erlauben, den Streak im Nickname auszublenden?" eingeschaltet wurde.                                                                   |
| `View Streak` (Nutzer-Kontextmenü)   | Zeigt den Streak eines Nutzers an. Funktioniert wie `/streak view`.                                                                                                                                                                                                                       |
| `Add Streak` (Nutzer-Kontextmenü)    | Fügt der Serie eines Nutzers etwas hinzu. Öffnet ein Formular, in dem du die Anzahl angibst. Funktioniert wie `/streak add`. Erfordert eine konfigurierte Staff-Rolle und die Berechtigung Mitglieder moderieren.                                                                         |
| `Remove Streak` (Nutzer-Kontextmenü) | Zieht eins von der Serie eines Nutzers ab. Funktioniert wie `/streak remove`. Erfordert eine konfigurierte Staff-Rolle und die Berechtigung Mitglieder moderieren.                                                                                                                        |
| `Reset Streak` (Nutzer-Kontextmenü)  | Setzt die Serie eines Nutzers vollständig zurück. Funktioniert wie `/streak reset`. Erfordert eine konfigurierte Staff-Rolle und die Berechtigung Mitglieder moderieren.                                                                                                                  |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du das Modul einrichten. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=activity-streak%7Cconfigs/config).

| Feld                                                   | Beschreibung                                                                                                                                                                                                                                 |
| ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Streak-Zeitraum                                        | Wie oft Nutzer aktiv sein müssen, um ihren Streak aufrechtzuerhalten: täglich, wöchentlich oder monatlich.                                                                                                                                   |
| Emoji für aktive Streaks                               | Emoji, das für aktive Streaks angezeigt wird. Unterstützt Unicode-Emojis und eigene Server-Emojis (z.B. `<:name:123456789012345678>`).                                                                                                       |
| Emoji für unterbrochene Streaks                        | Emoji, das angezeigt wird, wenn ein Nutzer keinen aktiven Streak hat. Unterstützt Unicode-Emojis und eigene Server-Emojis (z.B. `<:name:123456789012345678>`).                                                                               |
| Emoji in Nicknames                                     | Emoji neben dem Streak-Zähler im Nickname. Nur Unicode-Emojis.                                                                                                                                                                               |
| Mitarbeiter-verwaltete Streaks?                        | Falls aktiviert, werden Streaks manuell vom Team verwaltet, anstatt automatisch über Nachrichten erfasst zu werden.                                                                                                                          |
| Mitarbeiter-Rollen (für mitarbeiter-verwalteten Modus) | Rollen, die berechtigt sind, Streaks über die Befehle „add" und „reset" zu verwalten. Dies gilt nur, wenn der „Mitarbeiter-verwaltete Streaks?"-Modus aktiviert ist.                                                                         |
| Streak im Nicknamen anzeigen?                          | Falls aktiviert, hängt der Bot die aktuelle Streak-Anzahl des Nutzers an dessen Nicknamen an.                                                                                                                                                |
| Nutzern erlauben, den Streak im Nickname auszublenden? | Falls aktiviert, können Nutzer `/streak hide` verwenden, um die Anzeige ihres Streaks in ihrem Nickname an- oder auszuschalten. Nur verfügbar, wenn „Streak im Nickname anzeigen?" aktiviert ist.                                            |
| Streak-Belohnungsrollen                                | Rollenbelohnungen für das Erreichen bestimmter Streak-Meilensteine. Die „Ganze Zahl" ist die Streak-Anzahl und „Rolle wählen" ist die zuzuweisende Rolle.                                                                                    |
| Nur die höchste Streak-Rolle behalten                  | Falls aktiviert, werden niedrigere Streak-Rollen automatisch entfernt, wenn ein Nutzer eine höhere Streak-Schwelle erreicht, sodass jeder Nutzer nur die Rolle seiner aktuellen Stufe behält. Falls deaktiviert, stapeln sich Streak-Rollen. |
| Streak-Rollen bei Verlust des Streaks entfernen?       | Falls aktiviert, werden Streak-Belohnungsrollen entfernt, wenn ein Mitglied seine Streak verliert oder unter die Schwelle einer Rolle fällt. Falls deaktiviert (Standard), behalten Mitglieder verdiente Belohnungsrollen.                   |
| Streak-Anzeigungs-Nachricht                            | Passe das Embed an, das beim Aufrufen eines Streaks angezeigt wird.                                                                                                                                                                          |
| Ignorierte Kanäle                                      | Kanäle, in denen Nachrichten nicht für Streaks gezählt werden.                                                                                                                                                                               |
| Ignorierte Rollen                                      | Rollen, deren Mitglieder-Nachrichten nicht für Streaks zählen.                                                                                                                                                                               |
| Streak-Wiederherstellung aktivieren?                   | Falls aktiviert, können Nutzer einen verlorenen Streak einmal pro Verlust wiederherstellen.                                                                                                                                                  |
| Rollen, die Streaks wiederherstellen dürfen            | Rollen, die berechtigt sind, den Befehl „restore" zu nutzen. Falls das Feld leer bleibt, können alle Nutzer Streaks wiederherstellen.                                                                                                        |
| Wiederherstellungsfrist (Tage)                         | Wie viele Tage nach dem Verlust eines Streaks Nutzer diesen noch mit `/streak restore` wiederherstellen können. Auf `0` setzen für kein Zeitlimit. Nur wirksam, wenn „Streak-Wiederherstellung aktivieren?" eingeschaltet ist.               |
| Live-Bestenliste aktiviert?                            | Falls aktiviert, wird im Bestenlisten-Kanal eine Nachricht gepflegt, die sich selbst aktualisiert und die Streak-Bestenliste zeigt.                                                                                                          |
| Bestenlisten-Kanal                                     | Kanal, in dem die Live-Streak-Bestenliste gesendet wird.                                                                                                                                                                                     |
| Bestenlisten-Embed                                     | Passe Titel, Farbe, Thumbnail, Bild und Beschreibung des Bestenlisten-Embeds an.                                                                                                                                                             |
| Maximale Einträge                                      | Wie viele Nutzer in der Bestenliste angezeigt werden (1 bis 25).                                                                                                                                                                             |
| Benutzeranzeigemodus                                   | Wie Nutzer in der Bestenliste angezeigt werden: Tag (Standard) zeigt den Benutzernamen, Erwähnung eine klickbare @Erwähnung, Nickname den Server-Spitznamen.                                                                                 |
| Components-V2-Layout verwenden                         | Falls aktiviert, wird die Bestenliste mit Discords Components-V2-System statt als klassisches Embed dargestellt.                                                                                                                             |
| Nachrichten von Nutzern löschen                        | Falls aktiviert, löscht der Bot bei jeder Aktualisierung der Bestenliste Nachrichten anderer Nutzer im Bestenlisten-Kanal, um ihn sauber zu halten. Erfordert die Berechtigung `Nachrichten verwalten`.                                      |

## Fehlerbehebung {#troubleshooting}

<details>
  <summary>Streaks werden nicht erfasst</summary>
  <ul>
    <li>Stelle sicher, dass der „Mitarbeiter-verwaltete Streaks"-Modus deaktiviert ist, wenn du das automatische Tracking nutzen möchtest.</li>
    <li>Überprüfe, ob der Nutzer in einem ignorierten Kanal postet oder eine ignorierte Rolle besitzt.</li>
    <li>Streak-Updates werden einmal pro Zeitraum geprüft – ein Nutzer muss nur eine Nachricht pro Zeitraum senden.</li>
  </ul>
</details>

<details>
  <summary>Der Nickname wird nicht mit dem Streak-Zähler aktualisiert</summary>
  <ul>
    <li>Stelle sicher, dass „Streak im Nicknamen anzeigen?" in der Konfiguration aktiviert ist.</li>
    <li>Stelle sicher, dass der Bot über die Berechtigung <code>Nicknames verwalten</code> verfügt.</li>
    <li>Aufgrund von Discord-Einschränkungen kann der Bot den Nicknamen des Server-Besitzers nicht ändern.</li>
  </ul>
</details>

<details>
  <summary>Streak-Belohnungsrollen werden nicht zugewiesen</summary>
  <ul>
    <li>Überprüfe, ob die Streak-Rollenbelohnungen korrekt mit der richtigen Streak-Anzahl und Rolle konfiguriert sind.</li>
    <li>Stelle sicher, dass der Bot über die Berechtigung <code>Rollen verwalten</code> verfügt und seine eigene Rolle oberhalb der Belohnungsrollen platziert ist.</li>
  </ul>
</details>

<details>
  <summary>Die Live-Bestenliste erscheint nicht oder wird nicht aktualisiert</summary>
  <ul>
    <li>Stelle sicher, dass „Live-Bestenliste aktiviert?" eingeschaltet und ein „Bestenlisten-Kanal" ausgewählt ist.</li>
    <li>Stelle sicher, dass der Bot den Kanal sehen, Nachrichten senden, Links einbetten und den Nachrichtenverlauf lesen kann. Für „Nachrichten von Nutzern löschen" braucht er zusätzlich <code>Nachrichten verwalten</code>.</li>
    <li>Die Bestenliste wird bei Streak-Änderungen und etwa alle 5 Minuten aktualisiert, Änderungen können also einen Moment dauern.</li>
  </ul>
</details>

## Warum wurde mein Streak zurückgesetzt, obwohl ich aktiv war? {#why-reset}

- **Die Nachricht hat nicht gezählt.** Sie stand in einem ignorierten Kanal, oder das Mitglied hat eine ignorierte Rolle.
- **Der Tag zählt in UTC.** Eine Nachricht kurz nach Mitternacht deutscher Zeit gehört noch zum vorherigen UTC-Tag.
- **Der "Streak-Zeitraum" wurde geändert.** Beim Wechsel zwischen täglich, wöchentlich und monatlich enden laufende Streaks. Lege den Zeitraum fest, bevor du Streaks ankündigst.
- **Der mitarbeiterverwaltete Modus ist aktiv.** Dann werden Nachrichten ignoriert und nur Gutschriften vom Team zählen.

Ist "Streak-Wiederherstellung aktivieren?" an, können Mitglieder einen abgelaufenen Streak mit `/streak restore` zurückholen.

## Warum funktioniert /streak restore nicht? {#restore-errors}

| Antwort des Bots                                                                                                                                    | Ursache                                                                                                     | Lösung                                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Es gibt keinen vorherigen Streak zum Wiederherstellen.                                                                                              | Es ging nichts verloren, oder das Team hat `/streak reset` genutzt, was auch den gesicherten Streak löscht. | Es gibt nichts wiederherzustellen.                                        |
| Dieser Streak wurde bereits wiederhergestellt. Du kannst nur einmal pro Verlust wiederherstellen.                                                   | Der letzte Verlust wurde schon zurückgeholt.                                                                | Der nächste Verlust lässt sich wieder zurückholen.                        |
| Dieser Streak kann nicht mehr wiederhergestellt werden. Eine Wiederherstellung ist nur innerhalb von %d Tagen nach dem Verlust des Streaks möglich. | Die "Wiederherstellungsfrist (Tage)" ist abgelaufen (`%d` steht für deine Anzahl Tage).                     | Frist erhöhen oder auf `0` setzen.                                        |
| Du hast keine Berechtigung, Streaks wiederherzustellen.                                                                                             | "Rollen, die Streaks wiederherstellen dürfen" ist gesetzt und das Mitglied hat keine davon.                 | Rolle ergänzen oder das Feld leer lassen.                                 |
| Du hast keine Berechtigung, Streaks zu verwalten.                                                                                                   | Im mitarbeiterverwalteten Modus dürfen nur die Mitarbeiter-Rollen wiederherstellen.                         | Ein Teammitglied führt `/streak restore` mit dem Mitglied als `user` aus. |

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jeden Nutzer mit einem aktiven oder vergangenen Streak gespeichert:

- Die Discord-User-ID
- Die aktuelle Streak-Anzahl und die höchste erreichte Streak-Anzahl
- Datum, Woche oder Monat der letzten Aktivität (abhängig vom konfigurierten Zeitraum)
- Die vorherige Streak-Anzahl (für Wiederherstellungszwecke)
- Der Zeitstempel der letzten Wiederherstellung
- Der Zeitstempel, wann der Streak zuletzt verloren wurde (zur Durchsetzung des Wiederherstellungs-Zeitlimits)
- Metadaten über den Eintrag (Erstellungsdatum und Zeitpunkt der letzten Aktualisierung)

Um alle von diesem Modul gespeicherten Daten zu löschen, [setze die Modul-Datenbank zurück](/de/docs/custom-bot/additional-features/#reset-module-database).
