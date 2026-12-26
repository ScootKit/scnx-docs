---
title: "Community-Events: Termine, Umfragen, Gewinne"
sidebar_label: "Community-Events"
description: "Regelmäßige Events organisieren: Ping-Rolle, Terminumfrage, Anmelde-Button, geplante Erinnerung, eigene Sprachkanäle und eine Verlosung für Angemeldete."
---

# Events für deine Community

Für Server mit Spieleabenden, Turnieren, Watchpartys oder Treffen. Am Ende entscheiden Mitglieder selbst, ob sie Event-Pings wollen, stimmen über den Termin ab, melden sich mit einem Klick an, werden rechtzeitig erinnert und können etwas gewinnen.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Die Kanäle `#events` und `#rollen` sowie die Rollen "Event-Ping" und "Dabei".
- **Rollen verwalten** für den Bot, seine Rolle über beiden Rollen. Für Sprachkanäle zusätzlich **Kanäle verwalten** und **Mitglieder verschieben**.

Diese Anleitung legt keine Server-Events von Discord an. Die kannst du wie gewohnt in Discord erstellen und die Anleitung daneben nutzen.

## So richtest du es ein {#setup}

### 1. Eine Ping-Rolle zum Selbstwählen {#ping-role}

Sende über [Als Bot anmelden](/de/docs/custom-bot/login-as-bot) eine Nachricht mit einem **Selbstrollen-Button** für "Event-Ping" nach `#rollen`, der die Rolle umschaltet. So wird nur gepingt, wer Neuigkeiten zu Events will.

### 2. Termin per Umfrage finden {#poll}

Aktiviere [Umfragen](/de/docs/custom-bot/modules/community/polls) und führe aus:

`/poll create description:Wann spielen wir? channel:#events option1:Freitag option2:Samstag duration:2d max-selections:2`

Wer Umfragen erstellen darf, regelst du in den Befehlsrechten von Discord. Standardmäßig braucht es **Nachrichten verwalten**.

### 3. Ankündigen mit Anmelde-Button {#sign-up}

Schreibe in "Als Bot anmelden" die Ankündigung für `#events`: was passiert, wann, und eine Erwähnung von "Event-Ping". Füge einen **Selbstrollen-Button** für "Dabei" hinzu, beschriftet mit "Bin dabei", der die Rolle umschaltet. Wer die Rolle hat, steht auf deiner Anmeldeliste. Ein zweiter Klick nimmt sie wieder weg.

Schreib die Uhrzeit als Discord-Zeitstempel, etwa `<t:1798826400:F>`. Discord zeigt sie dann allen in ihrer eigenen Zeitzone.

### 4. Erinnerung planen {#reminder}

