---
title: "Team verwalten: Schichten, Abwesenheit, Ziele"
sidebar_label: "Größeres Team"
description: "Für größere ehrenamtliche Teams: Zugriffsstufen, Schichten mit Quoten, Abwesenheitsanträge, Aktivitäts-Checks, Wochenziele, Bewertungen und Teamliste."
---

# Ein größeres Team führen

Für Community-Server, deren ehrenamtliches Team so groß ist, dass du nicht mehr alles im Kopf behältst. Am Ende erfasst dein Team Schichten und beantragt Abwesenheiten per Befehl, deine Leitung sieht, wer aktiv ist, und die Teamliste aktualisiert sich selbst.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Drei Rollen, zum Beispiel "Team", "Teamleitung" und "Management", dazu "Im Dienst" und "Abwesend".
- Private Kanäle, zum Beispiel `#team-protokoll`, `#abwesenheiten` und `#team-news`.
- **Rollen verwalten** für den Bot, und die Bot-Rolle über "Im Dienst" und "Abwesend".

Das [Staff-Management-System](/de/docs/custom-bot/modules/moderation/staff-management) ist für Community-Teams gedacht, nicht für Arbeitsverhältnisse. Es speichert Einträge zu einzelnen Personen, sag deinem Team also, was du erfasst.

Wie du neue Leute suchst, steht unter [Team-Bewerbungen](/de/docs/use-cases/staff-applications).

## Welche Einstellung gibt welche Rechte? {#layers}

Drei Einstellungen sind voneinander unabhängig. Eine neue Teamleitung braucht oft alle:

