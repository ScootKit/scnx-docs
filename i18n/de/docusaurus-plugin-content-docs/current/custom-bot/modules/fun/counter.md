---
title: "Zähl-Spiel: Einstellungen, Ziele und Rechte"
sidebar_label: "Zähl-Spiel"
description: "Alle Felder des Zähl-Spiels: Zählkanäle, Neustart bei Fehlern, Mathe-Modus, Sperren bei falschen Nachrichten und Ziele mit Rollen. Mit Fehlerbehebung."
---

# Zähl-Spiel

Ermögliche es deinen Benutzern, gemeinsam zu zählen.

<ModuleOverview moduleName="counter" />

## Funktionen {#features}

- Bestimme einen oder mehrere Kanäle als Zählkanäle, in denen Benutzer gemeinsam zählen.
- Konfigurierbare Erfolgsreaktionen und optionale Zahlen-Easter-Eggs bei speziellen Zahlen.
- Unterstützung für mathematische Ausdrücke (z. B. `2+3` für 5) und Text neben Zahlen.
- Meilensteine, die Benutzer mit Rollen oder Nachrichten belohnen, nachdem sie eine bestimmte Anzahl von Malen gezählt haben.
- Schutz gegen das Löschen von Nachrichten, um Schwindeln zu verhindern.
- Konfigurierbares Strike-System, das Benutzer einschränkt, die wiederholt falsche Nachrichten senden.
- Optionaler Neustart des Spiels, wenn ein Benutzer sich verzählt.

## Einrichtung {#setup}

