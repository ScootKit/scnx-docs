---
sidebar_position: 5.7
title: "SCNX-Dienste in Flows: Support-Bot, Voice-Support, Linked Roles und Sites"
description: "Lass Flows auf die anderen SCNX-Produkte deines Servers reagieren und sie steuern: Tickets, Voice-Support, Linked Roles und deine Website. Was du bauen kannst, wie du die Kontrolle behältst und was dich erwartet."
sidebar_label: "SCNX-Dienste"
---

# SCNX-Dienste in Flows

:::note Braucht die Beta-Version deines Bots
Die Schritte und Auslöser für SCNX-Dienste sind noch nicht in der stabilen Bot-Version. Stelle deinen Bot auf die [Public Beta](/docs/scnx/guilds/bots#beta) um, um sie zu nutzen.
:::

Flows können mit den anderen SCNX-Produkten deines Servers arbeiten. In der Auswahl für Schritte und Auslöser hat die Kategorie **SCNX** einen Abschnitt pro Produkt. Du kannst ein Ticket öffnen, wenn ein Mitglied eine Rolle bekommt, dein Team informieren, wenn ein Kunde antwortet, nach einem Kauf eine Linked Role vergeben oder einen Website-Beitrag zeitgesteuert veröffentlichen, ohne den Flow-Editor zu verlassen.

## Die vier Produkte {#products}

| Produkt                                                | Was du bauen kannst                                                                                                                 | Seite                                           |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| [Support-Bot](/docs/support-bot/intro)                 | Ein Ticket für ein neues Mitglied öffnen, einen Team-Kanal pingen, wenn ein Kunde antwortet, wöchentliche Ticket-Statistiken posten | [Support-Bot in Flows](./scnx-support.md)       |
| [Voice-Support](/docs/support-bot/voice-support/intro) | Anrufer in einem Team-Kanal ankündigen, den nächsten Anrufer automatisch annehmen, Gespräche beenden, Notizen hinzufügen            | [Voice-Support in Flows](./scnx-voice.md)       |
| Linked Roles                                           | Eine Linked Role vergeben oder entziehen und reagieren, wenn ein Mitglied sein Konto verknüpft oder trennt                          | [Linked Roles in Flows](./scnx-linked-roles.md) |
| Sites                                                  | Website-Beiträge als Entwurf, veröffentlicht oder zeitgesteuert erstellen und auf abgeschickte Website-Formulare reagieren          | [Sites in Flows](./scnx-sites.md)               |

## Verfügbarkeit {#availability}

Alle Integrationen sind für alle in jedem Tarif verfügbar, auch die SCNX-Dienste. Tarif-Limits wie Aktivitätseinheiten und Speicher gelten weiterhin. SCNX-Schritte kosten Aktivitätseinheiten wie andere Discord-Schritte. Sie können noch nicht in Marktplatz-Apps verwendet werden.

## Du behältst die Kontrolle {#control}

Ein Flow darf ein Produkt erst steuern, wenn du es erlaubst:

- Schalte **Benutzerdefinierte Bot-Abläufe erlauben** in den Einstellungen des Produkts ein. Beim Support-Bot heißt der Schalter **Benutzerdefinierte Bot-Abläufe**.
- Darunter lässt sich jede Berechtigung einzeln einschalten, zum Beispiel **Tickets öffnen** oder **Antworten und Notizen hinzufügen**. Gib einem Flow nur, was er braucht.
- Ein Schritt ohne seine Berechtigung schlägt fehl. Die Meldung nennt den Schalter, den du einschalten musst.

## Standardmäßig sicherer {#safe}

- Text, den Mitglieder oder Website-Besucher geschrieben haben, etwa Formular-Antworten und Ticket-Nachrichten, lässt sich nicht direkt in eine Mitglieds-, Rollen-, Themen- oder Ticket-Eingabe verdrahten. Die Flow-Prüfung warnt dich und bittet dich, den Wert nachzuschlagen oder einen festen Wert zu verwenden.
- Support-Auslöser haben die Option **Ereignisse aus Abläufen einbeziehen**, standardmäßig aus. Ohne sie startet ein Flow nicht durch das, was Flows selbst getan haben.
- Testläufe berühren bei SCNX-Schritten nie echte Tickets, Nachrichten, Rollen oder Beiträge. Sie liefern realistische Beispielergebnisse.

## Fehler und verspätete Ereignisse {#errors}

- Ein fehlgeschlagener SCNX-Schritt sagt im Ausführungsverlauf in deiner Bot-Sprache, was passiert ist und was du tun kannst, statt einen Code anzuzeigen.
- War dein Bot offline, werden Ereignisse danach mit ihrer ursprünglichen Zeit zugestellt. Nutze die Ausgänge **Verspätet angekommen** und **Alter des Ereignisses in Sekunden** des Auslösers, um alte Ereignisse zu überspringen, zum Beispiel mit einem **Wenn** am Anfang des Flows.

## Starter-Vorlage {#template}

Die Starter-Vorlage **Open a ticket for an onboarding role** öffnet ein Ticket, wenn ein Mitglied deine Onboarding-Rolle bekommt. Nutze sie als Grundlage für deinen eigenen Onboarding-Flow.

## Verwandte Seiten {#related}

- [Integrationen](./integrations.md)
- [Limits und Sicherheit](./limits-and-safety.md)
- [Ausführungen und Verlauf](./executions.md)
