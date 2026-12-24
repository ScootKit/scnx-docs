---
title: "Bewerbungen-Modul: Kategorien und Konfiguration"
sidebar_label: "Bewerbungen"
description: "Zeigt, wie Bewerbungs-Kategorien, Fragen, Rollen, Abklingzeit und Nachrichten konfiguriert werden, dazu /apply, die Kontextbefehle und die gespeicherten Daten."
---

# Bewerbungen

Lass deine Mitglieder sich für Teampositionen, Partnerschaften und mehr bewerben - mit anpassbaren Fragen und einem Annahme- oder Ablehnungs-Workflow.

<ModuleOverview moduleName="applications" />

## Wofür ist das gut? {#use-case}

Du suchst neue Mods und willst keine Bewerbungen per DM an irgendwen aus dem Team. Bewerbende beantworten deine Fragen, dein Team entscheidet per Button, Angenommene bekommen die Rolle.

## Funktionen {#features}

- Erstelle mehrere Bewerbungs-Kategorien, jede mit eigenen Fragen, eigenem Benachrichtigungs-Kanal und eigenen Rollen.
- Richte mehrere Bewerbungs-Panels ein, jedes mit eigenem Kanal, eigener Nachricht, eigenem Stil (Drop-Down-Menü oder ein Button pro Kategorie) und eigener Auswahl an Kategorien.
- Optional füllen Bewerber ein Discord-Formular aus, statt Fragen per PN zu beantworten.
- Nutzer starten den Bewerbungsprozess über den Befehl `/apply` oder über ein Drop-Down-Menü in einem konfigurierten Informationskanal.
- Fragen werden dem Bewerber per PN gesendet und die Antworten nacheinander gesammelt.
- Teammitglieder können Bewerbungen direkt im Benachrichtigungs-Kanal per Knopf annehmen oder ablehnen.
- Angenommene Nutzer können automatisch die konfigurierten Rollen erhalten.
- Optional kannst du bestimmte Rollen verlangen, um sich zu bewerben oder um Bewerbungen zu bearbeiten.
- Einstellbare Abklingzeit zwischen Bewerbungen, um Spam zu verhindern.
- Optional kann ein verkürzter Bewerbungsinhalt direkt in der Discord-Benachrichtigungsnachricht angezeigt werden.
- Anpassbare Nachrichten für jede Phase des Prozesses (Fragen, Absende-Bestätigung, Annahme, Ablehnung).

## Einrichtung {#setup}