Verfasse eine kurze Erinnerung, die "Dabei" erwähnt, und [plane sie](/de/docs/custom-bot/login-as-bot#scheduling) eine Stunde vor dem Start. Bei einem festen Wochentermin lässt du die geplante Nachricht wöchentlich wiederholen. Wie viele geplante Nachrichten gleichzeitig warten können, hängt von deinem Plan ab, siehe [Limits](/de/docs/custom-bot/login-as-bot#scheduling-limits).

Wer eine eigene Erinnerung will, nutzt `/remind-me` aus dem Modul [Erinnerungen](/de/docs/custom-bot/modules/community/reminders).

### 5. Sprachkanäle am Eventabend {#voice}

Aktiviere [Temporäre Kanäle](/de/docs/custom-bot/modules/community/temp-channels). So öffnet jede Gruppe über einen Kanal zum Beitreten ihren eigenen Sprachkanal:

| Feld             | Beispielwert          |
| ---------------- | --------------------- |
| Kanal            | ➕ Teamraum erstellen |
| Kategorie        | Events                |
| Kanalname        | `Team %nickname%`     |
| Löschverzögerung | `60` (Sekunden)       |

### 6. Ein Gewinn für Angemeldete {#prize}

Aktiviere [Gewinnspiele](/de/docs/custom-bot/modules/community/giveaways) und lass nur Angemeldete teilnehmen:

`/gmanage start channel:#events prize:Spielschlüssel duration:2h winner-count:1 required-role:@Dabei`

Die Rolle "Dabei" sagt nur, wer sich angemeldet hat, nicht wer wirklich da war. Sollen nur Anwesende gewinnen, starte das Gewinnspiel während des Events mit kurzer Laufzeit und poste es dort, wo die Teilnehmenden sind.

### 7. Liste zurücksetzen {#reset}

Nimm vor dem nächsten Event allen die Rolle "Dabei" mit dem [Massenrollen-Modul](/de/docs/custom-bot/modules/tools/massrole) ab: `/massrole remove role:@Dabei target:humans`. Trag dafür zuerst die Rolle deines Eventteams in den Modul-Einstellungen unter **Adminrollen** ein. Discord selbst zeigt den Befehl nur Mitgliedern mit **Administrator**, solange du das nicht in den Befehlsrechten änderst.

## Was Mitglieder sehen {#members}

Einen Rollen-Button in `#rollen`, eine Umfrage mit Auswahlmenü, die Ankündigung mit "Bin dabei", eine Erinnerung, beim Event ihren eigenen Sprachkanal und einen Button für das Gewinnspiel.

## Häufige Fragen {#questions}

**Kann ich die Plätze begrenzen?** Mit einem Rollen-Button nicht. Für begrenzte Plätze oder eine Anmeldung mit Fragen nimm eine [Bewerbungs-Kategorie](/de/docs/custom-bot/modules/support/applications) und gib Leute selbst frei, oder baue einen eigenen Ablauf mit [Custom Commands](/de/docs/custom-commands/intro).

**Kann die Erinnerung per Direktnachricht an alle gehen?** Mit diesem Weg nicht. Eine geplante Nachricht landet in einem Kanal und benachrichtigt die dort Erwähnten.

**Wie mache ich einen Turnierbaum?** SCNX hat dafür kein Modul. Nutze ein externes Turniertool und verlinke es in der Ankündigung.

## Mit einem zweiten Account testen {#test}

1. Klick beide Rollen-Buttons und prüfe die Rollen. Ein zweiter Klick auf "Bin dabei" nimmt die Rolle wieder weg.
2. Plane eine Erinnerung ein paar Minuten in die Zukunft und prüfe, ob sie ankommt und pingt.
3. Erstelle eine Umfrage mit `duration:5m` und stimme ab.
4. Betritt den Kanal zum Erstellen und prüfe deinen Sprachkanal.
5. Starte ein Gewinnspiel mit `duration:5m`. Ein Account ohne "Dabei" darf nicht teilnehmen können.

## Was oft schiefgeht {#problems}

**Ein Button vergibt keine Rolle.** Die Bot-Rolle steht darunter, oder **Rollen verwalten** fehlt.

**Die Erwähnung benachrichtigt niemanden.** Die Rolle ist nicht erwähnbar und der Bot darf nicht alle Rollen erwähnen, oder die Erwähnung steht in einem Embed.

**Die Erinnerung kam nicht.** Der Bot war zu der Zeit offline. Verpasste geplante Nachrichten werden übersprungen.

**Es entsteht kein Sprachkanal.** Prüfe **Kanäle verwalten** und **Mitglieder verschieben** des Bots in der Event-Kategorie.

## Was du als Nächstes ergänzen kannst {#next}

- [Level](/de/docs/custom-bot/modules/community/levels), um Stammgäste zu belohnen.
- [Vorschläge](/de/docs/custom-bot/modules/administration/suggestions), um Ideen für das nächste Event zu sammeln.

## Weiterführende Seiten {#related}

- [Creator-Community](/de/docs/use-cases/creator-community)
- [Neue Mitglieder](/de/docs/use-cases/member-onboarding)
- [Als Bot anmelden](/de/docs/custom-bot/login-as-bot)