1. Aktiviere das Modul in [deinem SCNX-Dashboard](https://scnx.app/de/glink?page=bot/modules?query=counter%26ref=scnx-app-docs).
2. Öffne die [Konfiguration](#configuration) und richte mindestens einen Zählkanal ein.
3. In jedem Zählkanal braucht der Bot "Kanal ansehen", "Nachrichtenverlauf anzeigen", "Nachrichten senden", "Links einbetten", "Reaktionen hinzufügen" und "Nachrichten verwalten". "Kanäle verwalten" braucht er für das Kanalthema, "Rollen verwalten" zum Sperren von Mitgliedern.

## Nutzung {#usage}

Benutzer senden Zahlen in den konfigurierten Zählkanälen. Die erste Zahl ist `1`, und jede weitere Nachricht muss die nächste Zahl in der Reihenfolge sein. Der Bot reagiert mit einem Erfolgs-Emoji, wenn ein Benutzer korrekt zählt, und zeigt einen Fehler an, wenn die Eingabe ungültig ist.

- Auf falsche Nachrichten antwortet der Bot kurz und löscht sie nach einigen Sekunden. Nur falsche Zahlen zählen für eine Sperre.
- Benutzer wechseln sich beim Zählen ab (standardmäßig kann derselbe Benutzer nicht zwei Zahlen hintereinander zählen).
- Wenn der Mathe-Modus aktiviert ist, können Benutzer mathematische Ausdrücke senden, die die korrekte nächste Zahl ergeben.
- Wenn ein Benutzer einen konfigurierten Meilenstein erreicht, erhält er die konfigurierten Rollen und/oder eine Glückwunschbotschaft.
- Wenn ein Benutzer zu viele falsche Nachrichten sendet, kann der Bot seinen Zugriff auf den Zählkanal einschränken.

## Was passiert bei einer falschen Nachricht? {#wrong-messages}

| Was jemand schreibt                                                           | Was der Bot macht                                                                      | Zählt für eine Sperre |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------- |
| Text ohne gültige Zahl                                                        | Kurze Antwort, dann werden beide Nachrichten gelöscht                                  | Nein                  |
| Zwei Zahlen hintereinander, während "Nutzer müssen abwechselnd zählen" an ist | Kurze Antwort, dann werden beide Nachrichten gelöscht                                  | Nein                  |
| Falsche Zahl, Neustart aus                                                    | Antwort mit der richtigen nächsten Zahl, dann werden beide gelöscht. Der Stand bleibt. | Ja                    |
| Falsche Zahl, Neustart an                                                     | Neustart-Nachricht, es geht wieder bei `1` los                                         | Ja                    |
| Die letzte Zahl noch einmal, Neustart an                                      | Gilt als falsche Zahl, das Spiel startet aber nicht neu                                | Ja                    |

Ein Neustart setzt auch den Fortschritt aller Mitglieder zu den Zielen dieses Kanals zurück.

Ist "Nutzern erlauben, Mathematik in ihren Nachrichten zu verwenden?" an, gehen `+`, `-`, `*`, `/`, `^` und Klammern, außerdem `x`, `×`, `÷` und `:`. `3x4` zählt also als `12`.

## Wie darf ein gesperrtes Mitglied wieder mitzählen? {#unblock}

Nach der eingestellten Zahl an falschen Zahlen verbietet der Bot der Person "Nachrichten senden" im Zählkanal oder gibt ihr deine Sperr-Rolle. Eine richtige Zahl davor setzt ihren Fehlerstand zurück.

- **Ohne Rolle:** Öffne in Discord die Einstellungen des Zählkanals, dann "Berechtigungen", und entferne den Eintrag der Person.
- **Mit Rolle:** Nimm der Person die Rolle wieder weg. Die Rolle sperrt nur, wenn du ihr im Zählkanal selbst "Nachrichten senden" verbietest.

## Was passiert, während der Bot offline ist? {#offline}

Sobald der Bot wieder da ist, liest er die Nachrichten aus der Zwischenzeit und übernimmt die gültigen Zahlen, ohne zu antworten oder etwas zu löschen.

## Was kann das Modul nicht? {#limits}

- Es gibt keinen Befehl und keine Einstellung, um den Zählerstand auf eine bestimmte Zahl zu setzen. [Die Moduldatenbank zurückzusetzen](/de/docs/custom-bot/additional-features#reset-module-database) startet alle Zählkanäle wieder bei `1`.
- Discord lässt das Kanalthema nur etwa zweimal in zehn Minuten ändern. In aktiven Kanälen kann die Zahl im Thema deshalb hinterherhinken.

## Konfiguration {#configuration}

### Konfiguration {#config-main}

In dieser Konfigurationsdatei kannst du das Zähl-Spiel konfigurieren. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=counter%7Cconfig).

| Feld                                                            | Beschreibung                                                                                                                             |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Kanäle                                                          | Kanäle, in denen Benutzer am Zähl-Spiel teilnehmen können.                                                                               |
| Kanalbeschreibung                                               | Text, der als Kanalthema festgelegt wird, nachdem jemand gezählt hat. Verwende `%x%` für die nächste Zahl. Zum Deaktivieren leer lassen. |
| Erfolgsreaktion                                                 | Das Emoji, mit dem der Bot reagiert, wenn ein Benutzer korrekt zählt.                                                                    |
| Spiel neustarten, wenn sich jemand verzählt                     | Wenn aktiviert, startet das Spiel bei 1 neu, wenn ein Benutzer die falsche Zahl sendet.                                                  |
| Nachricht, wenn das Spiel neugestartet wird                     | Die Nachricht, die gesendet wird, wenn das Spiel aufgrund eines Fehlers beim Zählen neu startet.                                         |
| Nutzer müssen abwechselnd zählen                                | Wenn aktiviert, müssen sich die Benutzer abwechseln und können nicht zwei Zahlen hintereinander zählen.                                  |
| Verhindern, dass Nutzer die letzte Zählungsnachricht löschen?   | Wenn aktiviert, sendet der Bot eine Nachricht, wenn die letzte Zählnachricht gelöscht wird, um Verwirrung zu vermeiden.                  |
| Löschschutznachricht                                            | Die Nachricht, die gesendet wird, wenn die letzte korrekte Zählnachricht gelöscht wird.                                                  |
| Reaktionen nach 5 Sekunden entfernen?                           | Wenn aktiviert, werden die Reaktionen des Bots nach 5 Sekunden entfernt, um den Kanal sauber zu halten.                                  |
| Nachricht bei falscher Eingabe                                  | Die Nachricht, die gesendet wird, wenn ein Benutzer eine ungültige Eingabe macht.                                                        |
| Anzahl von falschen Nachrichten, um eine Aktion auszulösen      | Die Anzahl der falschen Nachrichten, die ein Benutzer senden muss, bevor er eingeschränkt wird. Zum Deaktivieren auf 0 setzen.           |
| Rolle bei Sperrung vergeben, anstatt Rechte zu entfernen        | Wenn aktiviert, wird dem Benutzer eine Rolle zugewiesen, anstatt ihm die Berechtigung zum Senden von Nachrichten zu entziehen.           |
| Rolle, die bei Sperrung vergeben wird                           | Die Rolle, die eingeschränkten Benutzern zugewiesen wird (gilt nur, wenn die oben genannte Option aktiviert ist).                        |
| Nachricht, wenn ein Nutzer gesperrt wird                        | Die Nachricht, die gesendet wird, wenn ein Benutzer eingeschränkt wird.                                                                  |
| Textcharaktere in der Nachricht erlauben?                       | Wenn aktiviert, können Benutzer neben der Zahl auch zusätzlichen Text in ihren Nachrichten angeben.                                      |
| Nutzern erlauben, Mathematik in ihren Nachrichten zu verwenden? | Wenn aktiviert, können Benutzer mathematische Ausdrücke einreichen, die die korrekte nächste Zahl ergeben.                               |
| Zahlen-Easter-Eggs aktivieren?                                  | Wenn aktiviert, reagiert der Bot bei bestimmten Zahlen (z. B. 42, 69, 100, 420) mit speziellen Emojis.                                   |

### Ziele {#config-milestones}

In dieser Konfigurationsdatei kannst du Ziele festlegen, um Benutzer zu belohnen. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=counter%7Cmilestones).

| Feld            | Beschreibung                                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------- |
| Nachrichtenzahl | Die Anzahl der gültigen Zählnachrichten, die ein Benutzer senden muss, um diesen Meilenstein zu erreichen. |
| Rollen          | Rollen, die dem Benutzer zugewiesen werden, wenn er diesen Meilenstein erreicht (optional).                |
| Nachricht       | Eine Glückwunschbotschaft, die gesendet wird, wenn der Benutzer diesen Meilenstein erreicht.               |

## Fehlerbehebung {#troubleshooting}

<details>
    <summary>Der Bot reagiert nicht im Zähl-Kanal</summary>
    <ul>
        <li>Stelle sicher, dass der Kanal in der Konfiguration zur Liste "Kanäle" hinzugefügt wurde.</li>
        <li>Stelle sicher, dass der Bot im Kanal über die Berechtigung "Reaktionen hinzufügen" verfügt.</li>
    </ul>
</details>
<details>
    <summary>Mathematische Ausdrücke funktionieren nicht</summary>
    <ul>
        <li>Stelle sicher, dass die Option "Nutzern erlauben, Mathematik in ihren Nachrichten zu verwenden?" in der Konfiguration aktiviert ist.</li>
    </ul>
</details>
<details>
    <summary>Benutzer erhalten keine Ziele-Rollen.</summary>
    <ul>
        <li>Stelle sicher, dass die Rolle des Bots in der Server-Rollenhierarchie höher eingestuft ist als die Rollen, die er zuweisen soll.</li>
        <li>Stelle sicher, dass das Ziel korrekt mit der richtigen Nachrichtenanzahl konfiguriert ist.</li>
    </ul>
</details>

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden zu jedem Zähl-Kanal gespeichert:

- Die Kanal-ID
- Die aktuelle Zahl im Zähl-Spiel
- Die ID des Benutzers, der zuletzt gezählt hat
- Eine Anzahl der gültigen Nachrichten pro Benutzer in diesem Kanal
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Um alle von diesem Modul gespeicherten Daten zu löschen, [setze die Modul-Datenbank zurück](/de/docs/custom-bot/additional-features/#reset-module-database).