1. [Aktiviere das Modul](https://scnx.app/de/glink?page=bot/modules?query=applications) auf deinem Server.
2. Öffne die [Bewerbungen-Kategorien-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=applications%7Ccategories) und erstelle mindestens eine Bewerbungs-Kategorie. Lege den Kategorie-Namen, den Benachrichtigungs-Kanal, die Fragen und alle bei Annahme zu vergebenden Rollen fest.
3. Öffne die [Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=applications%7Cconfig), um Nachrichten und Abklingzeit-Einstellungen anzupassen und optional einen Informationskanal mit Drop-Down-Menü für einen einfachen Zugang einzurichten.
4. Um Bewerbungs-Panels zu veröffentlichen, öffne die [Bewerbungs-Panels-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=applications%7Cpanels) und füge ein Panel mit Kanal, Nachricht, Stil und den angebotenen Kategorien hinzu. Lass die Kategorien leer, um alle anzubieten.
5. Wenn du die Informationskanal-Funktion nutzen willst, setze den "Bewerbungsinfokanal" auf einen Textkanal. Der Bot sendet dann eine Nachricht mit einem Drop-Down-Menü, über das Nutzer eine Kategorie auswählen und sich bewerben können.
6. Stelle sicher, dass der Bot in den Benachrichtigungs-Kanälen die Berechtigungen **Kanal anzeigen** und **Nachrichten senden** hat. Für die Rollenvergabe bei Annahme benötigt der Bot **Rollen verwalten**, wobei seine höchste Rolle über den zu vergebenden Rollen stehen muss.

## Nutzung {#usage}

- Nutzer können sich mit `/apply` und der Auswahl einer Kategorie bewerben oder über das Drop-Down-Menü im Informationskanal (falls konfiguriert).
- Nutzer können sich auch über ein Bewerbungs-Panel bewerben: Je nach Stil des Panels wählen sie eine Kategorie im Drop-Down-Menü oder klicken auf den Button der Kategorie.
- Bei Kategorien mit Discord-Formular öffnet sich direkt in Discord ein Formular. Der Bewerber füllt es aus und sendet es ab, PNs sind nicht nötig. Die Antworten erscheinen im Benachrichtigungs-Kanal zusammen mit den Knöpfen "Annehmen" und "Ablehnen" und der Bewerber erhält die Bestätigung aus der Einstellung "Formular-Abgesendet-Nachricht". Rollenanforderungen, Abklingzeit und die Regel einer offenen Bewerbung gelten auch für Formulare.
- Für alle anderen Kategorien läuft der PN-Chat wie unten beschrieben ab.
- Der Bot sendet dem Nutzer die erste Frage per PN. Der Nutzer antwortet mit einer Nachricht und der Bot sendet die nächste Frage. Das geht so weiter, bis alle Fragen beantwortet sind.
- Nutzer können ihre Bewerbung jederzeit abbrechen, indem sie während des PN-Prozesses `!cancel` senden.
- Eine Bewerbungs-Sitzung wird erst nach 30 Minuten Inaktivität beendet. Der Timer wird mit jeder Antwort zurückgesetzt, sodass lange Bewerbungen nicht mehr mitten im Prozess ablaufen - nur wirklich abgebrochene Sitzungen werden bereinigt. Wenn eine Sitzung abläuft, schickt der Bot dem Nutzer eine PN, um ihn zu informieren, dass die Bewerbung abgelaufen ist und dass er mit `/apply` von vorne beginnen kann.
- Sobald alle Fragen beantwortet sind, wird die Bewerbung eingereicht. Der Bewerber erhält eine Bestätigungsnachricht mit einem Link zu seinen eingereichten Antworten und eine Benachrichtigung wird in den konfigurierten Benachrichtigungs-Kanal gesendet.
- Im Benachrichtigungs-Kanal können Teammitglieder die Bewerbung ansehen und die Knöpfe "Annehmen" oder "Ablehnen" drücken. Sie können optional einen Grund angeben. Sobald eine Bewerbung bearbeitet wurde, werden deren eigene Annehmen- und Ablehnen-Knöpfe deaktiviert.
- Der Bewerber wird per PN über die Annahme oder Ablehnung informiert, inklusive Grund, falls einer angegeben wurde.
- Wenn für die Kategorie Rollen konfiguriert sind, erhalten angenommene Bewerber diese Rollen automatisch.
- Nutzer können keine neue Bewerbung einreichen, solange sie eine offene Bewerbung haben. Wenn eine Abklingzeit konfiguriert ist, müssen Nutzer zusätzlich die angegebene Dauer zwischen den Einreichungen warten.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                       | Beschreibung                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------- |
| `/apply category:<Category>` | Starte eine Bewerbung in der angegebenen Kategorie. Das Kategorie-Feld unterstützt Autovervollständigung. |

| Befehl             | Typ                  | Beschreibung                                                                                                                                             |
| ------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Approve User`     | Nutzer-Kontextbefehl | Öffnet ein Formular mit einem Grund, um die neueste Bewerbung des ausgewählten Nutzers anzunehmen. Erfordert die Berechtigung **Mitglieder moderieren**. |
| `Deny User`        | Nutzer-Kontextbefehl | Öffnet ein Formular mit einem Grund, um die neueste Bewerbung des ausgewählten Nutzers abzulehnen. Erfordert die Berechtigung **Mitglieder moderieren**. |
| `View Application` | Nutzer-Kontextbefehl | Zeigt die Antworten der neuesten Bewerbung des ausgewählten Nutzers an (nur für dich sichtbar). Erfordert die Berechtigung **Mitglieder moderieren**.    |

Verlangt eine Kategorie eine Rolle zum Bearbeiten, gilt diese auch für die Kontextbefehle.

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

### Bewerbungen-Kategorien {#configuration-categories}

In dieser Konfigurationsdatei richtest du Bewerbungs-Kategorien mit ihren Fragen und Einstellungen ein. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=applications%7Ccategories).

| Feld                                           | Beschreibung                                                                                                                                                                                                                                                          |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bewerbungs-Kategorie-Name                      | Der Name der Bewerbungs-Kategorie, der Nutzern angezeigt wird. Sollte eindeutig sein und nach eingegangenen Bewerbungen nicht mehr geändert werden.                                                                                                                   |
| Benachrichtigungs-Kanal                        | Kanal, in den eingereichte Bewerbungen zur Prüfung durch das Team gesendet werden. Hier kann das Team Bewerbungen annehmen oder ablehnen.                                                                                                                             |
| Fragen                                         | Die Fragen, die Nutzern der Reihe nach gestellt werden. Nutzer beantworten jede Frage per PN mit bis zu 4000 Zeichen (2000 für Nicht-Nitro-Nutzer).                                                                                                                   |
| Discord-Formular statt PN-Chat verwenden       | Wenn aktiviert, füllen Nutzer ein Discord-Formular (Popup) aus, statt Fragen in ihren PNs zu beantworten. Das Feld "Fragen" wird dann durch das Feld "Bewerbungsformular" ersetzt.                                                                                    |
| Bewerbungsformular                             | Die Eingabefelder des Formulars, bis zu 5 Textfragen. Jede kann eine kurze oder lange Antwort sein. Bezeichnungen dürfen bis zu 45 Zeichen lang sein, müssen eindeutig sein und dürfen nicht nur aus Ziffern bestehen. Antworten dürfen bis zu 700 Zeichen lang sein. |
| Rollen                                         | Rollen, die Nutzern gegeben werden, deren Bewerbung angenommen wurde.                                                                                                                                                                                                 |
| Rolle verlangen, um Bewerbungen zu bearbeiten? | Wenn aktiviert, können nur Nutzer mit bestimmten Rollen Bewerbungen in dieser Kategorie annehmen oder ablehnen.                                                                                                                                                       |
| Rollen, die Bewerbungen bearbeiten können      | Nur Nutzer mit einer dieser Rollen können Bewerbungen annehmen oder ablehnen (gilt nur, wenn die obige Option aktiviert ist).                                                                                                                                         |
| Rolle zum Bewerben verlangen?                  | Wenn aktiviert, benötigen Nutzer eine der konfigurierten Rollen, um sich in dieser Kategorie zu bewerben.                                                                                                                                                             |
| Zum Bewerben notwendige Rollen                 | Nur Nutzer mit einer dieser Rollen können sich in dieser Kategorie bewerben (gilt nur, wenn die obige Option aktiviert ist).                                                                                                                                          |
| "Notwendige Rolle fehlt" Nachricht             | Nachricht, die Nutzern angezeigt wird, die sich bewerben wollen, aber nicht die notwendigen Rollen haben.                                                                                                                                                             |
| Emoji                                          | Emoji für diese Kategorie, das im Drop-Down-Menü der Informationsnachricht verwendet wird, falls aktiviert.                                                                                                                                                           |
| Kategoriebeschreibung                          | Beschreibung für diese Kategorie, die im Drop-Down-Menü der Informationsnachricht verwendet wird, falls aktiviert.                                                                                                                                                    |

### Bewerbungs-Panels {#configuration-panels}

In dieser Konfigurationsdatei richtest du Panels ein, die eine Nachricht mit Drop-Down-Menü oder Buttons senden, über die sich Mitglieder bewerben. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=applications%7Cpanels).

| Feld            | Beschreibung                                                                                                       |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| Panel-Name      | Interner Name des Panels, nur für Admins sichtbar.                                                                 |
| Kanal           | Der Kanal, in den die Panel-Nachricht gesendet wird.                                                               |
| Panel-Nachricht | Die Nachricht, die in den Kanal gesendet wird. Darunter werden ein Drop-Down-Menü oder Buttons eingefügt.          |
| Stil            | Wähle, ob Nutzer eine Kategorie per Drop-Down-Menü oder mit einem Button pro Kategorie auswählen.                  |
| Kategorien      | Die Kategorien, für die sich Nutzer über dieses Panel bewerben können. Leer lassen, um alle Kategorien anzubieten. |

"Bewerbungsinfokanal" und "Informationsnachricht" aus der [Konfiguration](#configuration-config) funktionieren weiter und dienen als Standard-Panel. Ein Panel, dessen ausgewählte Kategorien alle gelöscht wurden, wird nicht gesendet. Wenn du ein Panel entfernst oder seinen Kanal änderst, bleibt die alte Nachricht im alten Kanal und kann manuell gelöscht werden.

### Konfiguration {#configuration-config}

In dieser Konfigurationsdatei kannst du Nachrichten und Einstellungen anpassen. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=applications%7Cconfig).

| Feld                                             | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frage-Nachricht                                  | Die Nachricht, die Nutzern mit der zu beantwortenden Frage gesendet wird. Unterstützt `%question%`, `%applicationName%`, `%currentQuestionNumber%`, `%amountOfTotalQuestions%`, `%progressBar%` (Fortschritt als Textbalken) und `%progressPercent%`.                                                                                                                                                            |
| Abgesendet-Nachricht                             | Die Bestätigungsnachricht, die Nutzern gesendet wird, nachdem sie ihre Bewerbung eingereicht haben. Unterstützt `%applicationName%` und `%applicationContentURL%`.                                                                                                                                                                                                                                               |
| Formular-Abgesendet-Nachricht                    | Die Bestätigungsnachricht, die Nutzern angezeigt wird, nachdem sie ein Bewerbungsformular abgeschickt haben. Unterstützt `%applicationName%`.                                                                                                                                                                                                                                                                    |
| Benachrichtigung-Nachricht                       | Die Nachricht, die in den Benachrichtigungs-Kanal gesendet wird, wenn eine Bewerbung eingeht. Unterstützt `%applicationName%`, `%userTag%`, `%userID%` und `%applicationContentURL%`. Sowohl das klassische Embed-Format als auch der [V4-Nachrichten-Editor](/docs/scnx/guilds/message-editor#v4) werden unterstützt.                                                                                           |
| Grund für Team-Annahme/-Ablehnung verlangen?     | Wenn aktiviert, müssen Teammitglieder beim Annehmen oder Ablehnen einer Bewerbung einen Grund angeben.                                                                                                                                                                                                                                                                                                           |
| Verkürzten Bewerbungsinhalt in Discord anzeigen? | Wenn aktiviert, wird der Benachrichtigungsnachricht eine Vorschau des Bewerbungsinhalts angehängt. Bei der klassischen Embed-basierten Benachrichtigung wird sie als zusätzliches Embed hinzugefügt; bei einer [V4-Benachrichtigung](/docs/scnx/guilds/message-editor#v4) wird sie als Container mit einem Text-Display pro Frage angehängt (bis zu 10 Fragen). Lange Antworten werden in beiden Fällen gekürzt. |
| Angenommen-Nachricht                             | Nachricht, die an den Nutzer gesendet wird, wenn seine Bewerbung angenommen wird. Unterstützt `%applicationName%` und `%reason%`.                                                                                                                                                                                                                                                                                |
| Abgelehnt-Nachricht                              | Nachricht, die an den Nutzer gesendet wird, wenn seine Bewerbung abgelehnt wird. Unterstützt `%applicationName%` und `%reason%`.                                                                                                                                                                                                                                                                                 |
| Cooldown zwischen Bewerbungen aktivieren?        | Wenn aktiviert, müssen Nutzer eine bestimmte Dauer zwischen dem Einreichen von Bewerbungen warten.                                                                                                                                                                                                                                                                                                               |
| Cooldown Länge                                   | Die Zeit, die Nutzer zwischen Bewerbungen warten müssen (z. B. "14d" für 14 Tage).                                                                                                                                                                                                                                                                                                                               |
| Cooldown Nachricht                               | Nachricht, die Nutzern angezeigt wird, die sich bewerben wollen, während sie noch in der Abklingzeit sind. Unterstützt `%timeRelative%` und `%timeAbsolute%`.                                                                                                                                                                                                                                                    |
| Bewerbungsinfokanal                              | Kanal, in den eine Nachricht mit einem Drop-Down-Menü gesendet wird, über das Nutzer sich durch Auswahl einer Kategorie bewerben können.                                                                                                                                                                                                                                                                         |
| Informationsnachricht                            | Die Nachricht, die im Informationskanal über dem Kategorie-Drop-Down-Menü gesendet wird.                                                                                                                                                                                                                                                                                                                         |

## Beispiel-Einrichtung {#example}

Eine Moderations-Bewerbung:

| Einstellung                               | Wert                                   |
| ----------------------------------------- | -------------------------------------- |
| Bewerbungs-Kategorie-Name                 | `Moderation`                           |
| Benachrichtigungs-Kanal                   | `#bewerbungen` (nur Team)              |
| Fragen                                    | Alter, Zeitzone, Erfahrung, Motivation |
| Rollen                                    | `Probe-Mod`                            |
| Rolle zum Bewerben verlangen?             | Aktiviert, `Level 5`                   |
| Cooldown zwischen Bewerbungen aktivieren? | Aktiviert, 30 Tage                     |

Die Level-Rolle kann aus dem [Level-System](/de/docs/custom-bot/modules/community/levels) kommen. Nach der Zusage begleitest du die Person mit dem [Staff-Management](/de/docs/custom-bot/modules/moderation/staff-management).

## Was kann das Modul nicht? {#limits}

- Eine Ablehnung bestraft niemanden und entfernt keine Rollen, sie informiert nur.
- Abstimmungen oder Punkte zu einer Bewerbung gibt es nicht. Eine Person entscheidet per Button.
- Ein Discord-Formular fasst weniger Fragen als der DM-Chat, weil Discord die Felder eines Formulars begrenzt.

## Fehlerbehebung {#troubleshooting}

- **Nutzer können sich nicht bewerben**: Stelle sicher, dass der Nutzer PNs aktiviert hat, da der Bewerbungsprozess in PNs stattfindet. Prüfe außerdem, dass der Nutzer keine offene Bewerbung hat und sich nicht in der Abklingzeit befindet.
- **Der Bot sagt, der Nutzer hat eine offene Bewerbung**: Eine vorherige Bewerbung befindet sich möglicherweise noch im Status "eingereicht". Bearbeite sie (annehmen oder ablehnen), bevor der Nutzer eine neue einreichen kann.
- **Annahme-/Ablehnungs-Knöpfe funktionieren nicht**: Wenn "Rolle verlangen, um Bewerbungen zu bearbeiten" aktiviert ist, stelle sicher, dass das Teammitglied eine der konfigurierten Rollen hat. Andernfalls kann jeder Nutzer mit Zugriff auf den Benachrichtigungs-Kanal Bewerbungen bearbeiten.
- **Rollen werden bei Annahme nicht vergeben**: Stelle sicher, dass der Bot die Berechtigung "Rollen verwalten" hat und dass die höchste Rolle des Bots über den zu vergebenden Rollen steht.
- **Die Nachricht im Informationskanal wird nicht angezeigt**: Stelle sicher, dass du den "Bewerbungsinfokanal" in der Konfiguration gesetzt hast und dass der Bot in diesem Kanal die Berechtigung hat, Nachrichten und Embeds zu senden. Lade die Bot-Konfiguration nach Änderungen neu.
- **Eine Formular-Kategorie ist nicht verfügbar**: Wenn das Formular einer Kategorie unbrauchbar ist (z. B. doppelte oder nur aus Ziffern bestehende Bezeichnungen oder keine Eingabefelder), kann die Kategorie nicht für Bewerbungen genutzt werden und der Bot protokolliert das Problem nur. Prüfe die Bezeichnungen im Feld "Bewerbungsformular".

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jede Bewerbung gespeichert:

- Die Nutzer-ID des Bewerbers
- Der Status der Bewerbung (eingereicht, angenommen, abgelehnt)
- Der Name der Kategorie
- Die Nutzer-ID des Teammitglieds, das die Bewerbung bearbeitet hat
- Die Nachrichten-ID und Kanal-ID der Einreichung
- Die Antworten auf alle Fragen
- Metadaten über den Eintrag (Datum der Erstellung und letzten Aktualisierung)

Zusätzlich werden Referenzen der Informationsnachricht (Kanal-ID und Nachrichten-ID) gespeichert, um die Drop-Down-Menü-Nachrichten zu verwalten.

Um alle von diesem Modul gespeicherten Daten zu entfernen, [lösche die Modul-Datenbank](/docs/custom-bot/additional-features#reset-module-database).

## Anwendungsbeispiel {#use-cases}

- [Team-Bewerbungen vom Formular zur Rolle](/de/docs/use-cases/staff-applications)
