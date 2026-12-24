---
sidebar_position: 5.9
title: "Voice-Support in Flows: Warteschlange, Anrufer und Gespräche"
description: "Die Voice-Support-Warteschlange aus einem Flow verfolgen, Anrufer deinem Team ankündigen, den nächsten Anrufer annehmen, Gespräche beenden und Notizen hinzufügen."
sidebar_label: "Voice-Support in Flows"
---

# Voice-Support in Flows

:::note Braucht die Beta-Version deines Bots
Die Schritte und Auslöser für SCNX-Dienste sind noch nicht in der stabilen Bot-Version. Stelle deinen Bot auf die [Public Beta](/docs/scnx/guilds/bots#beta) um, um sie zu nutzen.
:::

Flows können die Warteschlange des [Voice-Supports](/docs/support-bot/voice-support/intro) verfolgen und Anrufer und Gespräche verwalten. Diese Seite gehört zu [SCNX-Dienste in Flows](./scnx-services.md); die anderen Produkte sind [Support-Bot](./scnx-support.md), [Linked Roles](./scnx-linked-roles.md) und [Sites](./scnx-sites.md).

## Was du bauen kannst {#use-cases}

- **Anrufer ankündigen:** Poste in einem Team-Kanal, wenn ein Anrufer der Warteschlange beitritt, damit dein Team weiß, dass jemand wartet.
- **Nächsten Anrufer automatisch annehmen:** Wenn ein Teammitglied einen Support-Kanal betritt, hole den nächsten wartenden Anrufer in sein Gespräch.
- **Gespräche beenden:** Beende ein Gespräch aus einem Flow, zum Beispiel nach einem Zeitlimit.
- **Notizen und Prioritäten:** Füge einem Gespräch eine Notiz hinzu oder gib einem wartenden Anrufer Priorität, zum Beispiel für Mitglieder mit einer bestimmten Rolle.

## Kontrolle und Sicherheit {#control}

Voice-Schritte funktionieren erst, wenn du **Benutzerdefinierte Bot-Abläufe** in den Einstellungen des Support-Bots einschaltest, und jede Berechtigung darunter lässt sich einzeln einschalten. Die meisten Voice-Schritte brauchen **Tickets schließen und übernehmen**; einen Anrufer aus dem Warteschlangen-Kanal zu trennen braucht zusätzlich **Admin-Aktionen**. Ein Schritt ohne seine Berechtigung schlägt mit einer Meldung fehl, die den Schalter nennt. Siehe [SCNX-Dienste in Flows](./scnx-services.md#control).

Ein Voice-Gespräch wird wie ein Ticket über ein Handle angesprochen: Es stammt aus einem Voice-Auslöser oder -Schritt und wird mit dem nächsten Voice-Schritt verdrahtet. Es lässt sich nicht eintippen oder aus Text bauen. Die Sperrliste des Support-Bots gilt auch für den Voice-Support: Wer über die [Support-Bot-Schritte](./scnx-support.md) gesperrt wird, ist auch hier gesperrt.

Verspätet angekommene Ereignisse tragen **Verspätet angekommen** und **Alter des Ereignisses in Sekunden**, damit du alte überspringen kannst.

## Auslöser und Schritte {#reference}

- [Voice-Support-Auslöser](./reference/triggers/scnx-services/scnx-voice.md), zum Beispiel [Voice-Anrufer ist der Warteschlange beigetreten](./reference/triggers/scnx-services/scnx-voice.md#sx-voice--user-queued), [Voice-Gespräch gestartet](./reference/triggers/scnx-services/scnx-voice.md#sx-voice--call-started) und [Voice-Gespräch beendet](./reference/triggers/scnx-services/scnx-voice.md#sx-voice--call-ended)
- [Voice-Support-Schritte](./reference/actions/scnx-services/scnx-voice.md), zum Beispiel [Voice-Warteschlange abrufen](./reference/actions/scnx-services/scnx-voice.md#sx-voice--get-queue), [Nächsten Voice-Anrufer annehmen](./reference/actions/scnx-services/scnx-voice.md#sx-voice--pull-next), [Voice-Support-Gespräch beenden](./reference/actions/scnx-services/scnx-voice.md#sx-voice--end-call) und [Voice-Support-Notiz hinzufügen](./reference/actions/scnx-services/scnx-voice.md#sx-voice--add-note)
