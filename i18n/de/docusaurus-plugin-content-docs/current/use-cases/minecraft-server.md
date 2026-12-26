---
title: "Minecraft-Community: Status, Whitelist, Hilfe"
sidebar_label: "Minecraft-Community"
description: "Discord zum Minecraft-Server einrichten: Spielerzahl und Status, Whitelist-Bewerbungen, Tickets, Regeln und Ping-Rollen."
---

# Community für einen Minecraft-Server

Für alle, die einen Java- oder Bedrock-Server samt Discord betreiben. Am Ende sieht man, ob der Server läuft und wie viele online sind, bewirbt sich per Formular für die Whitelist und bekommt Hilfe in Tickets.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Einen Minecraft-Server, der aus dem Internet erreichbar ist.
- Die Kanäle `#status`, `#whitelist`, privat `#whitelist-pruefung`, eine Ticket-Kategorie und eine Rolle "Whitelist".

Der Bot zeigt den Status deines Servers an. Befehle führt er dort nicht aus: Namen trägt dein Team weiterhin in der Serverkonsole in die Whitelist ein.

## So richtest du es ein {#setup}

### 1. Serverstatus {#status}

Aktiviere den [Minecraft-Serverstatus](https://scnx.app/de/glink?page=bot/modules?query=minecraft) und trage deinen Server ein:

| Feld                                   | Beispielwert                                      |
| -------------------------------------- | ------------------------------------------------- |
| Server-Adresse                         | `play.example.com`, bei Bedrock mit Port `:19133` |
| Bedrock Server?                        | Aus bei Java                                      |
| Status im Namen eines Kanals anzeigen? | An, mit einem gesperrten Sprachkanal              |
| Online-Status                          | `Spieler: %onlinePlayers% / %availableSlots%`     |
| Status in einer Nachricht anzeigen?    | An, in `#status`                                  |

Geprüft wird alle 10 Minuten. Offline wird erst nach zwei Prüfungen angezeigt, als Alarm für dein Monitoring taugt das also nicht.

### 2. Whitelist-Bewerbungen {#whitelist}

Aktiviere [Bewerbungen](/de/docs/custom-bot/modules/support/applications) und lege eine Kategorie an:

| Feld                                     | Beispielwert                                                 |
| ---------------------------------------- | ------------------------------------------------------------ |
| Bewerbungs-Kategorie-Name                | Whitelist                                                    |
| Benachrichtigungs-Kanal                  | #whitelist-pruefung                                          |
| Discord-Formular statt PN-Chat verwenden | An                                                           |
| Bewerbungsformular                       | Minecraft-Name, Altersgruppe, wie gefunden, wichtigste Regel |
| Rollen                                   | Whitelist                                                    |

Poste ein Panel in `#whitelist`. Schreib in die **Angenommen-Nachricht**, wann die Person freigeschaltet wird, und nimm erst an, wenn dein Team `/whitelist add <name>` in der Konsole ausgeführt hat.

### 3. Tickets bei Problemen {#tickets}

Aktiviere das [Ticket-System](/de/docs/custom-bot/modules/support/tickets) mit den Kategorien "Griefing melden" und "Sonstiges", jeweils mit Ticket-Kategorie, Kanal für den Button und Teamrollen. Koordinaten und Screenshots kannst du in der Nachricht im neuen Ticket erfragen. Diese Nachricht zu ändern, setzt unseren Professional-Plan voraus. Ohne ihn schreibst du die Bitte in die Nachricht über dem Button.

### 4. Regeln und Ping-Rollen {#rules}

Poste über [Als Bot anmelden](/de/docs/custom-bot/login-as-bot) die Regeln und eine Nachricht mit **Selbst-Rollen-Knöpfe** für "Events" und "Neustarts". Neustarts kündigst du mit einer [geplanten Nachricht](/de/docs/custom-bot/login-as-bot#scheduling) an.

### 5. Zahlen in der Kanalliste {#stats}

Mit [Channel-Stats](/de/docs/custom-bot/modules/administration/channel-stats) zeigt ein Kanal zum Beispiel `Mitglieder: %memberCount%`. Das Aktualisierungsintervall muss über sieben Minuten liegen.

## Häufige Fragen {#questions}

**Kann der Bot Spieler automatisch auf die Whitelist setzen?** Nein. Der Bot hat kein Modul, das Befehle auf deinem Minecraft-Server ausführt. Die Bewerbung vergibt die Discord-Rolle, den Namen trägt jemand aus deinem Team in der Konsole oder im Server-Panel ein.

**Gibt es eine Chat-Brücke zwischen Spiel und Discord?** Nicht als Modul. Das Minecraft-Modul zeigt nur den Status des Servers.

**Kann ich mehrere Server anzeigen, etwa Lobby und Survival?** Ja, lege unter **Minecraft-Server** pro Server einen Eintrag an. Gib jedem einen eigenen Kanalnamen oder eine eigene Statusnachricht, damit man sie unterscheiden kann.

**Wie gehe ich mit Meldungen über andere Spieler um?** Nutze dafür eine Ticket-Kategorie, keinen öffentlichen Kanal. Frage nach Spielername, Zeitpunkt und Screenshot und schließe das Ticket mit einer kurzen Notiz zur Entscheidung. Transkript und Log-Kanal zeigen, was besprochen wurde.

**Brauchen Spieler eine Rolle, um ein Ticket zu öffnen?** Nein. Lass Tickets für alle offen, die den Button sehen, damit auch abgelehnte Bewerber nachfragen können. Die Entscheidung über eine Bewerbung selbst bleibt trotzdem bei deinem Team.

**Was sehen Spieler, wenn der Server aus ist?** Kanalname und Statusnachricht zeigen dann deinen Offline-Text. Schreib dort hinein, wo du Wartungen ankündigst.

## Mit einem zweiten Account testen {#test}

1. Prüfe, ob Kanalname und Statusnachricht deinen Server zeigen.
2. Schick eine Whitelist-Bewerbung, nimm sie an und prüfe die Rolle "Whitelist".
3. Öffne über jeden Button ein Ticket, schließe es und sieh in den Log-Kanal.
4. Klick einen Ping-Button.

## Was oft schiefgeht {#problems}

**Der Server wird als offline angezeigt, obwohl er läuft.** DDoS-Schutz oder Firewall blockieren Anfragen aus Rechenzentren, die Adresse ist falsch oder beim Bedrock-Server fehlt der Port. Private Netzwerkadressen werden nicht unterstützt.

**Der Kanalname hinkt hinterher.** Discord begrenzt, wie oft ein Kanal umbenannt werden kann.

**Die Bewerbung lässt sich nicht abschicken.** Es ist noch eine offen, oder beim Chat sind Direktnachrichten deaktiviert.

**Der Ticket-Button fehlt.** Lade die Konfiguration neu und prüfe die Bot-Rechte im Kanal.

## Was du als Nächstes ergänzen kannst {#next}

- [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection).
- Spielerabfragen und eigene Befehle mit [Custom Commands](/de/docs/custom-commands/intro), etwa mit den [Mojang-Aktionen](/de/docs/custom-commands/reference/actions/bot-integrations/collection-mojang).

## Weiterführende Seiten {#related}

- [Referenz Minecraft-Serverstatus](/de/docs/custom-bot/modules/integrations/minecraft-status)
- [Team-Bewerbungen](/de/docs/use-cases/staff-applications)
