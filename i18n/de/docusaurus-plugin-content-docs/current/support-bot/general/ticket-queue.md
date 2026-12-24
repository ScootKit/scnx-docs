---
sidebar_position: 2.6
title: "Ticket-Warteschlange: Tickets der Reihe nach"
sidebar_label: "Ticket-Warteschlange"
description: Reihe neue Tickets in eine Warteschlange ein, lass dein Team mit einem Klick das nächste beanspruchen und zeige Mitgliedern ihre Position.
---

# Ticket-Warteschlange

Mit der Ticket-Warteschlange beansprucht dein Team immer das nächste Ticket, statt sich selbst eins auszusuchen. So werden ältere Tickets zuerst beantwortet, und Mitglieder sehen, wie lange sie noch warten müssen.

Die Warteschlange gibt es für [Modmail](/de/docs/support-bot/modmail/intro) und das [Ticket-System](/de/docs/support-bot/ticket-system/intro). Du aktivierst sie für jedes System einzeln.

## Funktionen {#features}

- Zeige deinem Team alle wartenden Tickets in einem Kanal.
- Beanspruche das nächste Ticket mit einem Klick.
- Zeige Mitgliedern ihre Position in der Warteschlange und die geschätzte Wartezeit.
- Bevorzuge bestimmte Rollen oder Themen.
- Begrenze, wie viele Tickets ein Teammitglied gleichzeitig beanspruchen kann.

## Einrichtung {#setup}

