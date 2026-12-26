---
title: "Botwechsel: Reihenfolge und Kontrollen"
sidebar_label: "Umzug von einem anderen Bot"
description: "Andere Bots Schritt für Schritt ersetzen: was bleibt, was nicht, in welcher Reihenfolge du Module umstellst und wie du Doppelungen vermeidest."
---

# Ohne Ausfall von einem anderen Bot umziehen

Für Server, die ein oder mehrere andere Bots nutzen und auf einen eigenen SCNX-Bot wechseln wollen. Beide laufen eine Zeit lang parallel, du stellst eine Funktion nach der anderen um und verlierst dabei weder Tickets noch Rollen oder Moderation.

## Das brauchst du {#requirements}

- Eine neue Discord-Anwendung für deinen [Custom-Bot](/de/docs/custom-bot). Verwende nicht den Token eines Bots, der noch läuft.
- Eine Stunde, um aufzuschreiben, was deine jetzigen Bots tun.

## Was bleibt erhalten {#carries-over}

| Daten                       | Was passiert                                                                                                         |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Kanäle, Rollen, Rechte      | Bleiben. Sie gehören deinem Server, nicht einem Bot                                                                  |
| Level und XP                | Kein Import. Werte setzt du von Hand, siehe [unten](#levels)                                                         |
| Verwarnungen und Historie   | Kein Import von anderen Bots. Behalte den alten Log-Kanal                                                            |
| Ticket-Transkripte          | Bleiben beim alten Bot. Vorher dort exportieren                                                                      |
| Buttons des alten Bots      | Gehören ihm und funktionieren nach seinem Entfernen nicht mehr                                                       |
| Reaktionsrollen-Nachrichten | Die Nachricht kann bleiben, SCNX kann [Reaktionsrollen](/de/docs/custom-bot/modules/bot/reaction-roles) daran hängen |
| Eigene Befehle              | Mit [Custom Commands](/de/docs/custom-commands/intro) nachbauen                                                      |

## In dieser Reihenfolge umziehen {#order}

### 1. Backup erstellen {#backup}

Erstelle ein [Server-Backup](/de/docs/scnx/guilds/backups#manual), bevor du Rollen oder Kanäle änderst.

### 2. Bot hinzufügen und Rolle einordnen {#invite}

Richte deinen Bot ein und schiebe seine Rolle über die Rollen, die er verwalten soll, auch über Level- und Selbstrollen des alten Bots. Aktiviere noch kein Modul.

### 3. Zuerst die stillen Funktionen {#quiet}

Beginne mit dem, was nicht doppelt stören kann: [Teammitglieder-Liste](/de/docs/custom-bot/modules/administration/team-list), [Channel-Stats](/de/docs/custom-bot/modules/administration/channel-stats), [Logging](/de/docs/custom-bot/modules/administration/logging) in einen neuen Kanal. Aktivieren kannst du sie auf der [Modulseite](https://scnx.app/de/glink?page=bot/modules).

### 4. Dann eine sichtbare Funktion nach der anderen {#switch}

Für Begrüßung, Selbstrollen, Benachrichtigungen und Moderation jeweils:

1. SCNX-Modul in einem versteckten Testkanal einrichten.
2. Mit einem zweiten Account testen.
3. Die Funktion **im alten Bot ausschalten**.
4. Das SCNX-Modul auf den echten Kanal stellen und neu laden.

Die Moderation hat keinen Testkanal: Sobald das Modul aktiv ist, wirken ihre Schutzsysteme auf dem ganzen Server. Schalte Anti-Spam und Raidschutz im alten Bot direkt vorher aus.

Begrüßung, Anti-Spam, Raidschutz und Auto-Rollen dürfen nie in beiden gleichzeitig laufen, sonst gibt es doppelte Nachrichten und doppelte Strafen.

### 5. Tickets und Bewerbungen zuletzt {#tickets}

Poste den neuen Ticket-Button in einem neuen Kanal und entferne den alten. Der alte Bot läuft weiter, bis seine offenen Tickets geschlossen sind.

### 6. Level {#levels}

Aktiviere [Level](/de/docs/custom-bot/modules/community/levels), wenn du so weit bist. Um aktiven Mitgliedern XP zurückzugeben, aktivierst du die Option **Cheats**, führst für jede Person `/manage-levels edit-xp set user:@name value:5000` aus und schaltest die Option danach wieder aus. Auf großen Servern kannst du auch neu starten und langjährigen Mitgliedern eine Rolle geben.

### 7. Befehle und Aufräumen {#cleanup}

Mitglieder sehen die Befehle beider Bots. Schalte SCNX-Befehle, die du noch nicht willst, auf der Seite [Befehle](/de/docs/custom-bot/commands) aus und schränke andere in den [Befehlsrechten von Discord](/de/docs/custom-bot/slash-commands) ein. Läuft alles, entfernst du den alten Bot.

## Häufige Fragen {#questions}

**Kann SCNX Daten aus meinem alten Bot übernehmen?** Es gibt keinen Import für Level, Verwarnungen, Tickets oder Einstellungen anderer Bots. Plane ein, die Funktionen neu einzurichten und alte Logs dort zu behalten, wo sie sind.

**Können beide Bots dauerhaft auf dem Server bleiben?** Ja, wenn jede Funktion nur in einem von beiden läuft. Achte auf gleichnamige Befehle, Mitglieder greifen schnell zum falschen.

**Was, wenn mittendrin etwas schiefgeht?** Schalte die Funktion bei SCNX auf der Modulseite aus und im alten Bot wieder ein. Das geht, solange der alte Bot noch da ist, entferne ihn also zuletzt.

**Müssen Mitglieder etwas tun?** Meistens nicht. Sag ihnen, welche Befehle und Kanäle neu sind, und bitte sie, die neuen Rollen- und Ticket-Buttons zu nutzen.

**Wie lange dauert der Umzug?** Das hängt davon ab, wie viele Funktionen du nutzt. Du musst nicht alles an einem Tag schaffen: Jede Funktion lässt sich einzeln umstellen, und dazwischen läuft der Server normal weiter.

## Mit einem zweiten Account testen {#test}

1. Tritt dem Server bei: genau eine Begrüßung, die richtigen Rollen.
2. Klick die Rollen-Buttons.
3. Löse eine Anti-Spam-Regel aus: genau eine Strafe.
4. Öffne und schließe ein Ticket.
5. Sieh auf die Seite mit den **Problemen** deines Bots.

## Was oft schiefgeht {#problems}

**Rollen lassen sich nicht vergeben.** Die Rolle des neuen Bots steht darunter.

**Zwei Begrüßungen.** Die Funktion ist im alten Bot noch an.

**Alte Buttons melden "Interaktion fehlgeschlagen".** Sie gehören dem entfernten Bot. Poste neue Nachrichten.

**Neue Mitglieder landen plötzlich in Quarantäne.** Mit der Moderation gehen auch Join Gate und Anti-Join-Raid an. Siehe [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection#joins).

## Was du als Nächstes ergänzen kannst {#next}

- [Neue Mitglieder](/de/docs/use-cases/member-onboarding) mit Verifikation.
- Kommst du von einem Ticket-Bot und brauchst Zuweisung, Themen oder KI-Antworten, sieh dir den [Support-Bot](/de/docs/use-cases/product-support) an. Er setzt mindestens unseren Unlimited-Plan voraus.

## Weiterführende Seiten {#related}

- [Alle Module](/de/docs/custom-bot/modules)
- [Fehlerbehebung beim Custom-Bot](/de/docs/custom-bot/troubleshooting)
