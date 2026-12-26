---
title: "Game-Community: Bugreports und Playtests"
sidebar_label: "Game-Community"
description: "Den Discord-Server eines Spiels aufsetzen: Forum für Bugreports, Ankündigungen, Playtest-Bewerbungen, Ping-Rollen und private Tickets."
---

# Server für eine Game-Community

Für Studios und Teams, die den Discord-Server eines Spiels betreiben. Am Ende melden Spieler Bugs in einem Forum, Ankündigungen erreichen die richtigen Leute, Playtester bewerben sich per Formular und private Anliegen landen in Tickets.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot). Alle Module unten laufen darauf.
- Einen Forumkanal für Bugs, einen Ankündigungskanal, einen privaten Kanal für Bewerbungen und eine Rolle "Playtester".
- Wie viele Bewerbungs-Kategorien du anlegen kannst, hängt von deinem Plan ab, siehe [Planbeschränkungen](/de/docs/scnx/guilds/plans#features). Für kommerzielle Nutzung von SCNX brauchst du unseren Professional-Plan, siehe [kommerzielle Nutzung](/de/docs/scnx/guilds/faq#commercial-usage).

Module aktivierst du unter [Module](https://scnx.app/de/glink?page=bot/modules), eingestellt werden sie unter [Konfiguration](https://scnx.app/de/glink?page=bot/configuration). Nach dem Speichern lädst du die Konfiguration neu.

## So richtest du es ein {#setup}

### 1. Bugreports im Forum {#bugs}

1. Lege einen Forumkanal `#bugreports` an, mit den Tags "Behoben", "Bestätigt" und "Duplikat".
2. Aktiviere das Modul [Forum-Support](/de/docs/custom-bot/modules/support/forum-support) und trage den Kanal unter **Forumkanäle** ein.

| Feld                           | Beispielwert                                                                                                    |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| Nachricht bei Posterstellung   | "Danke %userMention%. Bitte ergänze: Plattform, Spielversion, Schritte zum Nachstellen, Screenshot oder Video." |
| Schließen-Knopf hinzufügen?    | An                                                                                                              |
| Team-Rollen                    | Entwicklung, Community-Management                                                                               |
| Tag beim Schließen hinzufügen? | An                                                                                                              |
| Geschlossen-Tag                | Behoben                                                                                                         |

Der Bot postet deine Nachricht als erste Antwort und pinnt sie an. Dein Team schließt Beiträge über den Button oder über **Apps > Close Thread**.

Dieses Modul ist nicht der Forum Support des Support-Bots. Der bietet zusätzlich Zuweisung und Warteschlange und ist im Early Access.

### 2. Ankündigungen {#announcements}

1. Mach `#ankuendigungen` zu einem Ankündigungskanal und aktiviere [Automatische Veröffentlichung](/de/docs/custom-bot/modules/tools/auto-publisher). Server, die deinem Kanal folgen, bekommen so jeden Beitrag.
2. Schreibe Patchnotes auf der Seite [Als Bot anmelden](/de/docs/custom-bot/login-as-bot). Du kannst sie für den Releasezeitpunkt [planen](/de/docs/custom-bot/login-as-bot#scheduling).

Nachrichten von Bots werden nur veröffentlicht, wenn **Bots ignorieren?** ausgeschaltet ist. Schalte es aus, wenn du Ankündigungen über deinen Bot schreibst.

### 3. Ping-Rollen {#ping-roles}

Sende über "Als Bot anmelden" eine Nachricht mit **Selbst-Rollen-Knöpfe** in `#rollen`, einen Button pro Rolle: "Patchnotes", "Events", "Playtest-News". Erwähne in Ankündigungen die passende Rolle. So entscheiden Spieler selbst, was sie pingt. Siehe [Nachrichten-Editor](/de/docs/scnx/guilds/message-editor).

Der Bot braucht **Rollen verwalten**, und seine Rolle muss über diesen Rollen stehen.

### 4. Playtest-Bewerbungen {#playtests}

Aktiviere [Bewerbungen](/de/docs/custom-bot/modules/support/applications) und lege eine Kategorie an:

| Feld                                     | Beispielwert                                            |
| ---------------------------------------- | ------------------------------------------------------- |
| Bewerbungs-Kategorie-Name                | Playtest                                                |
| Benachrichtigungs-Kanal                  | #playtest-bewerbungen                                   |
| Discord-Formular statt PN-Chat verwenden | An                                                      |
| Bewerbungsformular                       | Plattform, Stunden pro Woche, Hardware, bisherige Tests |
| Rollen                                   | Playtester                                              |

Mit einem [Bewerbungs-Panel](/de/docs/custom-bot/modules/support/applications#configuration-panels) in `#playtest` bewerben sich Spieler per Klick. Nach **Annehmen** durch dein Team gibt es die Rolle. Lege einen privaten Kanal an, den nur diese Rolle sieht.

Ein Discord-Formular hat höchstens 5 Textfragen. Längere Bewerbungen laufen über den Chat per Direktnachricht.

### 5. Private Anliegen {#private}

Accounts, Zahlungen und Meldungen über Belästigung gehören nicht in ein öffentliches Forum. Nutze das [Ticket-System-Modul](/de/docs/custom-bot/modules/support/tickets) mit einer Kategorie "Account-Hilfe", oder den [Support-Bot](/de/docs/use-cases/product-support), wenn du Themen, KI-Antworten und Berichte brauchst.

## Häufige Fragen {#questions}

**Können Spieler Bugs auch privat melden?** Ja, über die Ticket-Kategorie aus Schritt 5. Sinnvoll ist das bei Sicherheitslücken oder wenn Screenshots persönliche Daten zeigen. Schreib diesen Hinweis auch in deine Forum-Vorlage.

**Kann der Bot Bugs automatisch ins Trackingsystem übertragen?** Nicht mit dem Forum-Modul. Dafür baust du einen eigenen Ablauf, siehe unten.

## Mit einem zweiten Account testen {#test}

1. Erstelle einen Bugbeitrag. Der Bot antwortet mit deiner Vorlage und dem Button.
2. Schließe ihn und prüfe, ob der Tag "Behoben" gesetzt wird.
3. Klick einen Ping-Button zweimal: Rolle kommt und geht wieder.
4. Schick eine Playtest-Bewerbung, nimm sie mit deinem Account an und prüfe Rolle und Kanal.
5. Poste in `#ankuendigungen` und prüfe die Veröffentlichung.

## Was oft schiefgeht {#problems}

**Forum-Support schaltet sich nach dem Schließen ab.** Den Tag aus **Geschlossen-Tag** gibt es im Forum nicht. Lege ihn genau mit diesem Namen an und aktiviere das Modul erneut.

**Keine Antwort in neuen Beiträgen.** Der Kanal fehlt unter **Forumkanäle**, oder dem Bot fehlt dort **Nachrichten in Threads senden**.

**Keine Rolle nach der Annahme.** Die Bot-Rolle steht unter "Playtester".

**Ankündigungen werden nicht veröffentlicht.** Discord begrenzt, wie oft du veröffentlichen kannst. Bot-Nachrichten werden übersprungen, solange **Bots ignorieren?** an ist.

## Was du als Nächstes ergänzen kannst {#next}

- [Vorschläge](/de/docs/custom-bot/modules/administration/suggestions) für Ideen mit Abstimmung.
- Aus Bugbeiträgen Tickets in eurem Tracker erzeugen geht mit einem Ablauf in Custom Commands, etwa mit den [Jira-](/de/docs/custom-commands/reference/actions/bot-integrations/collection-jira) oder [GitHub-Aktionen](/de/docs/custom-commands/reference/actions/bot-integrations/collection-github).

## Weiterführende Seiten {#related}

- [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection)
- [Neue Mitglieder](/de/docs/use-cases/member-onboarding)
- [Automatische Nachrichten](/de/docs/custom-bot/modules/tools/auto-messager)