1. Erstelle einen Textkanal, den nur dein Team sehen kann.
2. Öffne die Claiming-Seite deines Support-Systems im Dashboard: [Modmail](https://scnx.app/glink?page=support-system/modmail/claiming) oder [Ticket-System](https://scnx.app/glink?page=support-system/ticket-system/claiming).
3. Aktiviere **Ticket-Claiming aktivieren?**. Die Warteschlange funktioniert nur mit Ticket-Claiming.
4. Aktiviere **Ticket-Warteschlange aktivieren?** und wähle deinen Kanal als **Panel-Kanal der Warteschlange** aus.
5. Speichere deine Änderungen.

Bereits offene Tickets, die noch niemand beansprucht hat, werden automatisch in die Warteschlange aufgenommen.

![Einstellungen der Ticket-Warteschlange im Dashboard](@site/docs/assets/support-bot/queue-settings-de.png)

## So funktioniert die Warteschlange {#how-it-works}

1. Ein Mitglied öffnet ein Ticket. Der Bot nimmt es in die Warteschlange auf, kündigt es im Panel-Kanal an und teilt dem Mitglied seine Position mit.
2. Ein Teammitglied klickt im Panel auf **Nächstes beanspruchen**. Der Bot weist ihm das erste Ticket in der Warteschlange zu, auf dessen Thema es Zugriff hat.
3. Der Bot teilt dem Mitglied mit, wer sich um das Ticket kümmert, und die anderen Tickets rücken auf.

Dein Team kann wartende Tickets lesen, aber erst antworten, nachdem es sie beansprucht hat. Wenn du nicht zugewiesene Tickets ausblendest, erreicht dein Team wartende Tickets nur über das Panel.

### Reihenfolge der Tickets {#order}

- Tickets mit Priorität kommen zuerst. Bei gleicher Priorität kommt das älteste Ticket zuerst.
- Gibt ein Teammitglied ein Ticket ab, kehrt es an seine ursprüngliche Position zurück. Der Bot bietet es demselben Teammitglied 10 Minuten lang nicht erneut an.
- Pausierte Tickets behalten ihre Position, können aber erst beansprucht werden, wenn sie fortgesetzt werden.
- Wieder geöffnete Modmail-Tickets werden am Ende der Warteschlange eingereiht.

## Warteschlangen-Panel {#panel}

Das Panel zeigt die wartenden Tickets mit Position, Thema, Mitglied und bisheriger Wartezeit. Tickets mit Priorität sind mit einem Stern markiert. Der Bot hält das Panel aktuell.

| Button                | Was er macht                                            |
| --------------------- | ------------------------------------------------------- |
| Nächstes beanspruchen | Weist dir das nächste verfügbare Ticket zu.             |
| Meine Tickets         | Zeigt dir die offenen Tickets, die du beansprucht hast. |

## Befehle {#commands}

| Befehl                                      | Beschreibung                                                   |
| ------------------------------------------- | -------------------------------------------------------------- |
| `/ticket queue next`, `/modmail queue next` | Beansprucht das nächste Ticket, wie **Nächstes beanspruchen**. |
| `/ticket queue view`, `/modmail queue view` | Zeigt die wartenden Tickets, die du beanspruchen kannst.       |

Die Befehle sind nur verfügbar, solange die Warteschlange für das Support-System aktiviert ist.

## Einstellungen {#settings}

| Einstellung                                           | Beschreibung                                                                                                                                                                                             |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Panel-Kanal der Warteschlange                         | Der Kanal für das Panel und die Ankündigungen neuer Tickets. Nur dein Team sollte Zugriff darauf haben.                                                                                                  |
| Rollen, die die Warteschlange überspringen dürfen     | Mitglieder mit einer dieser Rollen können jedes Ticket direkt beanspruchen. Mitglieder mit der Berechtigung **Administrator** können das immer. Alle anderen müssen **Nächstes beanspruchen** verwenden. |
| Prioritätsrollen                                      | Tickets von Mitgliedern mit einer dieser Rollen werden vor anderen Tickets eingereiht.                                                                                                                   |
| Maximal beanspruchte Tickets pro Teammitglied         | Teammitglieder mit so vielen offenen Tickets können **Nächstes beanspruchen** erst wieder verwenden, wenn sie ein Ticket schließen oder abgeben. Mit 0 gibt es kein Limit.                               |
| Im Panel aufgelistete Tickets                         | Wie viele Tickets im Panel angezeigt werden, von 1 bis 25. Warten mehr Tickets, zeigt das Panel ihre Anzahl.                                                                                             |
| Neue Tickets ankündigen                               | Der Bot kündigt jedes neue Ticket im Panel-Kanal an und pingt die Team-Rollen des Themas.                                                                                                                |
| Mitgliedern ihre Position in der Warteschlange zeigen | Mitglieder erhalten eine Nachricht mit ihrer Position und der geschätzten Wartezeit, im Ticket-System im Ticket-Kanal und bei Modmail als Direktnachricht. Der Bot aktualisiert sie, während sie warten. |

Um ein ganzes Thema zu bevorzugen, aktiviere **Priorität in der Warteschlange** in den Einstellungen des Themas.

:::note
Die geschätzte Wartezeit wird nur angezeigt, wenn die [geschätzte Wartezeit](/de/docs/support-bot/general/estimated-wait-time) aktiviert ist.
:::

## Nachrichten {#messages}

| Nachricht                                       | Wann sie verwendet wird                                                                         |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Nachricht mit der Position in der Warteschlange | Wenn ein Ticket in die Warteschlange kommt. Sie wird aktualisiert, während das Mitglied wartet. |
| Nachricht bei beanspruchtem Ticket              | Ersetzt die Positionsnachricht, wenn ein Teammitglied das Ticket beansprucht.                   |
| Nachricht bei pausiertem Ticket                 | Ersetzt die Positionsnachricht, solange das Ticket pausiert ist.                                |

In der Nachricht mit der Position kannst du diese Platzhalter verwenden:

| Platzhalter                  | Beschreibung                                      |
| ---------------------------- | ------------------------------------------------- |
| `%position%`                 | Die Position des Tickets in der Warteschlange.    |
| `%estimatedWaitTime%`        | Die geschätzte Wartezeit, zum Beispiel `~45 Min`. |
| `%estimatedWaitTimeMinutes%` | Die geschätzte Wartezeit in Minuten.              |

Schreibe die geschätzte Wartezeit in eine eigene Zeile. Gibt es keine Schätzung, entfernt der Bot diese Zeile.

## Statistiken {#statistics}

Auf der Seite [Analytics](/de/docs/support-bot/general/analytics) siehst du, wie viele Tickets gerade warten, wie lange Tickets im Durchschnitt gewartet haben und wie viele über die Warteschlange oder durch Überspringen beansprucht wurden.

## Anwendungsbeispiel {#use-cases}

- [Arbeitsablauf im Support-Team mit Zuweisung, Warteschlange und Feedback](/de/docs/use-cases/support-team-workflow)
