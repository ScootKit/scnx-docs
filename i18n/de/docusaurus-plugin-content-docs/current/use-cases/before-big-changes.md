---
title: "Große Umbauten: Backups und Teamrechte"
sidebar_label: "Große Umbauten"
description: "Bevor du deinen Server umbaust: Backup, Dashboard-Rechte, Anti-Nuke-Ausnahme, Probe-Wiederherstellung und was ein Backup nicht sichert."
---

# Vor großen Änderungen absichern

Für alle, die Kanäle und Rollen neu ordnen, Mitglieder aufräumen oder Aufgaben an neue Admins geben wollen. Am Ende hast du ein aktuelles Backup, nur die richtigen Leute dürfen etwas ändern und dein Schutz bremst deine eigenen Helfer nicht aus.

## Das brauchst du {#requirements}

- Deinen eigenen [Bot bei SCNX](/de/docs/custom-bot), online, auf aktueller Version und einem Next-Gen-Host. Siehe [Voraussetzungen für Backups](/de/docs/scnx/guilds/backups#requirements).
- Der Bot hat **Administrator**, und seine Rolle steht über allen anderen.
- Zum Wiederherstellen musst du Inhaber oder Co-Owner mit [Zwei-Faktor-Authentifizierung](/de/docs/scnx/account-and-billing/account-security) sein.

## So gehst du vor {#setup}

### 1. Backup erstellen {#backup}

Öffne die [Backup-Seite](https://scnx.app/de/glink?page=backups), erstelle ein neues Backup und wähle, was hinein soll. Mitgliederrollen und offene Forenbeiträge gibt es mit unserem Professional-Plan oder Backup+, gespeicherte Nachrichten ab unserem Unlimited-Plan oder mit Backup+. Für Mitgliederrollen aktivierst du die Option und startest den Bot vorher neu.

Dieses Backup behältst du: Es ist manuell erstellt, automatische Backups ersetzen es nicht.

Nicht enthalten sind Nicknames, Threads in Textkanälen, Einladungen und Webhooks. Anhänge werden nur als Link gespeichert. Notiere, was du nicht verlieren darfst.

### 2. Automatische Backups einschalten {#automatic}

Ab unserem Unlimited-Plan oder mit Backup+ aktivierst du die automatischen Backups. Sie fangen auch den Tag auf, an dem du es vergisst.

### 3. Zugriff aufs Dashboard begrenzen {#access}

Geh deine [Trusted-Admins](/de/docs/scnx/guilds/trusted-admins) durch. Wer nur in Discord Kanäle und Rollen baut, braucht Discord-Rechte, aber keinen Zugang zum Dashboard. Braucht jemand das Dashboard, gib nur das Nötige, mit Ablaufdatum:

| Person                       | Recht                                                             | Ablauf  |
| ---------------------------- | ----------------------------------------------------------------- | ------- |
| Hilfe bei Moduleinstellungen | Custom-Bot: Konfigurationen & Eigene Befehle ändern und neu laden | 1 Woche |
| Hilfe bei Backups            | Backups verwalten                                                 | 1 Woche |

Wer die Konfiguration ändern darf, kann auch deine Schutzmodule ändern oder ausschalten, samt Anti-Nuke. Wiederherstellen und Exportieren bleiben bei Inhaber und Co-Ownern. Vergib **Co-Owner** nicht für eine einzelne Aufgabe.

### 4. Anti-Nuke über geplante Arbeiten informieren {#anti-nuke}

Ist der [Anti-Nuke-Schutz](/de/docs/custom-bot/modules/moderation/anti-nuke) an, lösen Massenlöschungen ihn aus. Eine Person aus **Ausgenommene Benutzer** führt aus:

`/anti-nuke whitelist add user:@Helfer duration:2h reason:Kanalumbau`

Prüfe auch **Anti-Grief**, falls dein Team viele Mitglieder auf einmal entfernt.

### 5. In Schritten umbauen {#change}

Sag den Mitgliedern Bescheid, sperre betroffene Kanäle mit `/moderate lock`, ändere einen Bereich, prüfe ihn mit einem Testaccount und mach dann weiter. Archiviere alte Kanäle, bevor du sie löschst.

### 6. Danach {#after}

Entzieh den Zugriff oder lass ihn auslaufen, beende die Ausnahme mit `/anti-nuke whitelist remove`, falls du früher fertig bist, und erstelle ein Backup des neuen Stands.

## Häufige Fragen {#questions}

**Macht ein Backup meinen Umbau exakt rückgängig?** Nicht exakt. **Nur Fehlendes hinzufügen** holt Gelöschtes zurück und lässt neue Kanäle und Rollen stehen. Manches wird aber überschrieben, etwa Servereinstellungen, Kanalrechte und, wenn du Mitgliederrollen mitnimmst, die Rollen der Mitglieder. **Alles in diesem Bereich ersetzen** löscht die aktuellen Elemente samt Nachrichten. Siehe [Wiederherstellen](/de/docs/scnx/guilds/backups#restore).

**Wie lange bleibt ein Backup erhalten?** Ein Jahr. Eine Woche vor Ablauf bekommst du eine Benachrichtigung.

**Kann ein Trusted-Admin für mich wiederherstellen?** Nein. Wiederherstellen und Exportieren bleiben bei Inhaber und Co-Ownern, auch wenn jemand Backups verwalten darf.

**Wann ist der beste Zeitpunkt für den Umbau?** Wenn wenig los ist und jemand aus dem Team danach noch erreichbar ist. So fällt ein fehlendes Kanalrecht schnell auf und du kannst es direkt korrigieren.

## Mit einem zweiten Account testen {#test}

1. Sieh im Backup nach, was enthalten ist. Nichts, was du brauchst, darf als nicht enthalten markiert sein.
2. Hast du jemandem **Verwalte Backups** gegeben, lass die Person die Backup-Seite öffnen: Wiederherstellen darf nicht möglich sein.
3. Tritt mit einem Mitglieder-Account bei und geh durch die neuen Kanäle.
4. Zum Üben nutzt du einen zweiten eigenen Server auf SCNX mit eigenem Bot und stellst dort wieder her. Übe nie auf dem Live-Server mit der Option, die einen ganzen Bereich ersetzt.

## Was oft schiefgeht {#problems}

**Im Backup fehlt etwas.** Dem Bot fehlte **Administrator**, oder eine Rolle stand über ihm. Für Nachrichten war der Intent Message Content aus.

**Nach dem Wiederherstellen stimmen Rollen nicht.** Rollen über der eigenen kann der Bot nicht ändern.

**Anti-Nuke hat die Rollen deiner Hilfe entfernt.** Die Ausnahme fehlte. Die Meldung hat für ausgenommene Benutzer einen **Undo**-Button.

**Nachrichten stehen doppelt da.** Wiederhergestellte Nachrichten werden neu gepostet. Stelle nur die Bereiche wieder her, die du brauchst.

## Was du als Nächstes ergänzen kannst {#next}

- Nach dem Umbau den [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection) prüfen, neue Kanäle brauchen passende Rechte und Ausnahmen.
- [Logging](/de/docs/custom-bot/modules/administration/logging), um zu sehen, wer was geändert hat.

## Weiterführende Seiten {#related}

- [Server-Backups](/de/docs/scnx/guilds/backups#restore)
- [Trusted-Admins](/de/docs/scnx/guilds/trusted-admins#permissions)
