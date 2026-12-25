---
sidebar_position: 2
title: "Feature-Vergleich der Support-Bot-Systeme"
description: "Tabellen mit den Funktionen von Modmail, Ticket-System, Forum-Support und Sprachsupport im SCNX Support-Bot. Zum Nachschlagen, welches System was kann."
sidebar_label: "Feature-Vergleich"
---

# Feature-Vergleich

Der SCNX Support-Bot bietet vier Support-Systeme. Du kannst beliebige Kombinationen davon aktivieren - sie teilen sich denselben Bot, die Blockierungsliste, die Öffnungszeiten und die Statistiken. Nutze die Tabellen unten, um das richtige System zu finden.

## Auf einen Blick {#at-a-glance}

|                                         | Modmail                | Ticket-System                 | Forum-Support                            | Sprachsupport               |
| --------------------------------------- | ---------------------- | ----------------------------- | ---------------------------------------- | --------------------------- |
| **Wie Mitglieder dich erreichen**       | DM an den Bot          | Knopf anklicken               | Beitrag in einem öffentlichen Forum      | Einem Sprachkanal beitreten |
| **Sichtbarkeit**                        | Privat                 | Privater Kanal                | **Öffentlicher Thread**                  | Privater Sprachkanal        |
| **Art der Konversation**                | Text (weitergeleitet)  | Text (im Kanal)               | Text (öffentlich)                        | Live-Sprache                |
| **Eingebaute KI-Erstantwort**           | ➖ (über AI FAQ)       | ➖ (über AI FAQ)              | ✅                                       | ❌                          |
| **Gemeinsame Warteschlange & Claiming** | ✅                     | ✅                            | ✅                                       | ✅ (Nächsten holen)         |
| **Auto-Schließen & SLA-Erinnerungen**   | ✅                     | ✅                            | ✅                                       | ➖                          |
| **Feedback & Sternebewertungen**        | ✅                     | ✅                            | ✅                                       | ✅                          |
| **Statistiken & Wartezeit**             | ✅                     | ✅                            | ✅                                       | ✅                          |
| **Am besten für**                       | Privater 1:1-Support   | Strukturierte private Tickets | Öffentliche, wiederverwendbare Antworten | Echtzeit-Sprachsupport      |
| **Verfügbarkeit**                       | Alle Support-Bot-Pläne | Alle Support-Bot-Pläne        | Early-Access-Vorschau                    | Alle Support-Bot-Pläne      |

:::info Legende
✅ unterstützt &nbsp;·&nbsp; ❌ nicht unterstützt &nbsp;·&nbsp; ➖ für die Funktionsweise dieses Systems nicht relevant
:::

Die ausführlichen Tabellen unten vergleichen die drei **textbasierten** Systeme im Detail. Der **Sprachsupport** ist ein Live-Sprach-Flow statt eines Text-Ticket-Flows und wird daher in der Übersicht oben sowie in seiner eigenen [Einführung](/de/docs/support-bot/voice-support/intro) behandelt, nicht Zeile für Zeile hier.

:::info AI FAQ
[AI FAQ](/de/docs/support-bot/ai-faq/intro) ist eine Beta-Funktion für alle Server, die sich über Modmail und das Ticket-System legt (Forum-Support hat seine eigenen [eingebauten KI-Antworten](/de/docs/support-bot/forum-support/ai-deflection)). Es nutzt eine vom Team gepflegte Wissensdatenbank, um Fragen zu beantworten und einfache Anfragen abzufangen, bevor ein Ticket geöffnet wird - es ist also kein konkurrierendes System. Siehe die [AI-FAQ-Einführung](/de/docs/support-bot/ai-faq/intro).
:::

## Welches Support-System soll ich nehmen? {#which-system}

| Deine Situation                                                             | Nimm                                                                     | Warum                                                                               |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- |
| Mitglieder haben private Fragen und sollen keinen Kanal suchen müssen       | [Modmail](/de/docs/support-bot/modmail/intro)                            | Sie schreiben deinem Bot eine DM. Dafür müssen Direktnachrichten offen sein         |
| Du willst einen Kanal pro Anliegen, geöffnet per Knopf oder Menü            | [Ticket-System](/de/docs/support-bot/ticket-system/intro)                | Mitglied und Team schreiben im selben Kanal                                         |
| Dieselben Fragen kommen immer wieder und andere sollen die Antworten finden | [Forum-Support](/de/docs/support-bot/forum-support/intro) (Early Access) | Die Threads sind öffentlich und durchsuchbar. Nichts für Vertrauliches              |
| Probleme lassen sich im Gespräch leichter lösen                             | [Voice Support](/de/docs/support-bot/voice-support/intro)                | Mitglieder warten in einer Sprach-Warteschlange und dein Team holt sie ins Gespräch |

