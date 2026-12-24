---
title: "Produktsupport: Tickets, KI-Antworten, Zeiten"
sidebar_label: "Produktsupport"
description: "Produkt- oder Shop-Support auf Discord einrichten: Ticket-Themen, Bestellformular, Öffnungszeiten, erste KI-Antwort, Eskalation und Testlauf."
---

# Produktsupport auf Discord

Für Server, auf denen du Kundinnen und Kunden zu einem Produkt, Shop oder einer App hilfst. Am Ende öffnen sie ein privates Ticket zum passenden Thema, bekommen auf häufige Fragen zuerst eine KI-Antwort, sehen deine Öffnungszeiten, und dein Team reicht schwierige Fälle an eine zweite Stufe weiter.

## Das brauchst du {#requirements}

- Den [Support-Bot](/de/docs/support-bot). Er ist eine zweite Discord-Anwendung neben deinem Custom-Bot und setzt mindestens unseren Unlimited-Plan voraus.
- Wenn du SCNX kommerziell nutzt, etwa für den Support eines bezahlten Produkts, brauchst du unseren Professional-Plan. Siehe [Was als kommerzielle Nutzung zählt](/de/docs/scnx/guilds/faq#commercial-usage).
- [KI-Credits](/de/docs/support-bot/ai-faq/credits-and-pricing), wenn du KI-Antworten nutzt. AI FAQ ist in der Beta.
- Eine Kategorie für Tickets, einen privaten Log-Kanal und eine Teamrolle.

## So richtest du es ein {#setup}

### 1. Support-Bot und Ticket-Button anlegen {#bot}

Folge [Support-Bot einrichten](/de/docs/support-bot) und wähle das **Ticket-System**. Lege Teamrolle, Ticket-Kategorie, Log-Kanal und den Kanal für die Eröffnungsnachricht fest, zum Beispiel `#support`.

Das Ticket-System öffnet pro Anliegen einen privaten Kanal. Sollen Kunden dem Bot lieber per Direktnachricht schreiben, nimm [Modmail](/de/docs/support-bot/modmail/intro). Die Unterschiede stehen im [Funktionsvergleich](/de/docs/support-bot/feature-comparison).

### 2. Ticket-Themen anlegen {#topics}

Öffne [Ticket-Themen](https://scnx.app/de/glink?page=support-system/ticket-system/ticket-topics), aktiviere **Ticket-Themen aktivieren** und starte deinen Support-Bot neu. Ein Beispiel für einen Shop:

| Thema                 | Von Mitgliedern wählbar | Formular          | Wofür                            |
| --------------------- | ----------------------- | ----------------- | -------------------------------- |
| Frage zur Bestellung  | Ja                      | Bestellnummer     | Versand, Rechnung, Rückgabe      |
| Technisches Problem   | Ja                      | Version, Schritte | Das Produkt funktioniert nicht   |
| Vor dem Kauf          | Ja                      | keins             | Fragen von Neukunden             |
| Zweite Stufe          | Nein                    | keins             | Ziel für eskalierte Tickets      |

Bei **Zweite Stufe** schaltest du die Option aus, mit der Mitglieder ein Ticket zu diesem Thema eröffnen können. Bearbeiten andere Personen diese Fälle, gib dem Thema mit **Teammitglieder-Rollen überschreiben** eigene Rollen.

### 3. Bestellnummer direkt abfragen {#forms}

Erstelle auf der [Formular-Seite](https://scnx.app/de/glink?page=support-system/forms) ein [Formular](/de/docs/support-bot/general/forms), etwa mit "Bestellnummer" als kurzem Pflichtfeld. Aktiviere im Thema **Absendung eines Formulars vor Öffnen verlangen** und wähle das Formular aus. Frage keine Passwörter oder Zahlungsdaten ab.

![Der Formular-Editor mit den Einstellungen der Fragen links und einer Vorschau des Fehlerbericht-Formulars rechts](@site/docs/assets/support-bot/form-editor-de.png)

### 4. Öffnungszeiten festlegen {#hours}

Aktiviere auf der Seite [Öffnungszeiten](https://scnx.app/de/glink?page=support-system/opening-hours) **Öffnungszeiten aktivieren?**, fülle den Wochenplan aus und schreibe die **Nachricht außerhalb Öffnungszeiten**. Sag darin, wann du wieder antwortest, zum Beispiel "Wir antworten werktags von 09:00 bis 17:00 Uhr." Feiertage planst du im [Kalender](/de/docs/support-bot/general/calendar).

### 5. Häufige Fragen von der KI beantworten lassen {#ai}

1. Aktiviere in den [AI-FAQ-Einstellungen](https://scnx.app/de/glink?page=support-system/ai-faq/settings) **AI FAQ auf diesem Server aktivieren**.
2. Schreibe 5 bis 10 [FAQ-Einträge](/de/docs/support-bot/ai-faq/faq-entries) zu deinen täglichen Fragen, etwa Lieferzeit und Rückgabe.
3. Aktiviere **KI vor dem Öffnen eines Ticket-System-Tickets ausprobieren**. Mehr dazu unter [Pre-Ticket-Gatekeeper](/de/docs/support-bot/ai-faq/pre-ticket-gatekeeper).
4. Prüfe die Antworten im **Test-Chat**.

Die KI springt nur bei Tickets mit Thema an. Mit **Ich brauche weiterhin Hilfe** kommt jede Person trotzdem zum Ticket.

![Die Seite FAQ-Einträge mit vier bereiten Einträgen und den Buttons Mehrere importieren und Eintrag hinzufügen](@site/docs/assets/support-bot/ai-faq-entries-de.png)

### 6. Eskalation einrichten {#escalation}

Aktiviere in der [Konfiguration des Ticket-Systems](https://scnx.app/de/glink?page=support-system/ticket-system/configuration) **/escalate Befehl aktivieren?** und wähle als **Standard-Eskalationsziel** das Thema **Zweite Stufe**. Lade danach deinen Bot neu. Dein Team nutzt `/ticket escalate reason:Erstattung braucht Freigabe`, und das Ticket wandert in dieses Thema. `/ticket assistance` pingt nur eine Rolle und lässt das Ticket, wo es ist. Details: [Eskalation](/de/docs/support-bot/general/escalation).

## Mit einem zweiten Account testen {#test}

Nimm einen Account ohne Teamrolle.

1. Klick den Button in `#support`. Du siehst deine Themen, aber nicht **Zweite Stufe**.
2. Wähle **Frage zur Bestellung**, stelle eine Frage, die ein FAQ-Eintrag beantwortet, und prüfe die KI-Antwort.
3. Klick **Ich brauche weiterhin Hilfe**. Erst erscheint das Formular, dann öffnet sich der Ticket-Kanal.
4. Antworte mit deinem Team-Account und nutze `/ticket escalate`.
5. Schließe mit `/ticket close` und sieh in den Log-Kanal.
6. Öffne außerhalb deiner Öffnungszeiten ein Ticket und prüfe die Nachricht.

## Was oft schiefgeht {#problems}

**Die Themen erscheinen nicht.** Starte den Support-Bot neu, nachdem du Themen aktiviert hast. Jedes Thema braucht Name und Beschreibung und muss für Mitglieder wählbar sein.

**Keine KI-Antwort, das Ticket öffnet direkt.** Das Ticket hat kein Thema, es gibt noch keinen fertigen FAQ-Eintrag, oder deine KI-Credits sind aufgebraucht.

**`/ticket escalate` fehlt.** Themen müssen aktiv sein, der Befehl muss eingeschaltet und ein Ziel gesetzt sein. Speichern und Bot neu laden.

**Ein zweites Ticket wird abgelehnt.** In der [Hauptkonfiguration](/de/docs/support-bot/ticket-system/configuration#main-configuration) ist nur ein Ticket pro Nutzer erlaubt, oder das Thema hat ein eigenes [Limit](/de/docs/support-bot/ticket-system/ticket-topics).

Mehr Lösungen: [Fehlerbehebung beim Support-Bot](/de/docs/support-bot/troubleshooting).

## Was du als Nächstes ergänzen kannst {#next}

- Antworten mehrere Leute? Ergänze [Ticket-Zuweisung und Warteschlange](/de/docs/use-cases/support-team-workflow).
- Soll dein Bot Bestellungen im Shopsystem nachschlagen, baust du dafür einen Ablauf mit Custom Commands, etwa mit den [Shopify-Aktionen](/de/docs/custom-commands/shopify).

## Weiterführende Seiten {#related}

- [Konfiguration des Ticket-Systems](/de/docs/support-bot/ticket-system/configuration)
- [Einstieg für dein Team](/de/docs/support-bot/ticket-system/basics)
- [Statistiken](/de/docs/support-bot/general/analytics)
