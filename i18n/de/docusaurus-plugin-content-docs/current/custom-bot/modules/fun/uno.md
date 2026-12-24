---
title: "UNO auf Discord spielen: /uno und Regeln"
sidebar_label: "Uno"
description: "UNO direkt im Discord-Kanal spielen: mit /uno starten, beitreten, was die Karten machen, der Uno!-Knopf und was mit inaktiven Spielern passiert."
---

# Uno

Mit dem Uno-Modul spielen deine Mitglieder direkt im Kanal gegeneinander UNO: `/uno` eingeben, die anderen klicken auf den Beitreten-Knopf, und der Bot verteilt die Karten. Ohne App oder Website.

<ModuleOverview moduleName="uno" />

## Funktionen {#features}

Uno ist ein klassisches Kartenspiel - jetzt auch für deinen eigenen Bot verfügbar! Wenn du mehr über das Spiel erfahren möchtest, schau dir den [Wikipedia Artikel](<https://de.wikipedia.org/wiki/Uno_(Kartenspiel)>) an.

Jeder Spieler beginnt mit sieben Karten. Die anderen Spieler können nur die Anzahl der Karten jedes Spielers sehen. Wenn ein Spieler keine Karte spielen kann, muss er eine Karte ziehen. Wenn ein Spieler keine Karten mehr hat, gewinnt er das Spiel.

## Einrichtung {#setup}

Die Einrichtung ist wirklich einfach – aktiviere einfach das Modul in [deinem SCNX-Dashboard](https://scnx.app/de/glink?page=bot/modules?query=uno%26ref=scnx-app-docs) und schon kann es losgehen!

## Verwendung {#usage}

Um ein Uno-Spiel zu starten, führe den Slash-Befehl `/uno` aus - andere Spieler können dann über den Knopf „Spiel beitreten" beitreten. Das Spiel beginnt nach 3 Minuten oder sobald der Benutzer, der den Befehl ausgeführt hat, auf „Spiel sofort starten" klickt. Es braucht mindestens zwei Spieler.

:::tip Spiel-Thread
Es ist am besten, einen Thread für Spieldiskussionen zu erstellen, damit der Kanal nicht zu voll mit spielbezogenen Nachrichten wird.
:::

Inaktive Spieler werden nach 60 Sekunden, nachdem sie an die Reihe gekommen sind, verwarnt und nach weiteren 60 Sekunden aus dem Spiel entfernt.

Eine Partie kann bis zu 30 Minuten dauern. Danach funktionieren die Knöpfe nicht mehr.

### Wie spiele ich UNO auf Discord? {#how-to-play}

Spieler können nur Karten spielen, die dem aktuellen Wert oder der aktuellen Farbe der zuletzt gespielten Karte entsprechen. Ausnahmen gelten für die Sonderkarten „Farbwahl".

In den meisten Fällen verwendet jeder Spieler eine Karte, indem er eine Karte aus seinem Kartenstapel auswählt, wonach der nächste Spieler an der Reihe ist - beachte, dass die Zugreihenfolge mithilfe der Sonderkarte „Reverse" umgekehrt werden kann.

### Karten und Spezialeffekte {#cards}

Es gibt normale Zahlenkarten von 0-9 in den Farben Blau, Grün, Rot und Gelb sowie Sonderkarten. Zu den Sonderkarten gehört die „Farbwahl", mit der eine gewünschte Farbe für die nächste Karte ausgewählt werden kann; „Reverse", was die Spielrichtung ändert; und „Überspringen", wodurch der nächste Spieler übersprungen wird.

Außerdem gibt es noch die Karten „Ziehe 2" und „Farbwahl und ziehe 4": Dadurch wird der nächste Spieler gezwungen, zwei oder vier Karten zu ziehen, sofern er nicht auch eine dieser Karten in seinem Kartenstapel hat. Hat er eine solche Karte, kann er damit die Anzahl der zu ziehenden Karten erhöhen und an den nächsten Spieler weitergeben, wo sich der ganze Vorgang wiederholt.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                | Beschreibung                                                                                                                                   |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `/uno`                                | Startet ein Uno-Spiel im aktuellen Kanal. Weitere Informationen zur Funktionsweise findest du im [Abschnitt zur Verwendung](#usage) oben.      |
| Challenge to Uno (Nutzer-Kontextmenü) | Rechtsklick auf einen Nutzer und "Apps" > "Challenge to Uno" wählen, um wie mit `/uno` eine Uno-Runde zu starten und diesen Nutzer einzuladen. |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Fehlerbehebung {#troubleshooting}

<details>
    <summary>Wie kann ich eine Karte spielen / Wo ist mein Kartendeck?</summary>
    <li>Du kannst eine neue Nachricht mit deinem aktuellen Kartendeck und einem Knopf zum Aktualisieren erhalten, indem du auf den Knopf „Eigene Karten ansehen" in der ursprünglichen Spielnachricht klickst.</li>
</details>
<details>
    <summary>Der Bot sagt: "⚠️️ Du musst den Uno!-Button nutzen, bevor du die vorletzte Karte legst!" - aber wieso?</summary>
    <li>Du musst zuerst auf den "Uno!"-Knopf der ursprünglichen Spielnachricht klicken, bevor du deine vorletzte Karte ausspielst. Das gilt nicht für das Ausspielen der letzten Karte.</li>
</details>
