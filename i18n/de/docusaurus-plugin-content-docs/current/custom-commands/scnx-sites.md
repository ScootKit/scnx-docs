---
sidebar_position: 5.8
title: "Sites in Flows: Formulareinsendungen und Beiträge"
description: "Nutze SCNX Sites in einem Flow: mach aus einer Formulareinsendung eine Discord-Nachricht, erstelle und plane Beiträge per Befehl und öffne oder schließe Formulare."
sidebar_label: "Sites"
---

# Sites in Flows

:::note Braucht die Beta-Version deines Bots
Die Schritte und Auslöser für SCNX-Dienste sind noch nicht in der stabilen Bot-Version. Stelle deinen Bot auf die [Public Beta](/docs/scnx/guilds/bots#beta) um, um sie zu nutzen.
:::

Flows können mit deiner [SCNX Sites](/de/docs/sites/intro)-Website arbeiten: auf Einsendungen von Besuchern reagieren, Beiträge veröffentlichen und Formulare steuern, alles in den Befehlen und Automatisierungen, die du ohnehin baust.

## Was du bauen kannst {#use-cases}

- **Formulareinsendungen in Discord.** Wenn ein Besucher ein [Formular](/de/docs/sites/forms) auf deiner Website absendet, poste die Antworten in einen Team-Kanal, öffne ein Ticket oder bedanke dich beim Absender. Nutze die eingebaute Benachrichtigung des Formulars, wenn eine einfache Nachricht reicht, und einen Flow, wenn du selbst entscheiden willst, was mit den Antworten passiert.
- **Beiträge per Befehl.** Lass einen Moderator einen Slash-Befehl ausführen, der einen Blogbeitrag erstellt, zum Beispiel für eine Wochenübersicht oder eine Ankündigung.
- **Beiträge nach Zeitplan.** Erstelle jede Woche einen Beitrag oder bereite einen Beitrag für einen späteren Zeitpunkt vor.
- **Formulare öffnen und schließen.** Öffne das Bewerbungsformular nach Zeitplan oder schließe es per Befehl, wenn du genug Antworten hast.
- **Auf die Veröffentlichung reagieren.** Wenn ein Beitrag live geht, poste einen Link, vergib eine Rolle oder protokolliere es.

## Beiträge: Entwurf, veröffentlicht oder geplant {#posts}

**Sites-Beitrag erstellen** speichert den Beitrag standardmäßig als Entwurf, damit du ihn zuerst im Dashboard ansehen kannst. Schalte **Veröffentlichen** ein, um ihn sofort öffentlich zu machen. Das verhält sich wie das Veröffentlichen im Dashboard, einschließlich der Discord-Ankündigung, die deine Website senden soll. Mit **Veröffentlichen am** (ein Zeitpunkt in der Zukunft, nur zusammen mit **Veröffentlichen**) planst du ihn. Der Text eines Beitrags ist Markdown. **Sites-Beitrag ändern** ändert nur die Felder, die du angibst, und **Sites-Beitrag zurückziehen** macht einen veröffentlichten Beitrag wieder zum Entwurf.

Ein Flow kann höchstens 20 Beiträge pro Stunde und Server und 10 pro Stunde und Flow erstellen. Die Inhaltsprüfung deiner Website kann einen Beitrag ablehnen. Dann bleibt ein Entwurf bestehen und seine ID steht im Fehlertext.

## Formularantworten sind Text von Besuchern {#answers}

Die Antworten eines Formulars schreiben Besucher, sie können falsch oder böswillig sein. Verwende eine Antwort nie direkt als Mitglied, Rolle oder ID. Schlage den Wert zuerst nach oder nimm einen festen Wert. Die Antworten bleiben nur für die Aufbewahrungszeit deiner Website im Speicher (standardmäßig 90 Tage). Was dein Flow woanders hinkopiert, wird mit ihnen nicht gelöscht.

## Du bestimmst, was Flows dürfen {#permissions}

Ein Flow kann erst dann auf deine Website zugreifen, wenn du es erlaubst. Öffne im Dashboard **Sites** > **Einstellungen** und such die Karte [**Benutzerdefinierte Bot-Abläufe**](/docs/sites/settings#bot-flows). **Benutzerdefinierte Bot-Abläufe erlauben** schaltet alles ein, unter **Erweitert** stellst du jede Berechtigung einzeln ein: **Website-Details lesen**, **Formular-Antworten lesen**, **Beiträge schreiben und veröffentlichen** und **Formulare öffnen und schließen**. Ein Schritt ohne seine Berechtigung schlägt fehl und nennt in der Meldung den Schalter, den du einschalten musst. Wie das über alle Produkte hinweg funktioniert, steht in der [Übersicht der SCNX-Dienste in Flows](./scnx-services.md).

## Trigger und Schritte {#triggers-and-steps}

**Trigger**

| Trigger                                                                                                   | Löst aus, wenn                                                                                          |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [Sites-Formular abgesendet](./reference/triggers/scnx-services/scnx-sites.md#sx-sites--form-submitted)    | ein Besucher ein Formular absendet und die Spam-Prüfung deiner Website ein klares Urteil abgegeben hat. |
| [Sites-Beitrag veröffentlicht](./reference/triggers/scnx-services/scnx-sites.md#sx-sites--post-published) | ein Beitrag live geht, über das Dashboard, einen Flow oder zur geplanten Zeit.                          |
| [Sites-Formular geschlossen](./reference/triggers/scnx-services/scnx-sites.md#sx-sites--form-closed)      | ein Formular keine Antworten mehr annimmt, weil sein Limit erreicht ist oder es jemand geschlossen hat. |

**Schritte**

| Schritt                                                                                                 | Was er tut                                                       |
| ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| [Sites-Beitrag erstellen](./reference/actions/scnx-services/scnx-sites.md#sx-sites--create-post)        | Erstellt einen Beitrag als Entwurf, veröffentlicht oder geplant. |
| [Sites-Beitrag ändern](./reference/actions/scnx-services/scnx-sites.md#sx-sites--update-post)           | Ändert die Felder, die du angibst.                               |
| [Sites-Beitrag zurückziehen](./reference/actions/scnx-services/scnx-sites.md#sx-sites--unpublish-post)  | Macht einen veröffentlichten Beitrag wieder zum Entwurf.         |
| [Sites-Formular öffnen](./reference/actions/scnx-services/scnx-sites.md#sx-sites--open-form)            | Lässt ein Formular wieder Antworten annehmen.                    |
| [Sites-Formular schließen](./reference/actions/scnx-services/scnx-sites.md#sx-sites--close-form)        | Stoppt die Annahme von Antworten.                                |
| [Formular-Einsendung abrufen](./reference/actions/scnx-services/scnx-sites.md#sx-sites--get-submission) | Liest eine Einsendung eines Formulars.                           |
| [Sites-Formulare auflisten](./reference/actions/scnx-services/scnx-sites.md#sx-sites--list-forms)       | Listet die Formulare deiner Website auf, höchstens 25.           |

Alle Eingaben, Ausgänge und Fehlerfälle stehen in der generierten Referenz: [Trigger](./reference/triggers/scnx-services/scnx-sites.md) und [Schritte](./reference/actions/scnx-services/scnx-sites.md).

## Probleme lösen {#troubleshooting}

**Ein Schritt schlägt fehl und nennt einen Schalter.**
Diese Berechtigung ist aus. Schalte sie unter **Sites** > **Einstellungen** > **Benutzerdefinierte Bot-Abläufe** > **Erweitert** ein.

**Die Schritte oder Trigger werden nicht angezeigt.**
Dein Bot braucht die [öffentliche Beta](/docs/scnx/guilds/bots#beta), und Bot-Abläufe für Websites müssen auf deinem Server verfügbar sein.

**Ein Beitrag wird wegen der Inhaltsprüfung nicht erstellt.**
Er bleibt als Entwurf liegen. Öffne ihn im Dashboard mithilfe der ID aus der Fehlermeldung und ändere den Text.

**Es lassen sich keine Beiträge mehr erstellen.**
Es gibt eine stündliche Grenze pro Server und pro Flow. Warte und versuch es später erneut.