Du kannst die Systeme kombinieren, zum Beispiel das Ticket-System für Probleme mit Konten, Forum-Support für Anleitungsfragen und Voice Support zu festen Zeiten. Gegen wiederkehrende Fragen hilft in allen Fällen die [KI FAQ](/de/docs/support-bot/ai-faq/intro).

## Wie Mitglieder Support starten

|                                                           | Modmail | Ticket-System | Forum-Support |
| --------------------------------------------------------- | :-----: | :-----------: | :-----------: |
| In einem öffentlichen Forum-Kanal posten                  |   ❌    |      ❌       |      ✅       |
| Tickets per DM erstellen                                  |   ✅    |      ❌       |      ➖       |
| Tickets in einem Kanal erstellen (Knöpfe/Dropdown)        |   ✅    |      ✅       |      ➖       |
| Tickets per Slash-Befehl öffnen                           |   ❌    |      ✅       |      ❌       |
| Teammitglieder können Tickets im Namen von Nutzern öffnen |   ✅    |      ✅       |      ❌       |
| Eigene Willkommensnachricht bei Team-eröffnetem Ticket    |   ✅    |      ❌       |      ❌       |

## Nachrichten & Kommunikation

|                                                        | Modmail | Ticket-System | Forum-Support |
| ------------------------------------------------------ | :-----: | :-----------: | :-----------: |
| Konversation findet direkt im Kanal/Thread statt       |   ❌    |      ✅       |      ✅       |
| Nachrichten werden per DM weitergeleitet               |   ✅    |      ❌       |      ➖       |
| Anonyme Team-Nachrichten                               |   ✅    |      ❌       |      ❌       |
| Snippets (wiederverwendbare Schnellantworten)          |   ✅    |      ❌       |      ❌       |
| Anpassbare Bot-Nachrichten (Willkommen, Schließen ...) |   ✅    |      ✅       |      ✅       |
| Thread nur für Ersteller & Team                        |   ❌    |      ➖       |      ✅       |
| Knopf „Frühere Tickets ansehen"                        |   ✅    |      ❌       |      ❌       |

## Ticket-Verwaltung

|                                            | Modmail | Ticket-System | Forum-Support |
| ------------------------------------------ | :-----: | :-----------: | :-----------: |
| Themen / Kategorien                        |   ✅    |      ✅       |      ✅       |
| Claiming / Zuweisung                       |   ✅    |      ✅       |      ✅       |
| Beanspruchtes zurück in die Warteschlange  |   ➖    |      ➖       |      ✅       |
| Halten / pausieren                         |   ❌    |      ✅       |      ✅       |
| Umbenennen                                 |   ✅    |      ✅       |      ➖       |
| Zusätzliche Mitglieder                     |   ❌    |      ✅       |      ➖       |
| Geplantes Schließen                        |   ❌    |      ✅       |      ❌       |
| Schließanfragen (Bestätigung Nutzer/Team)  |   ❌    |      ✅       |      ❌       |
| Schließgründe (eigene & vordefinierte)     |   ✅    |      ✅       |      ❌       |
| Limit: ein Ticket pro Nutzer               |   ✅    |      ✅       |      ✅       |
| Priorität pro Thema                        |   ✅¹    |      ✅¹       |      ✅       |
| Priorität nach Mitglieder-Rolle            |   ✅¹    |      ✅¹       |      ✅       |
| Knopf „Schließen" / „Als gelöst markieren" |   ✅    |      ✅       |      ✅       |
| „Gelöst"-Tag beim Schließen anwenden       |   ➖    |      ➖       |      ✅       |
| Beim Schließen archivieren                 |   ✅    |      ❌       |      ✅       |
| Geschlossene wieder öffnen                 |   ✅    |      ❌       |      ❌       |
| DM-Bestätigung beim Schließen              |   ✅    |      ✅       |      ✅       |
| Transkript an Schließ-DM anhängen          |   ✅    |      ✅       |      ✅       |

¹ Über die [Ticket-Warteschlange](/docs/support-bot/general/ticket-queue).

### Modmail oder Ticket-System: Claiming und Auto-Schließen {#claiming-autoclose-differences}

