---
sidebar_position: 2.5
title: "Support-Kalender: Schließungen und Hinweise"
sidebar_label: "Kalender"
description: Plane Schließungen, besondere Öffnungszeiten und Hinweise für deinen Discord-Support und lass deinen Bot deine Mitglieder automatisch informieren.
---

# Kalender

Mit dem Kalender planst du, wann dein Support geschlossen ist, langsamer antwortet oder andere Öffnungszeiten hat. Dein Bot informiert deine Mitglieder automatisch und wendet jeden Eintrag zur richtigen Zeit an.

![Support-Kalender mit aktiven und anstehenden Einträgen](@site/docs/assets/support-bot/calendar-overview-de.png)

## Funktionen {#features}

- Plane Urlaube, Schließungen, besondere Öffnungszeiten und Hinweise für [Modmail](/de/docs/support-bot/modmail/intro), das Ticket-System, den Voice-Support und den Forum-Support an einem Ort.
- Schließe ein ganzes Support-System oder nur ausgewählte Themen. Du kannst zum Beispiel das Thema "Abrechnung" schließen, während alle anderen Themen geöffnet bleiben.
- Erstelle Einträge für einen einzelnen Zeitraum oder wiederhole sie jedes Jahr oder jede Woche.
- Zeige deinen Mitgliedern, wann du wieder da bist und wie viel länger Antworten dauern.
- Kündige Einträge in einem Kanal oder in offenen Tickets an.
- Schließe den Support an den Feiertagen deines Landes oder deiner Region.

## Einrichtung {#setup}

