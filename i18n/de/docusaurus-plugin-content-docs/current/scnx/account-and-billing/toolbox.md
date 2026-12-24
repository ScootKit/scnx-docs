---
sidebar_position: 1
title: "SCNX Werkzeuge: Zeitstempel, Level-XP und GLinks"
sidebar_label: "Werkzeuge"
description: "Die SCNX Werkzeuge im Überblick: Zeitstempel-Ersteller mit allen Formaten, Level-XP-Rechner samt Tipps sowie der GLink-Ersteller für Dashboard-Links."
---

# Werkzeuge

Die SCNX Werkzeuge sind eine Ansammlung von hilfreichen Werkzeugen, um dein Leben als professioneller Discord-Nutzer
einfacher zu machen.

<IncludedInPlan data={{PROFESSIONAL: true, UNLIMITED: true, STARTER: true}} />

## Zeitstempel-Ersteller {#timestamp-generator}

Nutze den Zeitstempel-Generator, um Daten und Zeitpunkte in Nachrichten auf Discord einzufügen. Der Zeitpunkt wird immer
in der Zeitzone des Endnutzers angezeigt - keine Verwirrung mit den ganzen Zeitzonen mehr. Wähle einfach einen Zeitpunkt
im [Zeitstempel-Generator-Werkzeug](https://scnx.app/de/user/tools?page=timestamp-generator), wähle das passende Format, kopiere das Ergebnis und füge es in Discord
ein. Die Zeit wird angezeigt, sobald die Nachricht abgesendet wurde.

Hier sind alle verfügbaren Formate:

| Format                       | Beispiel                        |
| ---------------------------- | ------------------------------- |
| Kurze Zeit                   | 09:52                           |
| Lange Zeit                   | 09:52:29                        |
| Kurzes Datum                 | 30.08.2023                      |
| Langes Datum                 | 30. August 2023                 |
| Kurzes Datum/Zeit (Standard) | 30. August 2023 09:52           |
| Langes Datum/Zeit            | Mittwoch, 30. August 2023 09:52 |
| Relative Zeit                | vor 3 Minuten                   |

## SCNX Level-XP-Rechner {#level-generator}

Der [Level-XP-Rechner](https://scnx.app/de/user/tools?page=level-calculator) zeigt, wie viel XP jemand braucht, um im
Levelsystem deines Custom-Bots ein bestimmtes Level zu erreichen. Das Werkzeug bringt dich inzwischen zum
[Level-Simulator](/docs/custom-bot/modules/community/levels#level-simulator): Trage dort deine Einstellungen ein und er
berechnet die Werte für deine Levelkurve.

### Hilfreiche Tipps & Tricks für dein Level-System

- Jeder Nutzer startet bei Level 1. Ist **Von Level 0 starten?** eingeschaltet, wird das erste Level als 0 angezeigt.
- Wie viel XP ein Level kostet, bestimmst du über die [Levelkurve](/docs/custom-bot/modules/community/levels#level-curves),
  auch mit einer eigenen Formel. Außerdem kannst du anpassen, wie viel XP Nutzer verdienen.
- Die Berechnung sagt dir nicht, wie viele Nachrichten man für ein Level braucht.
- Wir empfehlen dir, das XP deines Servers regelmäßig zurückzusetzen, damit auch neue Mitglieder hohe Platzierungen
  erreichen können - gib aber älteren, aktiveren Nutzern etwas Kleines im Gegenzug :heart:

## SCNX GLink-Ersteller {#glink-generator}

So genannte "GLink"s werden oft verwendet, um Nutzer auf SCNX zu einer bestimmten Ressource im Dashboard zu leiten.
Um einen GLink zu erstellen, öffne zunächst eine Seite auf scnx.app mit deinem Server. Kopiere dann die
vollständige URL der Seite und füge sie in
das [GLink-Ersteller-Werkzeug](https://scnx.app/de/user/tools?page=glink-generator) ein. Das Ergebnis kannst du dann mit
jedem teilen - sie können dann dieselbe Seite, die du mit deinem Server offen hattest, mit ihrem Server öffnen.
