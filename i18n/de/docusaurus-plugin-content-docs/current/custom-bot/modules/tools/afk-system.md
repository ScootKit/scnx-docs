---
title: "Discord-AFK-Bot: /afk-Status mit [AFK]-Tag"
sidebar_label: "AFK-System"
description: "Mit /afk start abwesend melden: Der Bot setzt [AFK] vor den Nickname und erklärt jedem, der dich pingt, warum du weg bist. Mit Einrichtung."
---

# AFK-System

Das AFK-System gibt deinem Server den Befehl `/afk`. Ein Mitglied gibt `/afk start` ein, auf Wunsch mit Grund. Der Bot setzt dann `[AFK]` vor den Nickname und sagt jedem, der die Person pingt, dass sie weg ist und warum. Der Status endet mit `/afk end` oder mit der nächsten eigenen Nachricht, außer `auto-end` wurde beim Start ausgeschaltet.

Zum Einrichten [aktivierst du das Modul](#setup) auf deinem Custom-Bot. Einstellen musst du nichts.

Du willst Untätige in einen AFK-Sprachkanal verschieben? Dafür hat Discord in den Servereinstellungen eine eigene Einstellung für den AFK-Kanal, dieses Modul verschiebt niemanden.

<ModuleOverview moduleName="afk-system" />

## Wofür ist das gut? {#use-case}

Jemand aus dem Team geht schlafen, und Mitglieder pingen weiter. Mit `/afk start reason:Schlafe` erfährt jeder, warum keine Antwort kommt.

## Funktionen {#features}

- Nutzer können mit [`/afk start`](#commands) eine AFK-Sitzung starten und dabei einen (optionalen) Grund dafür angeben.
- Wenn ein Nutzer ein Mitglied, das aktuell AFK ist, erwähnt, wird der Bot dem Nutzer mitteilen, dass der erwähnte Nutzer nicht verfügbar ist.
- AFK-Sitzungen werden automatisch beendet, wenn der AFK Nutzer eine Nachricht in einen beliebigen Kanal auf deinem Server sendet (sofern sie dies nicht zu Beginn der AFK-Sitzung deaktiviert haben).
- AFK-Sitzungen können manuell mit [`/afk end`](#commands) beendet werden.
- Während einer AFK-Sitzung fügt der Bot zum Namen des Nutzers ein `[AFK]` als Präfix hinzu.
- AFK-Informationsnachrichten [können angepasst werden](#configuration).

## Einrichtung {#setup}

1. Stelle sicher, dass der Bot die Berechtigungen "Kanal ansehen" und "Nachrichten senden" in jedem Kanal hat, in welchem er auf Erwähnungen von Nutzern, die AFK sind, reagieren soll.
2. Gib dem Bot die Berechtigung "Nicknames verwalten" und setze seine Rolle über die Rollen der Mitglieder, die er umbenennen soll.
3. Aktiviere das Modul - Nutzer können jetzt AFK-Sitzungen starten.
4. Optional, [passe die Informationsnachrichten an](#configuration).

## Nutzung {#usage}

Nutzer können eine AFK-Sitzung mit [`/afk start`](#commands) starten, optional kann hierbei ein Grund für ihre Abwesenheit angegeben werden und festgelegt werden,
ob die AFK Sitzung automatisch beendet wird. Zu Beginn einer AFK-Sitzung legt der Bot den `[AFK]`-Präfix über den
[zentralen Nickname-Manager](/de/docs/custom-bot/modules/community/nicknames/#central-nickname-manager) auf den
Nicknamen des Nutzers. Wenn ein Nutzer mit aktiver AFK-Sitzung erwähnt wird (entweder als @Erwähnung oder durch eine
Antwort), sendet der Bot eine Nachricht um den Nutzer darüber zu informieren, dass der erwähnte Nutzer aktuell nicht
verfügbar ist.
Wenn der AFK Nutzer eine Nachricht auf deinem Server sendet (wenn er dies nicht deaktiviert hat) oder [`/afk end`](#commands) verwendet, wird die AFK-Sitzung
beendet und der Bot antwortet nicht mehr auf Erwähnungen des Nutzers.
Mit dem Ende der AFK-Sitzung wird der `[AFK]`-Präfix entfernt und der Nickname auf Basis des aktuellen Zustands neu
zusammengesetzt - wenn sich Rollen oder die Aktivitätsserie während der AFK-Sitzung geändert haben, spiegelt der
neue Nickname den aktuellen Stand wider und nicht einen veralteten Snapshot vom Beginn der Sitzung.

Nachrichten, die mit dem Präfix deines Bots beginnen (standardmäßig `!`), werden ignoriert: Sie beenden keine
AFK-Sitzung und lösen auch keinen AFK-Hinweis aus.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                                  | Beschreibung                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/afk start [reason:<Grund für die Abwensenheit>] [auto-end:<Boolean>]` | Dieser Befehl startet eine neue AFK-Sitzung. Optional können Nutzer im `reason`-Parameter einen Grund dafür angeben. Sie können mit dem `auto-end`-Parameter auch das automatische Beenden der AFK-Sitzung deaktivieren. `auto-end` ist standardmäßig aktiviert. |
| `/afk end`                                                              | Beendet eine laufende AFK-Sitzung. Ist keine AFK-Sitzung aktiv, wird ein Fehler angezeigt.                                                                                                                                                                       |

## Konfiguration {#configuration}

Bearbeite Informations- und Befehlantwortnachrichten in der
[Modulkonfigurationsdatei](https://scnx.app/de/glink?page=bot/configuration?query=afk%26file=afk-system|config).

| Feld                              | Beschreibung                                                                                                                                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AFK-Sitzung erfolgreich beendet   | Diese Nachricht wird einem Nutzer angezeigt, wenn er seine AFK-Sitzung mit [`/afk end`](#commands) beendet.                                                                                                   |
| AFK-Sitzung erfolgreich gestartet | Diese Nachricht wird einem Nutzer angezeigt, wenn er seine AFK-Sitzung mit [`/afk start`](#commands) startet.                                                                                                 |
| Nutzer ist mit Begründung AFK     | Diese Nachricht wird gesendet, wenn ein Nutzer erwähnt wird, der aktuell AFK ist und zu Beginn der AFK-Sitzung eine Begründung angegeben hat.                                                                 |
| Nutzer ist ohne Begründung AFK    | Diese Nachricht wird gesendet, wenn ein Nutzer erwähnt wird, der aktuell AFK ist und zu Beginn der AFK-Sitzung keine Begründung angegeben hat.                                                                |
| AFK Sitzung automatisch beendet   | Diese Nachricht wird gesendet, wenn ein Nutzer, der aktuell AFK ist und das automatische Ende der AFK-Sitzung nicht deaktiviert hat, eine Nachricht auf deinem Server schreibt. Dies beendet die AFK-Sitzung. |

## Beispiel-Einrichtung {#example}

Einstellen musst du nichts. So läuft es ab:

| Was passiert                     | Ergebnis                                       |
| -------------------------------- | ---------------------------------------------- |
| `/afk start reason:Klausurwoche` | Startet AFK und setzt `[AFK]` vor den Nickname |
| Jemand pingt dich                | Der Bot sagt, dass du AFK bist und warum       |
| Du schreibst eine Nachricht      | AFK endet, der Zusatz verschwindet             |

## Was kann das Modul nicht? {#limits}

- Pings verhindern kann es nicht. Sollen Pings auf bestimmte Personen bestraft werden, nimm den [Ping-Schutz](/de/docs/custom-bot/modules/moderation/ping-protection).
- Verpasste Nachrichten sammelt es nicht.
- In Direktnachrichten funktioniert es nicht.

## Fehlerbehebung {#troubleshooting}

- Wenn der Bot deinen Nickname nicht ändert, stelle sicher, dass du nicht der Eigentümer des Servers bist. Der Bot kann den Nickname des Eigentümers nicht bearbeiten, selbst wenn er eine höhere Rolle als der Eigentümer hat. Dies ist eine Beschränkung durch Discord.
- Wenn der Bot die AFK-Nachricht nicht sendet, stelle sicher, dass der Nutzer eine AFK-Sitzung gestartet hat und diese noch nicht beendet wurde.
- Wenn der Bot eine AFK-Sitzung nicht automatisch beendet, stelle sicher, dass `auto-end` nicht zu Beginn der AFK-Sitzung deaktiviert wurde.

## Gespeicherte Daten {#data-usage}

Über alle Nutzer mit laufender AFK-Sitzung werden die folgenden Daten gespeichert:

- Ihre eindeutige Discord Nutzer-Indentifikationsnummer.
- Der Grund ihrer Abwensenheit, wenn dieser mit dem `reason` Parameter im [`/afk start`](#commands) Befehl festgelegt wurde.
- Ob die AFK Sitzung automatisch beendet werden soll, durch den `auto-end` Parameter im [`/afk start`](#commands) festgelegt.
- Metadata über den Eintrag (Zeitpunkt der Erstellung und der letzten Aktualisierung)

Mit dem Ende der AFK-Sitzung werden alle Daten gelöscht. Nutzer können ihre Sitzung mit dem Befehl [`/afk end`](#commands) beenden. Außerdem enden aktive Sitzungen automatisch,
wenn der Nutzer eine Nachricht auf deinem Server schreibt (sofern dies nicht beim Beginn der AFK-Sitzung deaktiviert wurde).
Um alle AFK-Sitzungen zu beenden und zu löschen, [lösche die Moduldatenbank](/docs/custom-bot/additional-features#reset-module-database).