|                                                    | Modmail                                                                 | Ticket-System                                                                 |
| -------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Anderes Teammitglied zuweisen                      | `/modmail assign`                                                       | `/ticket assign`, falls eingeschaltet                                         |
| Nicht zugewiesene Teammitglieder schreiben         | Einstellbar. Ihre Nachrichten gehen nicht an das Mitglied.              | Keine solche Option. Du kannst beanspruchte Tickets vor ihnen verbergen.      |
| Zuweisung beim Themenwechsel                       | Wird entfernt, wenn die Option dafür im Claiming an ist                 | Wird entfernt, wenn die Option dafür beim Thema an ist                        |
| Automatisch zuweisen bei der ersten Antwort        | Einstellbar                                                             | Nein                                                                          |
| Kanal bis zum Claim sperren, beim Claim umbenennen | Nein                                                                    | Einstellbar                                                                   |
| Auto-Schließen für ein Ticket abschalten           | `/modmail autoclose`, falls erlaubt                                     | `/ticket autoclose`, falls erlaubt, oder mit `/ticket hold` pausieren         |
| Geschlossenes Ticket wieder öffnen                 | Möglich mit „Erneutes Öffnen aktivieren?", wenn der Kanal erhalten bleibt | Nein                                                                          |

## Automatisierung

|                                                      | Modmail | Ticket-System | Forum-Support |
| ---------------------------------------------------- | :-----: | :-----------: | :-----------: |
| Auto-Schließen bei Inaktivität                       |   ✅    |      ✅       |      ✅       |
| Auto-Schließen, wenn der Nutzer den Server verlässt  |   ✅    |      ✅       |      ❌       |
| Inaktivitäts-Warnung vor dem Auto-Schließen          |   ✅    |      ✅       |      ✅       |
| Inaktivitäts-Erinnerungen an Teammitglieder          |   ✅    |      ✅       |      ✅       |
| Erinnerungen an nicht zugewiesene/unbeanspruchte     |   ✅    |      ✅       |      ✅       |
| Nur innerhalb der Öffnungszeiten erinnern            |   ✅    |      ✅       |      ✅       |
| Öffnungszeiten                                       |   ✅    |      ✅       |      ✅       |
| Hinweis außerhalb der Öffnungszeiten an das Mitglied |   ✅    |      ➖       |      ✅       |
| Team-Benachrichtigung bei neuen Vorgängen            |   ➖    |      ✅       |      ✅       |
| Eingebaute KI-Erstantwort / -Deflection              |   ❌    |      ❌       |      ✅       |
| Feiertagserkennung & eigene Feiertage                |   ✅    |      ✅       |      ✅       |

## Feedback, Statistiken & Überwachung

|                                           | Modmail | Ticket-System | Forum-Support |
| ----------------------------------------- | :-----: | :-----------: | :-----------: |
| Support-Feedback / Sternebewertungen      |   ✅    |      ✅       |      ✅       |
| Eigene Feedback-Fragen                    |   ✅    |      ✅       |      ✅       |
| Anonymes Feedback                         |   ✅    |      ✅       |      ✅       |
| Bewertungen im Dashboard sichtbar         |   ✅    |      ✅       |      ✅       |
| Statistik-Dashboard                       |   ✅    |      ✅       |      ✅       |
| Statistik-Slash-Befehl                    |   ✅    |      ✅       |      ✅       |
| Statistik-Kanäle                          |   ✅    |      ✅       |      ❌       |
| Ticket-Auslastung (Kapazitätsüberwachung) |   ✅    |      ✅       |      ✅       |
| Geschätzte Wartezeit                      |   ✅    |      ✅       |      ✅       |
| KI-Zusammenfassungen                      |   ✅    |      ✅       |      ✅       |

## Weitere Funktionen

|                                       | Modmail | Ticket-System | Forum-Support |
| ------------------------------------- | :-----: | :-----------: | :-----------: |
| Eigene Formulare / Modal-Dialoge      |   ✅    |      ✅       |      ❌       |
| Blockierungsliste (mit Dauer & Grund) |   ✅    |      ✅       |      ✅       |
| modmail.net-Transkript-Integration    |   ✅    |      ✅       |      ✅       |
| Log-Kanal pro Vorgang                 |   ➖    |      ➖       |      ✅       |
| Eigenes Bot-Branding (Footer & Bild)  |   ✅    |      ✅       |      ✅       |
| Wartungsmodus                         |   ✅    |      ✅       |      ✅       |
| Mehrere Kanäle / Oberflächen          |   ➖    |      ➖       |      ✅       |
| Support für Nicht-Server-Mitglieder   |   ✅    |      ❌       |      ❌       |
