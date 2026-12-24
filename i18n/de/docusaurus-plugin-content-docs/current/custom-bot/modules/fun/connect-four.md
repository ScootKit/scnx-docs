---
title: "Vier gewinnt: Spielablauf und Slash-Befehl"
sidebar_label: "Vier gewinnt"
description: "Beschreibt den Befehl /connect-four mit der Option field_size, den Ablauf einer Partie Vier gewinnt per Buttons und den zugehörigen Kontextmenü-Befehl."
---

# Vier gewinnt

Lasse deine Nutzer gegen andere Vier gewinnt spielen!

<ModuleOverview moduleName="connect-four" />

## Funktionen {#features}

Vier gewinnt ist ein sehr altes Spiel - erfahre mehr über es auf [Wikipedia](https://de.wikipedia.org/wiki/Vier_gewinnt). Standardmäßig wird auf einem 7x6 Feld gespielt, auf dem zwei Spieler mit Hilfe von Marken
Züge spielen, indem sie die Marken auf die Felder fallen lassen. Der Spieler, der zuerst vier Marken in einer Reihe hat, gewinnt.

## Einrichtung {#setup}

Aktiviere das Modul in [deinem SCNX-Dashboard](https://scnx.app/de/glink?page=bot/modules?query=connect-four%26ref=scnx-app-docs). Es hat keine Konfigurationsdatei.

## Verwendung {#usage}

Ein Vier gewinnt-Spiel kann mit dem Slash-Befehl `/connect-four` gestartet werden - du kannst im [Befehle](#commands)-Abschnitt mehr über ihn erfahren.
Wenn ein Nutzer den Befehl ausgeführt hat, muss der ausgewählte Nutzer die Einladung mit dem Button annehmen. Wenn er dies innerhalb zwei Minuten tut, startet das Spiel.

Nach dem Akzeptieren sendet der Bot eine Nachricht mit dem Spielfeld und Knöpfe, nummeriert von 1 bis zur Spielfeld-Größe.
Beide Spieler nehmen nun Züge vor, indem sie die Marken durch Klicken auf die Knöpfe auf das Feld fallen lassen.
Die Marken fallen zur tiefstmöglichen Position in der gewählten Spalte, genau wie im echten Vier gewinnt.

Wer zuerst vier Marken der eigenen Farbe in einer Linie hat, gewinnt, egal ob waagerecht, senkrecht oder diagonal. Eine Person spielt Rot, eine Blau, wer beginnt, ist Zufall. Eine Partie dauert nach dem Annehmen höchstens 10 Minuten. Dich selbst oder einen Bot kannst du nicht herausfordern.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                         | Beschreibung                                                                                                                                                                                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/connect-four`                                | Dieser Befehl startet ein Vier gewinnt-Spiel gegen den ausgewählten Nutzer. Mit der Option `field_size` kannst du jede Zahl von 4 bis 10 wählen. Sie legt die Zahl der Spalten fest (Standard 7), das Feld hat immer eine Zeile weniger. |
| Challenge to Connect Four (Nutzer-Kontextmenü) | Rechtsklick auf einen Nutzer und "Apps" > "Challenge to Connect Four" wählen, um ihn zu einer Partie herauszufordern. Funktioniert wie `/connect-four` mit der Standard-Spielfeldgröße.                                                            |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.
