---
title: "Support-Team: Zuweisung, Warteschlange, Feedback"
sidebar_label: "Arbeitsablauf im Support-Team"
description: "Für Teams mit vielen Tickets: Zuweisung, Warteschlange, geschätzte Wartezeit, Erinnerungen, automatisches Schließen und Bewertungen einrichten."
---

# Arbeitsablauf im Support-Team

Für Server, auf denen mehrere Leute Tickets beantworten und manche Anliegen doppelt oder gar nicht bearbeitet werden. Am Ende hat jedes Ticket eine zuständige Person, Mitglieder sehen ihren Platz in der Reihe, vergessene Tickets kommen zurück auf den Tisch und du bekommst Bewertungen.

## Das brauchst du {#requirements}

- Einen laufenden [Support-Bot](/de/docs/support-bot) mit [Ticket-System](/de/docs/support-bot/ticket-system/intro) oder [Modmail](/de/docs/support-bot/modmail/intro). Der Support-Bot setzt mindestens unseren Unlimited-Plan voraus.
- Einen privaten Textkanal für dein Team, zum Beispiel `#warteschlange`.

Die Anleitung nutzt das Ticket-System. Modmail hat dieselben Einstellungen auf eigenen Seiten, die Befehle beginnen dort mit `/modmail`.

## So richtest du es ein {#setup}

### 1. Zuweisung und Warteschlange aktivieren {#claiming}