1. Öffne die Seite [Kalender](https://scnx.app/glink?page=support-system/calendar) in deinem Dashboard.
2. Klicke in der Monatsansicht auf einen Tag oder ziehe über mehrere Tage. Du kannst auch auf **Eintrag hinzufügen** klicken.
3. Gib einen Namen ein, lege fest, [was passieren soll](#modes), und wähle die Support-Systeme aus, für die der Eintrag gilt.
4. Klicke auf **Zum Kalender hinzufügen** und speichere anschließend deine Änderungen auf der Kalenderseite.

:::info
Wenn du auf der Seite aufgefordert wirst, deinen Bot zu aktualisieren, aktualisiere ihn zuerst und starte ihn neu. Deine bisherigen Feiertage funktionieren bis dahin weiter.
:::

## Arten von Einträgen {#modes}

| Typ                           | Was passiert                                                                                                                                                                                                 |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Geschlossen                   | Mitglieder können keine Tickets öffnen und erfahren, wann der Support wieder öffnet. Du kannst ein ganzes System oder nur ausgewählte Themen schließen.                                                      |
| Eingeschränkte Erreichbarkeit | Der Support bleibt geöffnet, aber Mitglieder erfahren, dass Antworten länger dauern. Die zusätzliche Antwortzeit wird zur [geschätzten Wartezeit](/de/docs/support-bot/general/estimated-wait-time) addiert. |
| Besondere Öffnungszeiten      | In diesem Zeitraum hat der Support andere [Öffnungszeiten](/de/docs/support-bot/general/opening-hours). Besondere Öffnungszeiten gelten immer für ganze Tage und ganze Systeme.                              |
| Hinweis                       | Mitglieder sehen eine Nachricht. Der Support bleibt wie gewohnt geöffnet.                                                                                                                                    |

Du kannst einen Eintrag außerdem als **Wichtig** markieren. Wenn mehrere Einträge gleichzeitig gelten, werden wichtige zuerst angezeigt.

:::note
Besondere Öffnungszeiten funktionieren nur, solange [Öffnungszeiten](/de/docs/support-bot/general/opening-hours) aktiviert sind. Alle anderen Typen funktionieren auch ohne sie.
:::

## Beispiel {#example}

Dein Abrechnungsteam ist vom 1. bis zum 14. August im Urlaub. Antworten zu allen anderen Themen dauern in dieser Zeit länger. Dafür brauchst du zwei Einträge:

1. **Abrechnungsteam im Urlaub:** Wähle **Geschlossen** und lege den 1. August als ersten und den 14. August als letzten Tag fest. Wähle unter **Gilt für** dein Support-System, dann **Bestimmte Themen** und das Thema "Abrechnung" aus. Gib als Grund "Unser Abrechnungsteam ist im Urlaub" ein.
2. **Langsamere Antworten:** Wähle **Eingeschränkte Erreichbarkeit** und denselben Zeitraum und gib eine zusätzliche Antwortzeit von einem Tag ein. Wähle unter **Gilt für** die Option **Ganzes System**.

Bis zum 14. August ist das Thema "Abrechnung" als geschlossen markiert. Mitglieder, die es auswählen, erfahren, wann es wieder öffnet. Wenn sie ein Ticket in einem anderen Thema öffnen, sehen sie deine Nachricht zur eingeschränkten Erreichbarkeit und eine längere geschätzte Wartezeit.

## Einträge bearbeiten {#calendar-page}

Die Monatsansicht zeigt alle Einträge und Feiertage. Daneben findest du eine Liste mit aktiven und anstehenden Einträgen. Dort kannst du jeden Eintrag ein- oder ausschalten, bearbeiten, duplizieren oder löschen.

Dein Bot verwendet deine Änderungen erst, wenn du sie auf der Kalenderseite speicherst.

## Einstellungen eines Eintrags {#editor}

| Bereich       | Einstellungen                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Grundlagen    | Der Name, ein optionaler Grund, der [Typ](#modes) und die Priorität. Deine Mitglieder können den Namen und den Grund sehen.          |
| Wann          | Datum und Uhrzeit des Eintrags und ob er sich [wiederholt](#recurrence).                                                             |
| Gilt für      | Die [Support-Systeme und Themen](#scope), für die der Eintrag gilt.                                                                  |
| Einstellungen | Bei eingeschränkter Erreichbarkeit die zusätzliche Antwortzeit. Bei besonderen Öffnungszeiten die Öffnungszeiten in diesem Zeitraum. |
| Nachricht     | Die [Standardnachricht](#messages) oder eine eigene Nachricht für diesen Eintrag.                                                    |
| Ankündigungen | [Wo und wann](#announcements) der Bot die Nachricht postet.                                                                          |

![Editor für einen Kalendereintrag](@site/docs/assets/support-bot/calendar-editor-de.png)

## Zeitraum und Wiederholung {#recurrence}

Alle Zeiten sind in der Zeitzone deines Bots. Die Umstellung zwischen Sommer- und Winterzeit wird automatisch berücksichtigt.

| Wiederholung | So funktioniert es                                                                                                                                                                                                          |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Einmalig     | Wähle den ersten und den letzten Tag. Beide Tage zählen dazu. Schalte **Ganztägig** aus, um stattdessen Start- und Endzeit zu wählen. Mit **Kein Enddatum** bleibt der Eintrag aktiv, bis du ihn änderst oder deaktivierst. |
| Jedes Jahr   | Wähle den ersten und den letzten Tag. Der Zeitraum kann ins nächste Jahr reichen, zum Beispiel vom 24. Dezember bis zum 2. Januar. Du kannst den Eintrag auf bestimmte Jahre begrenzen.                                     |
| Jede Woche   | Wähle die Wochentage und optional Start- und Endzeit. Ein Eintrag kann nicht über Mitternacht hinausgehen. Du kannst den Eintrag auf einen bestimmten Zeitraum begrenzen.                                                   |

:::note
Besondere Öffnungszeiten können nicht jede Woche wiederholt werden. Wenn du deinen Wochenplan ändern möchtest, bearbeite stattdessen deine [Öffnungszeiten](/de/docs/support-bot/general/opening-hours).
:::

## Support-Systeme und Themen {#scope}

Wähle unter **Gilt für** die Support-Systeme für den Eintrag aus. Es werden nur Systeme angezeigt, die du eingerichtet hast. Für jedes System hast du die Wahl:

- **Ganzes System:** Der Eintrag gilt für alle Themen.
- **Bestimmte Themen:** Der Eintrag gilt nur für die Themen, die du auswählst. Diese Option gibt es nicht für den Voice-Support, weil er keine Themen hat, und nicht für besondere Öffnungszeiten.

Wenn mehrere Schließungen gleichzeitig gelten, werden wichtige zuerst angezeigt, danach die Schließung, die als letzte endet. Wenn mehrere Einträge mit eingeschränkter Erreichbarkeit gelten, wird nur die längste zusätzliche Antwortzeit verwendet.

## Nachrichten {#messages}

Alle Einträge verwenden die Standardnachricht ihres Typs, außer du wählst **Eigene Nachricht verwenden**. Die Standardnachrichten kannst du in den Kalender-Einstellungen bearbeiten:

| Nachricht                                    | Wann sie verwendet wird                                                                                                                                            |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Hinweisnachricht                             | Für Einträge vom Typ **Hinweis**.                                                                                                                                  |
| Nachricht bei eingeschränkter Erreichbarkeit | Für Einträge vom Typ **Eingeschränkte Erreichbarkeit**.                                                                                                            |
| Nachricht bei Schließung                     | Für Einträge vom Typ **Geschlossen**, die ein ganzes System schließen. Sie ersetzt deine normale Nachricht außerhalb der Öffnungszeiten.                           |
| Nachricht für geschlossene Themen            | Wenn ein Mitglied ein geschlossenes Thema auswählt.                                                                                                                |
| Nachricht für offene Tickets                 | Beim Beginn einer Schließung, in bereits offenen Tickets.                                                                                                          |
| Nachricht für besondere Öffnungszeiten       | Wenn ein Eintrag vom Typ **Besondere Öffnungszeiten** angekündigt wird. Neue Tickets erhalten nur dann eine Nachricht, wenn der Eintrag eine eigene Nachricht hat. |
| Nachricht am Ende                            | Im Ankündigungskanal, wenn ein Eintrag endet.                                                                                                                      |

Diese Platzhalter kannst du in allen Kalendernachrichten verwenden:

| Platzhalter                                                   | Beschreibung                                                                                                     |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `%eventName%`                                                 | Name des Eintrags.                                                                                               |
| `%eventReason%`                                               | Grund des Eintrags. Leer, wenn du keinen eingegeben hast.                                                        |
| `%eventStart%`                                                | Beginn des aktuellen oder nächsten Zeitraums.                                                                    |
| `%eventEnd%`                                                  | Ende des Zeitraums. Bei ganztägigen Einträgen ist das der letzte Tag. Leer, wenn es kein Enddatum gibt.          |
| `%eventEndRelative%`                                          | Ende des Zeitraums als relative Zeitangabe, zum Beispiel "in 3 Tagen". Leer, wenn es kein Enddatum gibt.         |
| `%reopensAt%`                                                 | Datum und Uhrzeit, zu denen der Support oder das Thema wieder öffnet, oder "später", wenn es kein Enddatum gibt. |
| `%reopensAtPhrase%`                                           | Wie `%reopensAt%`, aber mit "am" vor dem Datum. Zum Beispiel: "Wir sind `%reopensAtPhrase%` wieder da."          |
| `%extraDelay%`                                                | Zusätzliche Antwortzeit, zum Beispiel "~2 h". Nur bei eingeschränkter Erreichbarkeit verfügbar.                  |
| `%topic%`                                                     | Name des Themas, wenn es in der Nachricht um ein Thema geht.                                                     |
| `%openingHours%`                                              | [Öffnungszeiten](/de/docs/support-bot/general/opening-hours) des Support-Systems.                                |
| `%userID%`, `%tag%`, `%username%`, `%avatarUrl%`, `%mention%` | Informationen über das Mitglied, das die Nachricht erhält.                                                       |

Du kannst auch alle [globalen Platzhalter](/de/docs/support-bot/general/global-placeholders) verwenden.

## Was deine Mitglieder sehen {#what-members-see}

- **Themenlisten:** Geschlossene Themen bleiben in der Liste und sind mit dem Grund als geschlossen markiert. Wenn ein Mitglied eines auswählt, sieht es die Nachricht für geschlossene Themen, und es wird kein Ticket geöffnet. Dein Team kann weiterhin Tickets für Mitglieder öffnen.
- **Geschlossener Support:** Mitglieder sehen die Nachricht bei Schließung statt deiner normalen Nachricht außerhalb der Öffnungszeiten. Deine übrigen Einstellungen für geschlossenen Support gelten weiterhin. Modmail sendet die Nachricht nur einmal pro Ticket.
- **Neue Tickets:** Hinweise und Nachrichten zur eingeschränkten Erreichbarkeit werden nach der Willkommensnachricht gesendet. Ein Ticket erhält höchstens drei dieser Nachrichten. Du kannst das für jeden Eintrag ausschalten.
- **Wartezeiten:** Die geschätzte Wartezeit berücksichtigt die zusätzliche Antwortzeit und die Zeit, bis ein geschlossenes Thema wieder öffnet.
- **Öffnungszeiten:** `%openingHours%` zeigt Schließungen und besondere Öffnungszeiten an.
- **Panels:** Deine Panels werden aktualisiert, wenn ein Eintrag beginnt oder endet.

## Ankündigungen {#announcements}

Du kannst festlegen, wo der Bot die Nachricht eines Eintrags postet. Standardmäßig ist nur die erste Option eingeschaltet.

| Option                                              | Was passiert                                                                             |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Anzeigen, wenn ein Mitglied ein Ticket öffnet       | Die Nachricht wird in neuen Tickets nach der Willkommensnachricht gesendet.              |
| In offenen Tickets posten, wenn der Eintrag beginnt | Die Nachricht wird einmal in jedem Ticket gepostet, das bereits offen ist.               |
| Beginn ankündigen                                   | Die Nachricht wird in deinem Ankündigungskanal gepostet, wenn der Eintrag beginnt.       |
| Ende ankündigen                                     | Die Nachricht am Ende wird in deinem Ankündigungskanal gepostet, wenn der Eintrag endet. |

Wenn dein Bot offline ist, während ein Eintrag beginnt oder endet, postet er die Nachricht, sobald er wieder online ist, sofern seitdem weniger als 24 Stunden vergangen sind.

## Kalender-Einstellungen {#settings}

In den Kalender-Einstellungen kannst du den **Ankündigungskanal** auswählen und die [Standardnachrichten](#messages) bearbeiten.

## Kalender-Platzhalter {#placeholders}

Du kannst Kalendereinträge in allen anpassbaren Nachrichten anzeigen, zum Beispiel in deiner Ticketöffnungsnachricht.

| Platzhalter                 | Beschreibung                                                                                                                                             |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `%currentEvents%`           | Alle Einträge, die gerade aktiv sind. Gibt es keine, steht dort "Keine aktuellen Termine.".                                                              |
| `%upcomingEvents%`          | Die nächsten 5 Einträge innerhalb von 90 Tagen. Gibt es keine, steht dort "Keine anstehenden Termine.". Wöchentliche Einträge können mehrmals vorkommen. |
| `%event-1%` bis `%event-5%` | Jeweils ein Eintrag, zuerst die aktiven. Leer, wenn es nicht genug Einträge gibt.                                                                        |

Willkommensnachrichten, Panels, Nachrichten im Forum-Support und Warteschlangen-Nachrichten im Voice-Support zeigen nur Einträge für ihr eigenes Support-System an. Alle anderen Nachrichten zeigen die Einträge aller Systeme an.

## Feiertage {#public-holidays}

1. Schalte auf der Kalenderseite **An Feiertagen schließen** ein.
2. Wähle dein **Land** und, falls verfügbar, deine Region aus.
3. Wenn dein Support an einem Feiertag geöffnet ist, schalte diesen Tag in der Liste aus. Du kannst auch einen eigenen Namen eingeben, den deine Mitglieder statt des offiziellen Namens sehen.

Mit **In Platzhaltern anzeigen** legst du fest, ob Feiertage in den Kalender-Platzhaltern und in `/calendar` erscheinen. Neue Feiertage werden automatisch hinzugefügt. Die Daten stammen größtenteils von [OpenHolidays](https://www.openholidaysapi.org/en/). Für die USA, Kanada, das Vereinigte Königreich, Australien, Neuseeland, Japan, Indien, Brasilien und Mexiko gibt es nur landesweite Feiertage.

:::info
Dein Support schließt an Feiertagen nur, solange [Öffnungszeiten](/de/docs/support-bot/general/opening-hours) aktiviert sind.
:::

![Liste der Feiertage mit einem Schalter und einem eigenen Namen für jeden Tag](@site/docs/assets/support-bot/calendar-holidays-de.png)

## Bisherige Feiertage {#migration}

Wenn du schon vor der Einführung des Kalenders eigene Feiertage hinzugefügt hast, funktionieren sie weiterhin. Wenn du die Kalenderseite zum ersten Mal speicherst, kannst du sie in Kalendereinträge umwandeln. Danach ist der Support an diesen Tagen auch dann geschlossen, wenn du Öffnungszeiten oder Feiertage ausschaltest.

Nicht erkannte Daten bleiben in deiner alten Feiertagsliste. Die Kalenderseite zeigt dir, welche das sind.

## Der Befehl /calendar {#calendar-command}

Teammitglieder mit der Berechtigung **Nachrichten verwalten** können sich mit `/calendar` alle aktiven Einträge und die nächsten 10 Einträge innerhalb von 30 Tagen anzeigen lassen. Mit der Option `system` siehst du nur Einträge für ein bestimmtes Support-System. Nur das Teammitglied, das den Befehl verwendet hat, kann die Antwort sehen.

Der Befehl ist verfügbar, wenn Öffnungszeiten eingeschaltet sind oder mindestens ein Kalendereintrag aktiviert ist. Du kannst ihn auf der Seite [Bot-Konfiguration](/de/docs/support-bot/general/bot-configuration) mit **/calendar-Befehl aktivieren** ausschalten.
