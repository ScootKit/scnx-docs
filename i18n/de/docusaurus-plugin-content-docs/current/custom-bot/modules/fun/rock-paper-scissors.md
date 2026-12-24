---
title: "Schere Stein Papier: Befehl und Spielablauf"
sidebar_label: "Schere Stein Papier"
description: "Das Modul Schere Stein Papier im Überblick: der Befehl /rock-paper-scissors, Spiele gegen den Bot oder andere Nutzer, Einladung und erneutes Spielen."
---

# Schere Stein Papier

Lasse deine Nutzer Schere Stein Papier gegen den Bot oder andere spielen!

<ModuleOverview moduleName="rock-paper-scissors" />

## Funktionen {#features}

Schere Stein Papier ist ein einfaches Spiel, was mit nur 2 Spielern ohne andere Ausrüstung gespielt werden kann. Du kannst auf [Wikipedia](https://de.wikipedia.org/wiki/Schere,_Stein,_Papier) mehr über das Spiel und seine Regeln erfahren.
Normalerweise gibt es drei Optionen, zwischen denen gewählt werden kann: Schere, Stein und Papier - wie es der Name des Spiels sagt. Mit deinem eigenem Bot kannst du gegen den Bot oder andere Nutzer auf deinem Discord Server spielen.

## Einrichtung {#setup}

Aktiviere das Modul in [deinem SCNX-Dashboard](https://scnx.app/de/glink?page=bot/modules?query=rock-paper-scissors%26ref=scnx-app-docs). Es hat keine Konfigurationsdatei.

## Nutzung {#usage}

Ein Schere Stein Papier-Spiel kann mit dem Slash-Befehl `/rock-paper-scissors` gestartet werden - du findest mehr Informationen über den Befehl im [Befehle](#commands)-Abschnitt weiter unten.

Wenn die user (Nutzer)-Option leergelassen oder ein Bot angegeben wird, startet das Spiel automatisch im aktuellen Kanal mit der eigenen Bot-KI.
Andernfalls muss der ausgewählte Nutzer die Einladung zum Spielen gegen dich mit dem Button annehmen. Wenn er dies innerhalb zwei Minuten tut, startet das Spiel.

Die Spielnachricht hat drei Buttons: **Schere**, **Stein** und **Papier**. Spielen zwei Personen gegeneinander, wählen beide verdeckt und die Nachricht zeigt, wer schon gewählt hat. Haben beide gewählt (gegen den Bot sofort), stehen beide Entscheidungen samt Ergebnis in der Nachricht. Bei Gleichstand wählt ihr einfach neu. Nach einer entschiedenen Runde startet **Erneut spielen** die nächste. Die Buttons funktionieren 5 Minuten ab Spielbeginn.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehle                | Beschreibung                                                                                                                                             |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/rock-paper-scissors` | Dieser Befehl startet, wenn kein Nutzer oder ein Bot angegeben wurde, ein Schere Stein Papier-Spiel oder sendet eine Einladung an einen anderen Spieler. |

## Fehlerbehebung {#troubleshooting}

<details>
    <summary>Die Buttons reagieren nicht mehr</summary>
    <ul><li>Ein Spiel endet 5 Minuten nach dem Start. Führe <code>/rock-paper-scissors</code> erneut aus.</li></ul>
</details>