Öffne [Ticket-Zuweisung](https://scnx.app/de/glink?page=support-system/ticket-system/claiming):

1. Aktiviere **Ticket-Claiming aktivieren?**.
2. Aktiviere **Ticket-Warteschlange aktivieren?** und wähle `#warteschlange` als **Panel-Kanal der Warteschlange**.
3. Speichern und Bot neu laden.

Ein Beispiel für ein Team mit fünf Personen:

| Einstellung                                         | Wert        | Wirkung                                             |
| --------------------------------------------------- | ----------- | --------------------------------------------------- |
| Maximal beanspruchte Tickets pro Teammitglied       | 3           | Niemand sammelt mehr, als machbar ist               |
| Mitgliedern ihre Position in der Warteschlange zeigen | An        | Mitglieder sehen ihren Platz                        |
| Neue Tickets ankündigen                             | An          | Teamrollen des Themas werden im Kanal gepingt       |
| Rollen, die die Warteschlange überspringen          | Teamleitung | Darf gezielt ein Ticket übernehmen                  |

Antworten kann dein Team erst nach dem Übernehmen. Lies vor dem Umstellen die Seite [Ticket-Warteschlange](/de/docs/support-bot/general/ticket-queue), damit niemand überrascht wird.

Soll sich weiter jede Person selbst Tickets aussuchen, lass die Warteschlange aus und setze einen **Kanal für Ticket-Zuweisungsbenachrichtigungen**. Siehe [Ticket-Zuweisung](/de/docs/support-bot/ticket-system/claiming).

### 2. Wartezeit anzeigen {#wait-time}

Aktiviere auf der Seite [Geschätzte Wartezeit](https://scnx.app/de/glink?page=support-system/estimated-wait-time) **Geschätzte Wartezeit aktivieren?**. Die Schätzung beruht auf deinen geschlossenen Tickets, ein neuer Server zeigt also erst nach einiger Zeit etwas an. Nutzt du [Öffnungszeiten](/de/docs/support-bot/general/opening-hours), wird die Zeit bis zur nächsten Öffnung dazugerechnet.

### 3. Vergessene Tickets auffangen {#reminders}

Richte in der [Konfiguration des Ticket-Systems](https://scnx.app/de/glink?page=support-system/ticket-system/configuration) [Ticket-Erinnerungen](/de/docs/support-bot/ticket-system/configuration#ticket-reminders) und das [automatische Schließen](/de/docs/support-bot/ticket-system/configuration#auto-close-tickets) ein. Beispielwerte:

| Feld                                                              | Wert       |
| -------------------------------------------------- | ---------- |
| Letztes Teammitglied Erinnerungszeitraum                          | 12 Stunden |
| Zeitraum vor Erinnerung aufgrund eines nicht zugewiesenen Tickets | 4 Stunden  |
| Benachrichtigungs-Zeitraum                                        | 48 Stunden |
| Zeitfenster für das automatische Schließen von Tickets            | 72 Stunden |

Wähle einen **Erinnerungskanal** und aktiviere **Letztes (oder zugewiesenes) Teammitglied erinnern?**, **Erneut erwähnen, wenn ein Ticket noch keine Antwort von einem Teammitglied erhalten hat**, **Inaktivitätsbenachrichtigung schicken?** und **Inaktive Tickets automatisch schließen**. Nutzt du Öffnungszeiten, aktiviere **Erinnerungen nur während Öffnungszeiten verschicken?**, dann warten Erinnerungen bis zur Öffnung. Bei langen Fällen nutzt dein Team `/ticket hold`, das pausiert das automatische Schließen.

### 4. Um eine Bewertung bitten {#feedback}

Aktiviere unter [Support-Bewertungen](https://scnx.app/de/glink?page=support-system/ticket-system/support-feedback) **Aktiviere Support-Bewertungen**. Mitglieder bekommen nach dem Schließen eine Direktnachricht mit 1 bis 5 Sternen. Stelle höchstens zwei Fragen, etwa "Was können wir besser machen?". Mit der Anonymisierung landen die Antworten nur in Zehnerpaketen in deinem Kanal.

### 5. Team einweisen {#brief}

Schick deinem Team den [Einstieg](/de/docs/support-bot/ticket-system/basics) und vereinbart diese Regeln:

- Neue Fälle holt ihr mit **Nächstes beanspruchen** oder `/ticket queue next`.
- Fall an ein anderes Team geben: `/ticket transfer`. Zweite Meinung holen: `/ticket assistance`.
- Fall wartet auf jemand Dritten: `/ticket hold`.
- Mit Grund schließen, falls du das beim Schließen erlaubt hast.

## Häufige Fragen {#questions}

**Kann ich die Warteschlange später wieder ausschalten?** Ja, über denselben Schalter auf der Seite Ticket-Zuweisung. Die Befehle `/ticket queue` gibt es nur, solange die Warteschlange aktiv ist.

**Wer darf ein bestimmtes Ticket vorziehen?** Rollen, die die Warteschlange überspringen dürfen, und Mitglieder mit **Administrator**.

## Mit einem zweiten Account testen {#test}

1. Öffne zwei Tickets mit Accounts, die nicht zum Team gehören. Beide sehen eine Position.
2. Klick mit einem Team-Account ohne Überspring-Rolle **Nächstes beanspruchen**. Du bekommst zuerst das ältere Ticket.
3. Übernimm, bis dein Limit erreicht ist. Die nächste Übernahme wird abgelehnt.
4. Schließe ein Ticket und prüfe, ob die andere Person aufrückt.
5. Prüfe, ob die Bewertungsanfrage per Direktnachricht ankommt.

## Was oft schiefgeht {#problems}

**Das Team kann in ein neues Ticket nicht schreiben.** Mit Warteschlange muss das Ticket erst übernommen werden. Rollen, die überspringen dürfen, können es direkt übernehmen.

**Im Warteschlangen-Kanal erscheint nichts.** Dem Bot fehlt der Zugriff auf den Kanal. Prüfe die Auswahl, speichere und lade neu.

**Keine Wartezeit sichtbar.** Im Auswertungszeitraum gibt es zu wenige geschlossene Tickets, oder das Thema hat die Schätzung ausgeschaltet.

**Keine Bewertungsanfrage.** Direktnachrichten von Servermitgliedern sind deaktiviert, oder das Ticket wurde still geschlossen.

## Was du als Nächstes ergänzen kannst {#next}

- Eine zweite Stufe für schwierige Fälle: [Eskalation](/de/docs/use-cases/product-support#escalation).
- Antwortzeiten auf der Seite [Statistiken](/de/docs/support-bot/general/analytics) beobachten.
- Lieber sprechen als tippen? Ergänze [Voice Support](/de/docs/support-bot/voice-support/intro) im selben Support-Bot.

## Weiterführende Seiten {#related}

- [Ticket-Themen](/de/docs/support-bot/ticket-system/ticket-topics)
- [Bewertungen im Dashboard](/de/docs/support-bot/general/feedback)
- [Funktionsvergleich](/de/docs/support-bot/feature-comparison)