| Was die Person tun soll                          | Wo du es einstellst                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Mitglieder verwarnen, stummschalten, bannen      | [Moderationslevel](/de/docs/custom-bot/modules/moderation#configuration-modlevels)               |
| Abwesenheiten genehmigen, Verstöße erfassen      | **Aufsichtsrollen** im Staff-Management-System                                                   |
| Bot-Einstellungen im SCNX-Dashboard ändern       | [Trusted Admins](/de/docs/scnx/guilds/trusted-admins#permissions)                                |

## So richtest du es ein {#setup}

### 1. Teamstufen festlegen {#levels}

Aktiviere das [Staff-Management-System](https://scnx.app/de/glink?page=bot/modules?query=staff-management-system) und öffne die **Allgemeine Konfiguration**:

| Feld                          | Beispielwert     |
| ----------------------------- | ---------------- |
| Team-Rollen                   | Team             |
| Aufsichtsrollen               | Teamleitung      |
| Management-Rollen             | Management       |
| Allgemeiner Protokoll-Kanal   | #team-protokoll  |

Mitglieder mit **Administrator** zählen zu allen drei Stufen. Öffne danach in Discord **Servereinstellungen > Integrationen > dein Bot**. Gib `/duty`, `/staff-status` und `/staff-management` dort nur für deine drei Teamrollen frei.

Mehrere Teile des Moduls sind sofort aktiv, sobald du es einschaltest, darunter Schichten, Verstöße, Suspendierungen, Bewertungen und Aktivitäts-Checks. Schalte aus, was du nicht willst.

### 2. Schichten und Quoten {#shifts}

In der Datei **Schichtverwaltung**:

| Feld                         | Beispielwert                    | Wirkung                                             |
| ---------------------------- | ------------------------------- | --------------------------------------------------- |
| Schichten aktivieren         | An                              | Schaltet `/duty` frei                               |
| Im-Dienst-Rolle              | Im Dienst                       | Alle sehen, wer erreichbar ist                      |
| Dienstarten                  | Moderation, Events              | Zeit wird je Art erfasst                            |
| Kontingentsystem aktivieren  | An                              | Zeigt, ob das Ziel erreicht wurde                   |
| Kontingent-Zeitraum          | Wöchentlich                     |                                                     |
| Rollenquoten                 | Team: 3 Stunden, Teamleitung: 2 | Es zählt die höchste eingetragene Rolle der Person  |

Lass **Minimale Schichtdauer (Minuten)** am Anfang auf `0`. Kürzere Schichten als dieser Wert werden endgültig gelöscht.

Ein Teammitglied führt `/duty manage` aus, startet die Schicht, pausiert bei Bedarf und beendet sie. Den Bericht bekommt es per Direktnachricht. `/duty time` zeigt die Stunden samt Quote, `/duty active` zeigt, wer gerade im Dienst ist.

### 3. Abwesenheit und reduzierte Aktivität {#leave}

Öffne die Datei **LoA & RA Status**. LoA steht für Abwesenheit (Leave of Absence), RA für reduzierte Aktivität. Beides ist aus, bis du **Statussystem aktivieren** einschaltest.

| Feld                          | Beispielwert    |
| ----------------------------- | --------------- |
| LoA-Rolle                     | Abwesend        |
| Maximale LoA-Dauer (Tage)     | 60              |
| Genehmigung für LoA erforderlich? | An          |
| Status-Anfrage-Kanal          | #abwesenheiten  |

Wenn du eine Genehmigung verlangst, setze unbedingt den **Status-Anfrage-Kanal**. Dort landen die Anträge mit Buttons zum Genehmigen und Ablehnen. Beantragt wird so: `/staff-status loa request duration:2w reason:Prüfungen`.

### 4. Aktivitäts-Checks {#activity-checks}

Setze in der Datei **Aktivitäts-Checks** den **Standardkanal** auf `#team-news` und den **Ergebniskanal** auf `#team-protokoll`. Aktiviere **Automatisierte Überprüfungen** im Zwei-Wochen-Rhythmus oder starte einen Check mit `/staff-management activity-check start`. Dein Team bestätigt per Button. Lässt du die **Regel für Ausnahmen** auf dem Standard, sind Personen mit LoA oder RA ausgenommen.

### 5. Wochenziele für Chat und Sprache {#goals}

Schichten messen die Zeit im Dienst. Willst du auch die Aktivität in Text- und Sprachkanälen sehen, aktiviere [Teammitglieder-Ziele](/de/docs/custom-bot/modules/administration/team-goals). Setze **Team-Rollen** und ein **Wöchentliches Nachrichtenziel**, und schalte **Ziel für Sprachaktivität aktivieren** ein, wenn Arbeit im Sprachkanal zählen soll. Alle bekommen ihr Wochenergebnis per Direktnachricht oder, wenn dir das lieber ist, in einem Kanal. Den Zwischenstand zeigt `/team-goals progress`.

### 6. Qualität und Entwicklung {#quality}

- Mit **Mitarbeiterbewertungen** vergeben Mitglieder per `/staff-management review submit` 1 bis 5 Sterne. Setze einen **Bewertungsprotokoll-Kanal**. Soll das ohne Zugriff auf `/staff-management` gehen, aktiviere den [Kontextbefehl `Submit Review`](/de/docs/custom-bot/modules/moderation/staff-management#context-menu-actions).
- **Verstöße** und **Beförderungen** führen eine Historie je Teammitglied. Lass **Automatisch neue Rolle hinzufügen?** aus und vergib Rollen von Hand.
- Beantwortet dein Team Tickets mit unserem [Support-Bot](/de/docs/support-bot), für den du mindestens unseren Unlimited-Plan brauchst, bekommst du auch [Bewertungen je Ticket](/de/docs/support-bot/ticket-system/support-feedback) und [Statistiken](/de/docs/support-bot/general/analytics). Siehe [Arbeitsablauf im Support-Team](/de/docs/use-cases/support-team-workflow).

Betrachte Qualität und Aktivität zusammen. Ein Ziel, das nur Nachrichten zählt, belohnt viele kurze Nachrichten.

### 7. Teamliste veröffentlichen {#staff-list}

Aktiviere die [Teammitglieder-Liste](/de/docs/custom-bot/modules/administration/team-list), wähle einen Kanal und die Rollen, die erscheinen sollen. Der Bot hält die Nachricht aktuell.

## Was Team und Mitglieder sehen {#members}

Dein Team sieht das Dienst-Panel, die eigenen Stunden, den eigenen Abwesenheitsstatus, das Wochenziel und die eigenen Einträge. Verstöße, Beförderungen, Bewertungen und Profile anderer sehen nur Aufsichtsrollen und Management-Rollen. Normale Mitglieder sehen die Teamliste und können, wenn du es erlaubst, bewerten.

## Mit einem zweiten Account testen {#test}

1. Gib dem Account die Rolle "Team". Starte mit `/duty manage` eine kurze Schicht, beende sie und prüfe die Rolle "Im Dienst", das Protokoll und den Bericht.
2. Führe `/duty time` aus und prüfe die Zeile zur Quote.
3. Beantrage eine Abwesenheit, genehmige sie mit deinem Account und prüfe die Rolle "Abwesend".
4. Starte einen Aktivitäts-Check, bestätige ihn nur mit einem deiner Accounts, beende ihn mit `/staff-management activity-check end` und lies die Ergebnisse.
5. Führe mit dem zweiten Account `/staff-management panel` aus und wähle deinen Hauptaccount. Das sollte abgelehnt werden.

## Was oft schiefgeht {#problems}

**Die Befehle `/duty` oder `/staff-status` fehlen.** Die Funktion ist aus, oder die Befehle sind noch nicht aktualisiert. Lade die Konfiguration neu, starte den Bot neu und dann deine Discord-App.

**Abwesenheitsanträge tauchen nirgends auf.** Es ist kein **Status-Anfrage-Kanal** gesetzt, oder der Bot darf dort nicht schreiben.

**Die Rolle "Im Dienst" wird nicht vergeben.** Dem Bot fehlt **Rollen verwalten**, oder seine Rolle steht darunter.

**Kurze Schichten verschwinden.** Die **Minimale Schichtdauer (Minuten)** ist höher als `0`.

**Eine Teamleitung kann nicht genehmigen.** Ihre Rolle steht weder in den **Aufsichtsrollen** noch in den **Management-Rollen**.

## Weiterführende Seiten {#related}

- [Referenz zum Staff-Management-System](/de/docs/custom-bot/modules/moderation/staff-management)
- [Referenz zu Teammitglieder-Ziele](/de/docs/custom-bot/modules/administration/team-goals)
- [Team-Bewerbungen](/de/docs/use-cases/staff-applications)
- [Große Umbauten](/de/docs/use-cases/before-big-changes)
