---
title: "Kanal-Statistiken: Kanalname und Intervall"
sidebar_label: "Kanal-Statistiken"
description: "Einrichtung und Felder des Moduls Kanal-Statistiken: Statistik-Kanal, Kanalname mit Parametern und Aktualisierungsintervall, Hilfe bei ausbleibenden Updates."
---

# Kanal-Statistiken

Erstelle Kanäle mit Statistiken über deinen Server - automatisch aktualisiert.

<ModuleOverview moduleName="channel-stats" />

## Wofür ist das gut? {#use-case}

Besucher sollen auf einen Blick sehen, wie groß deine Community ist: Ein gesperrter Sprachkanal ganz oben heißt `Mitglieder: 1.250`.

## Funktionen {#features}

Erstelle Sprachkanäle auf deinem Server, welche automatisch aktuelle Statistiken anzeigen, wie z. B. die Anzahl der Mitglieder
auf deinem Server, die eine bestimmte Rolle haben.

Hier ist ein Beispiel von drei Sprachkanälen, die einige Statistiken über einen Server zeigen:

![](@site/docs/assets/custom-bot/modules/channel-stats/example.png)

## Einrichtung {#setup}

1. Erstelle einen Kanal, den du für die Statistiken verwendet willst (wir empfehlen das Benutzen einer Kategorie oder eines Sprachkanals).
2. Stelle sicher, dass dein Bot die Berechtigungen "Kanal sehen" und "Kanal verwalten" auf den Kanal hat.
3. Öffne die [Kanal-Statistiken-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=channel-stats%7Cchannels).
4. Klicke auf "Statistik-Kanal hinzufügen" und konfiguriere den Kanal wie [hier](#configuration) beschrieben.
5. Lade die Konfiguration deines Bots neu, um die Änderungen zu übernehmen.
6. Der Kanal wird automatisch so bearbeitet, wie du diesen konfiguriert hast.

## Nutzung {#usage}

Nach dem [Einrichten](#setup) und [Konfigurieren](#configuration) des Moduls sind keine weiteren Aktionen nötig - die
konfigurierten Kanäle werden automatisch in dem angegebenem Intervall aktualisiert.

## Konfiguration {#configuration}

Mit dieser Konfigurationsdatei kannst du festlegen, welche Kanäle Statistik-Kanäle sein sollen und die angezeigten Werte einstellen. Öffne sie in
deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=channel-stats%7Cchannels).

| Feld                     | Beschreibung                                                                                                                                                          |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal                    | Das ist der Kanal, welcher als Statistik-Kanal genutzt wird. Sein Name wird automatisch zum Wert von "Kanalname" aktualisiert.                                        |
| Kanalname                | Das ist der Name, zu dem der Kanal automatisch aktualisiert wird. <br/><i>Bitte überprüfe verfügbare Parameter in deinem Dashboard.</i>                               |
| Aktualisierungsintervall | Das ist das Intervall in Minuten, in welchem dein Bot den Name des Kanals aktualisiert. Aufgrund technischen Limititationen Discords muss dies höher als sieben sein. |

## Platzhalter {#placeholders}

Nutze sie im Feld "Kanalname", zum Beispiel `Mitglieder: %memberCount%`.

| Platzhalter                                       | Wird ersetzt durch                                                        |
| ------------------------------------------------- | ------------------------------------------------------------------------- |
| `%userCount%`                                     | Alle Konten auf dem Server, inklusive Bots                                |
| `%memberCount%`                                   | Mitglieder ohne Bots                                                      |
| `%botCount%`                                      | Bots                                                                      |
| `%onlineUserCount%`                               | Konten, die online, abwesend oder auf "Nicht stören" sind, inklusive Bots |
| `%onlineMemberCount%`                             | Mitglieder ohne Bots, die nicht offline sind                              |
| `%awayCount%` / `%dndCount%` / `%offlineCount%`   | Mitglieder ohne Bots, die abwesend / auf "Nicht stören" / offline sind    |
| `%userWithRoleCount-<ID>%`                        | Konten mit einer Rolle. Ersetze `<ID>` durch die Rollen-ID                |
| `%onlineUserWithRoleCount-<ID>%`                  | Konten mit dieser Rolle, die nicht offline sind                           |
| `%channelCount%`, `%roleCount%`, `%emojiCount%`   | Anzahl der Kanäle, Rollen und Emojis                                      |
| `%guildBoosts%`, `%boostLevel%`, `%boosterCount%` | Anzahl der Boosts, Boost-Level, boostende Mitglieder                      |
| `%currentTime%`                                   | Datum und Uhrzeit der letzten Aktualisierung                              |

Steht bei einem Platzhalter `N/A`, wurde ein privilegierter Intent (Server Members oder Presence) im Discord Developer Portal ausgeschaltet. SCNX schaltet beide bei der Einrichtung ein: Schalte ihn dort wieder ein und starte den Bot neu.

## Beispiel-Einrichtung {#example}

Ein Mitgliederzähler:

| Einstellung              | Wert                                        |
| ------------------------ | ------------------------------------------- |
| Kanal                    | Ein Sprachkanal, dem niemand beitreten kann |
| Kanalname                | `Mitglieder: %memberCount%`                 |
| Aktualisierungsintervall | `15`                                        |

Verbiete `@everyone` in Discord das "Verbinden" für diesen Kanal, dann ist er nur eine Anzeige. Erlaube es dort der Rolle des Bots, denn ohne diese Berechtigung lässt Discord ihn den Sprachkanal nicht umbenennen.

## Was kann das Modul nicht? {#limits}

- Die Anzeige ist nicht live. Discord erlaubt Bots nur wenige Kanal-Umbenennungen in kurzer Zeit.
- Sie zeigt nur den aktuellen Stand, keinen Verlauf. Entwicklungen siehst du in den [Analytics](/de/docs/scnx/guilds/analytics) im Dashboard.

## Fehlerbehebung {#troubleshooting}

<details>
<summary>Ich versuche den Namen des Kanals zu ändern, doch der Bot ändert ihn zurück</summary>

    Wenn du den Namen des Kanals verändern willst, musst du das Feld "Kanalname" in der <a href="https://scnx.app/de/glink?page=bot/configuration?file=channel-stats%7Cchannels">Modul-Konfiguration</a> des Kanals aktualisieren.

</details>

<details>
    <summary>Mein Kanal wird nicht aktualisiert</summary>
    <ul>
        <li>Stelle sicher, dass du das festgelegte Aktualisierungs-Intervall abgewartet hast, da der Kanalname nur aktualisiert wird, wenn das Intervall abgelaufen ist.</li>
        <li>Es dauert eventuell, aufgrund von Limitierungen von Discord, länger als das für diesen Kanal festgelegte Intervall. Bitte warte bis zu drei Stunden.</li>
        <li>Stelle sicher, dass du den korrekten Parameter Wort für Wort (Groß- und Kleinschreibung beachten!) eingegeben hast. Ungültige Parameter werden nicht ersetzt.</li>
        <li>Stelle sicher, dass dein Bot die Berechtigungen "Kanal sehen" und "Kanal verwalten" auf den festgelegten Kanal hat.</li>
        <li>Aktualisiere deinen Discord-Client, wenn eine Änderung nicht sichtbar ist.</li>
    </ul>
    Der Name des Channels wird nicht aktualisiert, wenn der neue dem Altem gleicht.
</details>
