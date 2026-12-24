---
sidebar_position: 1
title: Über das Ticket-System
description: Ein leistungsstarkes kanalbasiertes Discord-Ticket-System mit Claiming, Auto-Close, Formularen, Feedback, Statistiken und mehr  - powered by SCNX.
inline_guides: [discord-customer-support-bot]
---

# Über das Ticket-System

:::info Auf der Suche nach einem Starter-Guide?
Für einen schnellen und unkomplizierten Einstieg in das Ticket-System für dich und deine Teammitglieder empfehlen wir dir unseren [Starter-Guide (Ticket-System 101)](/de/docs/support-bot/ticket-system/basics).
:::

:::tip Kundensupport auf Discord aufbauen?
In unserem Guide [Kundensupport auf Discord mit dem Support-Bot](https://scnx.xyz/de/guides/discord-customer-support-bot) zeigen wir dir den ganzen Ablauf Schritt für Schritt.
:::

## Wie funktioniert das Ticket-System?

Das Ticket-System erstellt für jede Support-Anfrage einen privaten Kanal auf deinem Discord-Server. Nutzer öffnen Tickets über Knöpfe, Dropdown-Menüs oder Slash-Befehle - und dein Team antwortet direkt im Ticket-Kanal. Jedes Ticket ist isoliert, organisiert und wird automatisch protokolliert.

## Funktionen auf einen Blick {#key-features}

- **Knöpfe & Dropdown-Menüs**: Lass Nutzer Tickets aus einer Nachricht in beliebigen Kanälen öffnen - mit Knöpfen oder Dropdowns.
- **Ticket-Themen**: Leite Tickets an das richtige Team, die richtige Kategorie und den richtigen Kanal basierend auf dem gewählten Thema weiter.
- **Ticket-Claiming**: Weise Tickets bestimmten Teammitgliedern zu. Sperre Kanäle bis zum Claiming, verstecke nicht zugewiesene Tickets und mehr.
- **Formulare**: Verlange, dass Nutzer ein Formular ausfüllen, bevor sie ein Ticket erstellen. Sperre den Kanal, bis das Formular eingereicht ist.
- **Limits pro Thema**: Lege fest, wie viele Tickets ein Nutzer pro Thema offen haben kann. Gilt, solange "Insgesamt nur ein Ticket pro Nutzer erlauben" aus ist.
- **Automatisches Schließen & Erinnerungen**: Schließe Tickets nach Inaktivität automatisch, sende Warnungen und erinnere Teammitglieder an unbeantwortete Tickets.
- **Support-Feedback**: Sammle Sternebewertungen und eigenes Feedback von Nutzern nach dem Schließen ihrer Tickets.
- **Öffnungszeiten & Feiertage**: Konfiguriere, wann dein Team verfügbar ist. Erkenne Feiertage automatisch.
- **Statistiken**: Verfolge Antwortzeiten, Schließungszeiten, aktive Teammitglieder und mehr - im Dashboard oder mit `/analytics`.
- **Und vieles mehr**: Ticket-Pausierung, zusätzliche Mitglieder, Statistik-Kanäle, KI-Zusammenfassungen, geschätzte Wartezeiten und Wartungsmodus.

## Erste Schritte {#getting-started}

Du brauchst ein SCNX-Konto, deinen Server in SCNX und einen laufenden [Support-Bot](/de/docs/support-bot). Lege auf deinem Discord-Server an:

- eine Kategorie für neue Tickets,
- eine Rolle für dein Team,
- einen privaten Log-Kanal,
- einen Kanal, in dem Mitglieder Tickets öffnen.

Dann:

1. Öffne die [Konfiguration](/de/docs/support-bot/ticket-system/configuration#main-configuration) und aktiviere das Ticket-System.
2. Wähle deine Ticket-Kategorie, die Teammitglieder-Rollen und den Log-Kanal.
3. Füge eine [Ticket-Öffnungsnachricht](/de/docs/support-bot/ticket-system/configuration#ticket-open-messages) für deinen Ticket-Kanal hinzu. Darüber öffnen Mitglieder ein Ticket.
4. Optional: Erstelle [Ticket-Themen](/de/docs/support-bot/ticket-system/ticket-topics) und aktiviere das [Claiming](/de/docs/support-bot/ticket-system/claiming).
5. Speichere und lass das Dashboard deinen Bot neu laden.
6. Öffne ein Testticket, antworte mit einem Konto mit der Team-Rolle und schließe es mit `/ticket close`.
7. Teile den [Starter-Guide](/de/docs/support-bot/ticket-system/basics) mit deinem Team.

## Häufige Probleme {#common-problems}

- **Keine Öffnungsnachricht im Kanal:** Prüfe, ob bei der Nachricht ein Kanal ausgewählt ist, der Bot dort schreiben darf und du den Bot nach dem Speichern neu geladen hast.
- **Ticket kann nicht erstellt werden:** Prüfe, ob die Ticket-Kategorie existiert, nicht voll ist und der Bot darin Kanäle verwalten darf.
- **Ein Mitglied hat angeblich schon ein Ticket:** "Insgesamt nur ein Ticket pro Nutzer erlauben" oder ein Themen-Limit ist aktiv. Schließe zuerst das alte Ticket.
- **Dein Team sieht Tickets nicht:** Prüfe die Teammitglieder-Rollen, die Rollen-Überschreibung des Themas und die [Claiming-Einstellungen](/de/docs/support-bot/ticket-system/claiming#common-problems).

Mehr Hilfe findest du unter [Fehlerbehebung](/de/docs/support-bot/troubleshooting).

## Anwendungsbeispiel {#use-cases}

- [Produktsupport mit Tickets, KI-Antworten und Öffnungszeiten](/de/docs/use-cases/product-support)
