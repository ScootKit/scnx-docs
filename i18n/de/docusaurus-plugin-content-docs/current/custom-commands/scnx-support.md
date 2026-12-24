---
sidebar_position: 5.8
title: "Support-Bot in Flows: Tickets, Modmail und Forum-Support"
description: "Support-Tickets aus einem Flow öffnen, schließen und beantworten, auf Kundenantworten und wartende Tickets reagieren und Ticket-Daten lesen. Berechtigungen, Ticket-Felder und Limits."
sidebar_label: "Support-Bot in Flows"
---

# Support-Bot in Flows

:::note Braucht die Beta-Version deines Bots
Die Schritte und Auslöser für SCNX-Dienste sind noch nicht in der stabilen Bot-Version. Stelle deinen Bot auf die [Public Beta](/docs/scnx/guilds/bots#beta) um, um sie zu nutzen.
:::

Flows können auf Tickets des [Support-Bots](/docs/support-bot/intro) reagieren und sie steuern. Diese Seite gehört zu [SCNX-Dienste in Flows](./scnx-services.md); die anderen Produkte sind [Voice-Support](./scnx-voice.md), [Linked Roles](./scnx-linked-roles.md) und [Sites](./scnx-sites.md).

## Was du bauen kannst {#use-cases}

- **Onboarding-Ticket:** Wenn ein Mitglied deine Onboarding-Rolle bekommt, öffne ein Ticket für es. Die Starter-Vorlage **Open a ticket for an onboarding role** macht genau das.
- **Benachrichtigungen:** Poste in einem Team-Kanal, wenn ein Kunde geantwortet hat oder ein Ticket auf eine Antwort wartet.
- **Wöchentliche Statistiken:** Hole zeitgesteuert die Support-Statistiken und poste sie.
- **Aufräumen:** Setze Tickets in die Warteschleife, verschiebe sie in ein anderes Thema, füge eine Team-Notiz hinzu oder schließe Tickets, die zu einer Suche passen.

## Ticket-Arten {#types}

Jeder Auslöser und jeder Schritt lässt dich wählen, welche Ticket-Arten er abdeckt: **Modmail**, **Ticket-System** und **Forum-Support**. Lass die Liste leer, um alle abzudecken. Manche Schritte funktionieren nur für einige Arten, zum Beispiel die Warteschleife (nur Ticket-System und Forum-Support) oder das Hinzufügen eines Mitglieds zu einem Ticket-Kanal (nur Ticket-System). Die Beschreibung des Schritts in der [Referenz](#reference) sagt, welche.

## Berechtigungen {#permissions}

Schalte zuerst **Benutzerdefinierte Bot-Abläufe** in den Einstellungen des Support-Bots ein. Darunter lässt sich jede Berechtigung einzeln einschalten:

| Berechtigung                     | Nötig für                                                                                                         |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Tickets öffnen                   | Ein Ticket öffnen                                                                                                 |
| Tickets schließen und übernehmen | Tickets schließen, übernehmen, in die Warteschleife setzen, zurückholen und verschieben sowie Prioritäts-Schritte |
| Antworten und Notizen hinzufügen | Dem Kunden antworten und Team-Notizen hinzufügen                                                                  |
| Admin-Aktionen                   | Ein Ticket umbenennen, Mitglieder hinzufügen oder entfernen, Mitglieder sperren                                   |
| Transkript (Team)                | Transkript-Links mit der Team-Ansicht                                                                             |

Ein Schritt ohne seine Berechtigung schlägt mit einer Meldung fehl, die den Schalter nennt. Das Kontrollmodell steht unter [SCNX-Dienste in Flows](./scnx-services.md#control), die [Limits](./limits-and-safety.md) für Flows ebenfalls.

## Ticket-Felder {#ticket-fields}

Ein Ticket kommt in einem Flow als Ticket-Handle an. Ein Handle stammt aus einem Support-Auslöser oder aus einem Schritt, der ein Ticket öffnet, findet oder liest, und du verdrahtest es mit dem nächsten Support-Schritt. Du kannst eines nicht eintippen oder aus Text bauen, deshalb kann kein Mitglied durch Tippen einer Nummer das Ticket einer anderen Person ansprechen.

Diese Felder eines Tickets kannst du lesen: **Nummer**, **Art**, **Status**, **Thema**, **Kanal**, **Kunde**, **Geöffnet von**, **Übernommen von** und **Eigener Name**. Mitglieder und Kanäle sind direkt in **Nachricht senden** und anderen Schritten nutzbar.

### Speichernutzung {#storage}

Damit diese Felder lesbar bleiben, merkt sich der Bot sie verschlüsselt bis 14 Tage nach dem Schließen eines Tickets oder 30 Tage nach seinem letzten Ereignis, solange es noch offen ist. Früher gelöscht werden sie, wenn

- der Support-Dienst eine Stunde lang ausgeschaltet war,
- seine Daten gelöscht werden, zum Beispiel wenn ein Ticket oder Mitglied im Support-Bot gelöscht wird,
- der Bot deinen Server verlässt.

Ein Feld kann leer sein, zum Beispiel bei einem Ticket, das der Bot nie gesehen hat. Lies es mit dem Schritt **Support-Ticket abrufen** erneut aus.

## Standardmäßig sicher {#safe}

- Formular-Antworten und Ticket-Nachrichten lassen sich nicht direkt in eine Mitglieds-, Themen- oder Ticket-Eingabe verdrahten. Schlage den Wert mit einem Schritt nach oder verwende einen festen Wert.
- Ein Thema, das Mitglieder nicht selbst öffnen können, funktioniert nur, wenn du es fest in den Flow tippst, nicht wenn du es verbindest.
- Support-Auslöser haben **Ereignisse aus Abläufen einbeziehen**, standardmäßig aus.
- Verspätet angekommene Ereignisse tragen **Verspätet angekommen** und **Alter des Ereignisses in Sekunden**, damit du alte überspringen kannst.

## Limits beim Öffnen von Tickets {#limits}

Ein Flow, der zu schnell Tickets öffnet, zum Beispiel in einer Schleife, stößt an die Ticket-Limits. Seine Schritte **Support-Ticket öffnen** werden dann für kurze Zeit pausiert und am Flow wird ein Hinweis angezeigt. Behebe die Schleife oder füge eine Bedingung hinzu, damit nur bei Bedarf ein Ticket geöffnet wird.

## Auslöser und Schritte {#reference}

Die vollständigen Listen mit allen Eingaben und Ausgängen werden aus dem Bot erzeugt:

- [Support-Bot-Auslöser](./reference/triggers/scnx-services/scnx-support.md), zum Beispiel [Support-Ticket geöffnet](./reference/triggers/scnx-services/scnx-support.md#sx-support--ticket-opened), [Kunde hat geantwortet](./reference/triggers/scnx-services/scnx-support.md#sx-support--customer-replied), [Wartet auf Antwort](./reference/triggers/scnx-services/scnx-support.md#sx-support--waiting-for-response) und [Support-Formular abgeschickt](./reference/triggers/scnx-services/scnx-support.md#sx-support--form-submitted)
- [Support-Bot-Schritte](./reference/actions/scnx-services/scnx-support.md), zum Beispiel [Support-Ticket öffnen](./reference/actions/scnx-services/scnx-support.md#sx-support--open-ticket), [Dem Kunden antworten](./reference/actions/scnx-services/scnx-support.md#sx-support--reply-to-customer), [Support-Ticket abrufen](./reference/actions/scnx-services/scnx-support.md#sx-support--get-ticket) und [Support-Statistiken abrufen](./reference/actions/scnx-services/scnx-support.md#sx-support--get-analytics)
