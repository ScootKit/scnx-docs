---
title: "Schutz vor Raids und Spam: die erste Stunde"
sidebar_label: "Schutz vor Raids und Spam"
description: "Gegen Raids, Scam-Links, Spam und Nukes absichern: empfohlene Werte, Honeypot, Lockdown, Logging und ein Test ohne Schaden."
---

# Schütze deinen Server vor Raids, Scams und Spam

Für neue Server oder solche, die gerade angegriffen wurden. Nach etwa einer Stunde hast du Filter für Spam und Scam-Links, Regeln für verdächtige Beitritte, eine Sperre für den Notfall und einen Alarm bei zerstörerischen Aktionen.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Die Bot-Rolle weit oben in der Rollenliste, mit **Rollen verwalten**, **Mitglieder kicken**, **Mitglieder bannen**, **Mitglieder im Timeout**, **Kanäle verwalten**, **Nachrichten verwalten** und **Audit-Log einsehen**.
- Einen privaten Kanal `#mod-log` und eine Rolle "Quarantäne", die nichts sieht.

Kein Bot kann gegen die Serverinhaberin, den Serverinhaber oder Mitglieder über seiner Rolle vorgehen.

## So richtest du es ein {#setup}

### 1. Grundeinstellungen {#basics}

Aktiviere [Moderation & Sicherheit](https://scnx.app/de/glink?page=bot/modules?query=moderation). Setze **Log-Kanal** und **Quarantäne-Rolle** und lege [Moderationslevel](/de/docs/custom-bot/modules/moderation#configuration-modlevels) für dein Team an. Gib vertrauenswürdigen Leveln **Automod umgehen**.

### 2. Links {#links}

In der Modul-Konfiguration:

| Feld                          | Startwert                                                            |
| ----------------------------- | -------------------------------------------------------------------- |
| Aktion bei Scam-Link          | mute. Voreingestellt ist "none"                                      |
| Level der Scam-Link-Erkennung | confirmed                                                            |
| Aktion bei Invite             | mute ist voreingestellt. delete löscht nur, none erlaubt Einladungen |

### 3. Spam {#spam}

Anti-Spam ist von Anfang an aktiv und schaltet stumm. Schalte in der **Anti-Spam-Konfiguration** die Optionen **Erkannte Spam-Nachrichten automatisch löschen** und **Link-Spam-Erkennung aktivieren** ein. Sollen Neulinge keine Links posten, aktiviere auch **Neue-Mitglieder-Einschränkungen aktivieren** und setze das **Link-Einschränkungsalter** auf `1d`. Gezählt wird ab dem Beitritt zu deinem Server, nicht ab dem Alter des Accounts.

### 4. Honeypot-Kanal {#honeypot}

Lege `#nicht-schreiben` an, für alle sichtbar und beschreibbar. Trage ihn unter **Honeypot** ein und wähle als Aktion **Mitglied softbannen**, das entfernt auch die letzten Nachrichten. Spam-Bots posten in jeden Kanal, echte Mitglieder lesen den Hinweis, den der Bot dort stehen lässt. Nimm deine Teamrollen bei den ignorierten Rollen auf.

### 5. Verdächtige Beitritte {#joins}

Beide Systeme sind von Anfang an aktiv und streng eingestellt. Passe sie an:

| System         | Feld                     | Voreinstellung | Startwert für offene Community |
| -------------- | ------------------------ | -------------- | ------------------------------ |
| Join Gate      | Minimales Accountalter   | 3 Tage         | 3 Tage                         |
| Join Gate      | Profilbild verlangen     | An             | Aus                            |
| Anti-Join-Raid | Maximale Beitrittsanzahl | 3              | 10                             |
| Anti-Join-Raid | Zeitfenster (in Minuten) | 5              | 1                              |

Beide nutzen die Aktion Quarantäne. Ohne gesetzte **Quarantäne-Rolle** schlägt sie fehl. Vor einem angekündigten Event mit vielen Beitritten erhöhst du das Raid-Limit. Soll jede neue Person geprüft werden, ergänze die [Verifikation](/de/docs/use-cases/member-onboarding).

![Die Anti-Join-Raid-Konfiguration mit höchstens 10 neuen Nutzern innerhalb von 1 Minute und der Aktion quarantine](@site/docs/assets/use-cases/anti-join-raid-de.png)

### 6. Lockdown {#lockdown}

Aktiviere in der **Lockdown-Konfiguration** die Option **Lockdown-System aktivieren?**. Dein Team nimmt dann mit `/moderate lockdown enable:True` den Mitgliedern die Schreibrechte und trennt sie aus Sprachkanälen, `enable:False` stellt die Kanalrechte wieder her. **Automatischer Lockdown bei Join-Raid?** ist ein guter Anfang. Den Auslöser durch das Join Gate lässt du aus, sonst sperrt ein einziger neuer Account den ganzen Server.

### 7. Nuke-Schutz und Logs {#nuke}

Aktiviere den [Anti-Nuke-Schutz](/de/docs/custom-bot/modules/moderation/anti-nuke), setze den **Log-Kanal** und trage bei **Ausgenommene Benutzer** nur Inhaber und ein oder zwei Vertraute ein. Lies vorher die [Grenzen](/de/docs/custom-bot/modules/moderation/anti-nuke#considerations). Aktiviere außerdem [Fortgeschrittenes Logging](/de/docs/custom-bot/modules/administration/logging) für Nachrichten, Mitglieder, Rollen und Kanäle.

Verlange in Discord zusätzlich Zwei-Faktor-Authentifizierung für die Moderation und nimm **Administrator** von Rollen, die es nicht brauchen.

## Häufige Fragen {#questions}

**Stoppt das jeden Raid?** Nein. Die Filter bremsen Angreifer und erkennen übliche Muster. Jemand aus dem Team sollte trotzdem in `#mod-log` schauen und wissen, wie man einen Lockdown startet.

**Brauche ich dafür einen zweiten Moderations-Bot?** Für die hier beschriebenen Funktionen nicht. Läuft schon einer, schalte dort dieselben Filter aus, sonst wird doppelt bestraft.

## Mit einem zweiten Account testen {#test}

Sag deinem Team vorher Bescheid und nimm einen Account ohne Teamrollen.

1. Sende dieselbe Nachricht fünfmal innerhalb von fünf Sekunden. Der Account wird stummgeschaltet und protokolliert. Standardmäßig dauert das 14 Tage, hebe es danach mit `/moderate unmute` auf.
2. Poste einen Einladungslink zu einem anderen Discord-Server und prüfe die Aktion.
3. Schreib in den Honeypot-Kanal. Beim Softban fliegt der Testaccount vom Server und muss neu beitreten.
4. Tritt ohne Profilbild bei, falls du diese Regel behalten hast.
5. Starte einen Lockdown für eine Minute und hebe ihn wieder auf.

Teste den Scam-Schutz nicht mit echten schädlichen Links und den Anti-Nuke nicht, indem du Kanäle löschst, die du behalten willst.

## Was oft schiefgeht {#problems}

**Es wird nichts erkannt.** Der Account hat eine Rolle mit **Automod umgehen**, der Kanal ist ausgenommen oder der Intent **Message Content** wurde im Discord Developer Portal ausgeschaltet.

**Echte Mitglieder landen nach einer Erwähnung von außen in Quarantäne.** Das Raid-Limit ist für deinen normalen Zulauf zu niedrig.

**Stummschalten oder Bannen klappt nicht.** Die Bot-Rolle steht unter der Rolle der Person, oder ein Recht fehlt. Sieh auf der Seite mit den **Problemen** nach.

**Scam-Links bleiben stehen.** **Aktion bei Scam-Link** steht noch auf "none".

## Was du als Nächstes ergänzen kannst {#next}

- Ein [Backup](/de/docs/use-cases/before-big-changes) deiner Kanäle und Rollen. Das Rückgängigmachen im Anti-Nuke ersetzt kein Backup.

## Weiterführende Seiten {#related}

- [Referenz Moderation und Sicherheit](/de/docs/custom-bot/modules/moderation)
- [Neue Mitglieder](/de/docs/use-cases/member-onboarding)
