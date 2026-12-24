---
title: "Duell-Modul: Spielregeln und Befehle"
sidebar_label: "Duell"
description: "Erklärt den Befehl /duel und die drei Aktionen Waffe nutzen, Abwehren und Waffe laden. Das Modul hat keine Konfigurationsdatei. Mit Ablauf einer Runde und Einladung."
---

# Duell

Lasse Benutzer das Spiel "Duell" auf deinem Discord spielen.

<ModuleOverview moduleName="duel" />

## Funktionen {#features}

- Fordere einen anderen Benutzer zu einem rundenbasierten Duell-Spiel heraus.
- Einfache Spielmechanik mit drei Aktionen: Waffe nutzen, Abwehren und Waffe laden.
- Interaktives, Button-basiertes Gameplay direkt in Discord.
- Einladungssystem mit Optionen zum Annehmen/Ablehnen und automatischem Ablauf.

## Einrichtung {#setup}

1. Aktiviere das Modul in [deinem SCNX-Dashboard](https://scnx.app/de/glink?page=bot/modules?query=duel%26ref=scnx-app-docs).
2. Keine weitere Konfiguration erforderlich. Das Modul besitzt keine Konfigurationsdatei.

## Nutzung {#usage}

Verwende den Befehl `/duel`, um einen anderen Benutzer herauszufordern. Der herausgeforderte Benutzer hat 2 Minuten Zeit, die Einladung anzunehmen oder abzulehnen.

Sobald das Spiel beginnt, wählen beide Spieler in jeder Runde eine von drei Aktionen durch das Klicken von Buttons aus:

- **Waffe nutzen** - Schieße auf dein Gegenüber. Dafür brauchst du mindestens eine geladene Patrone. Du gewinnst, wenn die andere Person in derselben Runde gerade nachlädt.
- **Abwehren** - Weiche einem Schuss aus. Viermal hintereinander abzuwehren ist sicher, ab der fünften Abwehr in Folge kommt ein Schuss durch.
- **Waffe laden** - Lade eine Patrone nach. Mehr als 5 Patronen passen nicht in deine Waffe. Während du lädst, bist du verwundbar.

Beide wählen verdeckt. Haben beide gewählt, wird die Runde aufgelöst und die nächste beginnt. Schießen beide gleichzeitig, wird niemand getroffen. Ein Duell dauert samt Einladung höchstens 10 Minuten. Dich selbst kannst du nicht herausfordern.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                    | Beschreibung                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `/duel user:<User>`       | Fordere einen anderen Benutzer zu einem Duell heraus.                                                                     |
| Duel (Nutzer-Kontextmenü) | Rechtsklick auf einen Nutzer und "Apps" > "Duel" wählen, um ihn zu einem Duell herauszufordern. Funktioniert wie `/duel`. |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Fehlerbehebung {#troubleshooting}

<details>
    <summary>Die Einladung ist abgelaufen</summary>
    <ul>
        <li>Der herausgeforderte Benutzer hat 2 Minuten Zeit, die Einladung anzunehmen. Danach läuft sie automatisch ab.</li>
    </ul>
</details>
