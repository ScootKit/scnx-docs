---
sidebar_position: 5.7
title: "Verknüpfte Rollen in Flows: vergeben, entziehen und reagieren"
description: "Nutze SCNX Verknüpfte Rollen in einem Flow: vergib oder entziehe eine verknüpfte Rolle als Belohnung, setze die Tagline eines Mitglieds und reagiere, wenn ein Mitglied sein Konto verknüpft oder trennt."
sidebar_label: "Verknüpfte Rollen"
---

# Verknüpfte Rollen in Flows

:::note Braucht die Beta-Version deines Bots
Die Schritte und Auslöser für SCNX-Dienste sind noch nicht in der stabilen Bot-Version. Stelle deinen Bot auf die [Public Beta](/docs/scnx/guilds/bots#beta) um, um sie zu nutzen.
:::

Flows können mit den [verknüpften Rollen](/de/docs/linked-roles/intro) deines Servers arbeiten. Verknüpfte Rollen sind die Rollen, die Mitglieder in Discord erhalten, nachdem sie auf der SCNX-Seite für verknüpfte Rollen ein Konto verknüpft haben. Mit Flows vergibst und entziehst du sie als Teil deiner eigenen Befehle und Automatisierungen und reagierst darauf, wenn ein Mitglied sein Konto verknüpft oder trennt.

## Was du bauen kannst {#use-cases}

- **Eine verknüpfte Rolle als Belohnung.** Vergib eine verknüpfte Rolle, wenn ein Mitglied ein Event gewinnt, ein Level erreicht oder etwas kauft, und entziehe sie wieder, wenn die Belohnung endet.
- **Eine persönliche Tagline.** Setze den kurzen Text neben den verknüpften Rollen eines Mitglieds, zum Beispiel seinen Rang in einer Saison.
- **Ein Willkommen nach dem Verknüpfen.** Sende eine Dankesnachricht, vergib eine normale Discord-Rolle oder informiere dein Team, sobald ein Mitglied sein Konto verknüpft.
- **Aufräumen nach dem Trennen.** Wenn eine Kontoverknüpfung endet, entferne die Rollen, die davon abhingen.
- **Eine Abfrage.** Lies aus, welche verknüpften Rollen ein Mitglied hat und ob es sein Konto schon verknüpft hat.

## Eine verknüpfte Rolle vergeben, bevor das Mitglied verknüpft hat {#grant-before-linking}

**Verknüpfte Rolle vergeben** funktioniert auch, wenn das Mitglied sein Konto noch nicht verknüpft hat. Die Rolle wird für das Mitglied vorgemerkt und angewendet, sobald es verknüpft. Dann ist der Ausgang **Vor der Verknüpfung vorbereitet** wahr. Bis zu 500 Mitglieder pro Server können gleichzeitig warten. Danach endet der Schritt mit dem Fehler **Zu viele Mitglieder warten auf die Verknüpfung**. **Tagline eines Mitglieds für verknüpfte Rollen setzen** funktioniert genauso.

Zwei Arten von Rollen kann ein Flow weder vergeben noch entziehen: Rollen, die alle automatisch erhalten, und Rollen, die nicht zu den verknüpften Rollen deines Servers gehören. Ein Mitglied ohne jede verknüpfte Rolle kann sich nicht verknüpfen, deshalb endet das Setzen einer Tagline für dieses Mitglied mit **Mitglied kann nicht verknüpfen**.

## Du bestimmst, was Flows dürfen {#permissions}

Ein Flow kann erst dann auf verknüpfte Rollen zugreifen, wenn du es erlaubst. Schalte in den Einstellungen des Produkts **Benutzerdefinierte Bot-Abläufe erlauben** ein und aktiviere dann jede Berechtigung darunter einzeln. Die Berechtigungen betreffen zum Beispiel das Vergeben und Entziehen von Rollen, das Entfernen von Kontoverknüpfungen und das Lesen verknüpfter Rollen. Ein Schritt ohne seine Berechtigung schlägt fehl und nennt in der Meldung den Schalter, den du einschalten musst. Wie das über alle Produkte hinweg funktioniert, steht in der [Übersicht der SCNX-Dienste in Flows](./scnx-services.md).

Die Trigger für verknüpfte Rollen haben die Einstellung **Ereignisse aus Abläufen einbeziehen**. Sie ist standardmäßig aus, damit ein Flow nicht durch das startet, was Flows selbst getan haben.

## Trigger und Schritte {#triggers-and-steps}

**Trigger**

| Trigger                                                                                                                                    | Löst aus, wenn                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Verknüpfte Rollen: Konto verknüpft](./reference/triggers/scnx-services/scnx-linkedroles.md#sx-linkedroles--user-linked)                   | ein Mitglied die Verknüpfung seines Kontos abschließt.                                                                                                                                                 |
| [Verknüpfte Rollen: Rollen eines Mitglieds geändert](./reference/triggers/scnx-services/scnx-linkedroles.md#sx-linkedroles--roles-changed) | sich die verknüpften Rollen eines Mitglieds im Dashboard oder durch einen Flow ändern.                                                                                                                 |
| [Verknüpfte Rollen: Konto getrennt](./reference/triggers/scnx-services/scnx-linkedroles.md#sx-linkedroles--user-unlinked)                  | ein Admin oder ein Flow die Verknüpfung entfernt oder ein Mitglied den Server verlassen hat und deine Einstellungen seine Rollen entfernen. Nicht, wenn das Mitglied die App in Discord selbst trennt. |

**Schritte**

| Schritt                                                                                                                                   | Was er tut                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [Verknüpfte Rolle vergeben](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--grant-role)                             | Gibt einem Mitglied eine verknüpfte Rolle.                       |
| [Verknüpfte Rolle entziehen](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--revoke-role)                           | Nimmt einem Mitglied eine verknüpfte Rolle weg.                  |
| [Tagline eines Mitglieds für verknüpfte Rollen setzen](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--set-tagline) | Setzt oder löscht den kurzen Text neben den verknüpften Rollen.  |
| [Konto-Verknüpfung eines Mitglieds entfernen](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--remove-link)          | Entfernt die Verknüpfung, das Mitglied muss sich neu verknüpfen. |
| [Verknüpfte Rollen eines Mitglieds abrufen](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--get-user)               | Liest Rollen, Verknüpfungsstatus und Tagline eines Mitglieds.    |
| [Verknüpfte Rollen auflisten](./reference/actions/scnx-services/scnx-linkedroles.md#sx-linkedroles--list-roles)                           | Listet die verknüpften Rollen deines Servers auf.                |

Alle Eingaben, Ausgänge und Fehlerfälle stehen in der generierten Referenz: [Trigger](./reference/triggers/scnx-services/scnx-linkedroles.md) und [Schritte](./reference/actions/scnx-services/scnx-linkedroles.md).
