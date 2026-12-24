---
sidebar_position: 4
title: "Forum-Themen: Tags, Begrüßung und Priorität"
description: "Einstellungen der Themen im Forum-Support: Forum-Tag zuordnen, eigene Willkommensnachricht je Tag festlegen und Threads als Priorität markieren."
sidebar_label: "Themen"
---

# Forum-Themen

Mit Themen machst du aus den **Tags** deines Forum-Kanals intelligentes Verhalten. Ein einzelner Forum-Kanal kann dann verschiedene Arten von Anfragen passend behandeln - zum Beispiel ein Tag "Abrechnung", der eine eigene Willkommensnachricht erhält und vorgezogen wird, während ein Tag "Allgemein" sich normal verhält.

## Funktionen {#features}

- Gib jedem Forum-Tag eine eigene **Willkommensnachricht**.
- Markiere einen Tag als **Priority**, damit Threads mit diesem Tag zuerst bearbeitet werden.
- Leite mehrere Anfragetypen ohne zusätzlichen Aufwand durch einen Forum-Kanal.

## Einrichtung {#setup}

1. Lege in Discord die Tags direkt am Forum-Kanal an (**Kanal bearbeiten → Tags**).
2. Füge den Forum-Kanal im Dashboard auf der Seite [Forum-Kanäle](https://scnx.app/glink?page=support-system/forum-support/channels) hinzu und speichere.
3. Öffne die Themen dieses Kanals und klicke auf **Topic hinzufügen**.
4. Wähle einen **Forum-Tag**, [konfiguriere](#configuration) das Thema und speichere.
5. Lade deinen Bot neu und erstelle zum Test einen Beitrag mit dem Tag.

## Konfiguration {#configuration}

Für jedes Thema kannst du Folgendes festlegen:

| Einstellung                        | Beschreibung                                                                                                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Forum-Tag**                      | Der Forum-Tag, für den dieses Thema gilt. Threads, die mit diesem Tag eröffnet werden, nutzen die Einstellungen des Themas.                                        |
| **Willkommensnachricht**           | Eine eigene Willkommensnachricht, die (angepinnt) gepostet wird, wenn ein Thread mit diesem Tag eröffnet wird, statt der Standard-Willkommensnachricht des Kanals. |
| **Als Priorität markieren**        | Wenn aktiviert, werden Threads mit diesem Tag in der [Team-Warteschlange](/de/docs/support-bot/forum-support/claiming) vor allen anderen einsortiert.              |
| **Team-Rollen**                    | Eigene Team-Rollen für diesen Tag. Sie haben Vorrang vor den Rollen des Kanals und den globalen Rollen.                                                            |
| **KI für dieses Topic aktivieren** | Schalte es aus, um Threads mit diesem Tag von [KI-Antworten](/de/docs/support-bot/forum-support/ai-deflection) auszunehmen.                                        |

:::tip Zwei Wege, Priority festzulegen
Ein Thema als Priority zu markieren ist der einfachste Weg, eine ganze Kategorie zu priorisieren. Wenn du Threads lieber danach priorisieren möchtest, **wer** sie eröffnet hat (zum Beispiel eine Rolle "Kunde"), nutze stattdessen die [Priority](/de/docs/support-bot/forum-support/configuration#priority)-Einstellungen pro Kanal - beide speisen dieselbe Warteschlange.
:::

## Häufige Probleme {#common-problems}

- **Das Thema wirkt nicht:** Das Mitglied muss den Tag beim Erstellen des Beitrags setzen. Prüfe außerdem, ob du gespeichert und den Bot neu geladen hast.
- **Ein Beitrag hat mehrere Tags mit Themen:** Nur das erste passende Thema in deiner Liste gilt. Die Reihenfolge änderst du mit den Verschiebe-Knöpfen.
- **Ein Tag lässt sich nur einmal verwenden:** Ein zweites Thema mit demselben Tag wird ignoriert.

## Verwandte Seiten {#related}

- [Forum-Support-Konfiguration](/de/docs/support-bot/forum-support/configuration)
- [Team-Warteschlange und Claiming](/de/docs/support-bot/forum-support/claiming)
