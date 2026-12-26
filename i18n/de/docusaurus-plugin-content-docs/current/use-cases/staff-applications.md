---
title: "Team-Bewerbungen: vom Formular zur Rolle"
sidebar_label: "Team-Bewerbungen"
description: "Moderatoren fair suchen: Bewerbungs-Panel, Prüfkanal, automatische Rolle, Moderationsrechte, Teamliste und was danach kommt."
---

# Team-Bewerbungen, vom Formular zur Rolle

Für Server, die Moderatoren oder Helfer suchen und einen fairen Ablauf wollen. Am Ende bewerben sich Mitglieder per Button, die Teamleitung entscheidet in einem privaten Kanal, angenommene Personen bekommen die Rolle und deine Teamliste aktualisiert sich selbst.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Eine Rolle "Probe-Moderator", einen privaten Kanal `#bewerbungen` für die Leitung und einen öffentlichen Kanal `#mitmachen`.
- Die Anzahl der Bewerbungs-Kategorien hängt von deinem Plan ab, siehe [Planbeschränkungen](/de/docs/scnx/guilds/plans#features).

## So richtest du es ein {#setup}

### 1. Kategorie anlegen {#category}

Aktiviere [Bewerbungen](https://scnx.app/de/glink?page=bot/modules?query=applications) und öffne in der Konfiguration die **Bewerbungen-Kategorien**.

| Feld                                           | Beispielwert                              |
| ---------------------------------------------- | ----------------------------------------- |
| Bewerbungs-Kategorie-Name                      | Moderator                                 |
| Benachrichtigungs-Kanal                        | #bewerbungen                              |
| Fragen                                         | siehe unten                               |
| Rollen                                         | Probe-Moderator                           |
| Rolle zum Bewerben verlangen                   | An, mit "Mitglied" oder einer Level-Rolle |
| Rolle verlangen, um Bewerbungen zu bearbeiten? | An, mit deiner Rolle "Teamleitung"        |

Fragen, die gute von schwachen Antworten trennen: Zeitzone und Stunden pro Woche; "Jemand beleidigt andere, ein Mitglied verlangt von dir einen Bann. Was tust du?"; "Was würdest du an diesem Server ändern?".

Benenne die Kategorie nicht um, nachdem Bewerbungen eingegangen sind.

### 2. Chat oder Formular wählen {#form}

Standardmäßig stellt der Bot die Fragen einzeln per Direktnachricht. Dafür müssen Direktnachrichten vom Server erlaubt sein, abbrechen geht mit `!cancel`. Mit **Discord-Formular statt PN-Chat verwenden** öffnet sich ein Fenster in Discord, mit höchstens 5 Textfragen zu je maximal 700 Zeichen.

### 3. Panel posten {#panel}

Öffne die **Bewerbungs-Panels**, wähle `#mitmachen`, schreibe, was du erwartest und wann du antwortest, und wähle die Kategorien aus. Standardmäßig wählen Mitglieder aus einem Dropdown, für einen Button pro Kategorie stellst du den **Stil** auf buttons. Lade die Konfiguration neu. Mitglieder können auch `/apply` nutzen.

### 4. Wartezeit und Begründung {#rules}

Aktiviere in der Modul-**Konfiguration** den Cooldown zwischen Bewerbungen mit `30d` und die Pflichtbegründung beim Annehmen oder Ablehnen. Schreib in die Ablehnungsnachricht `%reason%`, damit die Person weiß, warum.

### 5. Rechte für die neue Moderation {#rights}

Die Rolle allein bringt keine Moderationsbefehle. Lege in den [Moderationsleveln](/de/docs/custom-bot/modules/moderation#configuration-modlevels) ein Level "Probe" für die Rolle "Probe-Moderator" an, nur mit Verwarnen und Stummschalten. Erlaube der Rolle außerdem unter **Servereinstellungen > Integrationen** den Befehl `/moderate`. Bannen und Kicken bekommt ein höheres Level.

### 6. Team zeigen {#staff-list}

Aktiviere die [Teammitglieder-Liste](/de/docs/custom-bot/modules/administration/team-list), wähle einen Kanal und nimm "Probe-Moderator" mit deinen anderen Teamrollen auf. Die Liste wird alle 15 Minuten aktualisiert.

## Häufige Fragen {#questions}

**Sehen Bewerber die Antworten anderer?** Nein. Bewerbungen landen im Benachrichtigungs-Kanal, lesen kann sie nur, wer diesen Kanal sieht. Beschränke ihn auf die Leitung.

**Kann ich für mehrere Rollen gleichzeitig suchen?** Ja, mit einer Kategorie pro Rolle, soweit dein Plan das zulässt. Jede Kategorie hat eigene Fragen, einen eigenen Prüfkanal und eigene Rollen. Pro Mitglied ist nur eine Bewerbung gleichzeitig offen.

**Wie lange darf eine Entscheidung dauern?** Eine Frist setzt der Bot nicht. Schreib ins Panel, bis wann du antwortest, und vereinbart im Team, wer den Kanal wöchentlich durchgeht. So bleibt niemand unbeantwortet, und die nächste Bewerbung wird nicht blockiert.

## Mit einem zweiten Account testen {#test}

1. Klick mit einem Account, der die verlangte Rolle hat, den Button in `#mitmachen` und beantworte alle Fragen.
2. Sieh dir die Nachricht in `#bewerbungen` an.
3. Nimm die Bewerbung mit deinem Leitungs-Account per **Annehmen** an, mit Begründung.
4. Prüfe Rolle und Direktnachricht.
5. Führe mit dem neuen Account `/moderate warn` an einem Testmitglied aus. `/moderate ban` muss abgelehnt werden.
6. Lehne eine zweite Testbewerbung ab. Der Cooldown verhindert dann einen direkten neuen Versuch.

## Was oft schiefgeht {#problems}

**Der Bot meldet, dass er keine Direktnachricht schicken konnte.** Beim Chat per Direktnachricht sind die Direktnachrichten deaktiviert. Nutze das Formular oder bitte um Freigabe.

**Es heißt, es gebe schon eine offene Bewerbung.** Nimm die alte erst an oder lehne sie ab.

**Die Leitung kann nicht annehmen.** Ihre Rolle steht nicht bei den Rollen, die Bewerbungen bearbeiten dürfen.

**Die Rolle wird nicht vergeben.** Der Bot braucht **Rollen verwalten** und muss über "Probe-Moderator" stehen.

**Das Panel fehlt.** Prüfe, ob der Bot in `#mitmachen` Nachrichten und Embeds senden darf, und lade die Konfiguration neu.

**`/moderate` meldet fehlende Rechte.** Die Rolle steckt in keinem Moderationslevel mit dieser Berechtigung.

## Was du als Nächstes ergänzen kannst {#next}

- Schichten, Beförderungen und Abwesenheiten mit dem [Staff Management](/de/docs/custom-bot/modules/moderation/staff-management) festhalten. Es ist für Community-Teams gedacht, nicht für Arbeitsverhältnisse.
- Soll die Leitung Bot-Einstellungen ändern, füge sie als [Trusted-Admins](/de/docs/scnx/guilds/trusted-admins) mit genau den nötigen Rechten hinzu.

## Weiterführende Seiten {#related}

- [Referenz zum Bewerbungs-Modul](/de/docs/custom-bot/modules/support/applications)
- [Moderation und Sicherheit](/de/docs/custom-bot/modules/moderation)
- [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection)
