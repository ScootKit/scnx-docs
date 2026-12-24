---
sidebar_position: 7
title: Credits & Preise
description: So funktionieren AI-FAQ-Credits - monatliches Kontingent, Kosten pro Antwort, Indexierungskosten, Aufladungen und Verhalten bei aufgebrauchten Credits.
---

# Credits und Preise

AI FAQ verbraucht die **KI-Guthaben** deines Servers, sobald der Bot eine Antwort generiert oder du einen neuen FAQ-Eintrag speicherst. Diese Seite erklärt, was was kostet, wie dein monatliches Kontingent funktioniert und was du tun kannst, wenn die Credits aufgebraucht sind.

## Monatliches kostenloses Kontingent {#monthly-grant}

Jeder Plan enthält ein monatliches Kontingent an KI-Guthaben, auch der kostenlose Starter-Plan. Am **25. jedes Monats** wird dein Guthaben auf den Betrag deines Plans aufgefüllt. Hast du schon so viel oder mehr, kommt nichts dazu, die Kontingente sammeln sich also nicht an. Vorhandenes Guthaben wird beim Auffüllen nie gekürzt.

| Plan                    | Guthaben nach dem Auffüllen |
| ----------------------- | --------------------------- |
| Unser Starter-Plan      | 25                          |
| Unser Pro-Plan          | 250                         |
| Unser Unlimited-Plan    | 300                         |
| Unser Professional-Plan | 600                         |

Geht dir das Guthaben regelmäßig vor dem nächsten Auffüllen aus, kannst du auf der Seite [**Preise**](https://scnx.app/glink?page=pricing) in deinem Dashboard nachkaufen.

## Was eine Antwort kostet {#per-answer}

Jede KI-Antwort kostet eine kleine Menge Credits. Die genauen Kosten hängen davon ab, was die KI tatsächlich tun musste:

- **Abgewiesene Nachricht** kostet **1 Credit**. Das passiert, wenn die KI die Antwort verweigert hat (z. B. bei beleidigenden Inhalten) oder die Nachricht zu kurz für eine Frage war.
- **Smalltalk oder Off-Topic-Geplauder** kostet **3 Credits**. Das passiert, wenn die KI ein kurzes „Danke" oder „Hi" beantwortet hat, ohne deine FAQ zu durchsuchen.
- **Echte FAQ-Antwort** kostet **15 Credits**. Das ist der häufigste Fall: Die KI hat deine FAQ-Einträge durchsucht, den passenden Eintrag (oder mehrere) gefunden und darauf basierend eine Antwort geschrieben.

### KI-Anbieter {#provider}

Die Wahl eines anderen KI-Anbieters ist derzeit pausiert. Jeder Server nutzt den Standard-Anbieter und zahlt die Preise oben. Im Panel **KI-Einstellungen → Status** auf der AI-FAQ-Seite siehst du, wie viele Antworten dein aktuelles Guthaben abdeckt.

## Was das Speichern von FAQ-Einträgen kostet {#indexing}

Wenn du einen neuen oder bearbeiteten FAQ-Eintrag speicherst, teilt der Bot ihn in durchsuchbare Abschnitte auf, damit die KI später den richtigen findet. Jeder Abschnitt kostet **1 Credit** für die Indexierung.

- Bei typischem englischem Fließtext entspricht ein Abschnitt etwa 2.000 Zeichen - ein Eintrag mit 4.000 Zeichen kostet also etwa 2 Credits, einer mit 20.000 Zeichen etwa 10 Credits. Code-lastige Inhalte werden tendenziell in kleinere Abschnitte geteilt, daher können die Kosten pro Zeichen etwas höher liegen.
- Der Eintrags-Editor zeigt dir die genaue Anzahl der Abschnitte und die Credit-Kosten live beim Tippen an, sodass du vor dem Speichern siehst, was es kosten wird.
- **Das Bearbeiten nur des Titels sowie das Archivieren/Wiederherstellen eines Eintrags ist kostenlos.** Nur Änderungen am Antworttext lösen die erneute Berechnung aus.
- Erneutes Speichern ohne Änderung der Antwort ist ebenfalls kostenlos.
- Archivierte Einträge kosten nichts, solange du sie behältst.

Dasselbe im Kontext des Editors findest du unter [FAQ-Einträge schreiben](/de/docs/support-bot/ai-faq/faq-entries#indexing-cost).

## Realistische monatliche Ausgaben {#scenarios}

Drei grobe Beispiele, wie ein Monat bei unterschiedlichem Aufkommen aussieht. Die tatsächlichen Zahlen hängen von der Mischung der Fragetypen ab (abgelehnt vs. Smalltalk vs. echte Suche).

### Ruhiger Hilfe-Kanal, hauptsächlich Smalltalk

Eine kleine Community, in der die KI etwa 30 Fragen pro Monat sieht, von denen die meisten kurzes Geplauder oder „Danke" sind statt echter FAQ-Abfragen.

- ~20 Smalltalk-Interaktionen × 3 Credits = 60 Credits
- ~10 echte FAQ-Antworten × 15 Credits = 150 Credits
- **Gesamt: etwa 200 Credits / Monat**

Das deckt das monatliche Kontingent unseres Pro- oder Unlimited-Plans ab.

### Aktiver Support-Server

Ein ausgelasteter Support-Server, auf dem die KI ~150 Fragen pro Monat bearbeitet, hauptsächlich echte FAQ-Abfragen über die Kanal-Auto-Antwort.

- ~30 Smalltalk × 3 Credits = 90 Credits
- ~120 echte FAQ-Antworten × 15 Credits = 1.800 Credits
- **Gesamt: etwa 1.900 Credits / Monat**

Deutlich über dem monatlichen Kontingent jedes Plans - du wirst regelmäßig aufladen. Wenn du dauerhaft in diesem Bereich liegst, kannst du uns nach einem [individuellen Enterprise-Plan](/de/docs/support-bot/ai-faq/enterprise-and-docs-sync#when) fragen.

### Server mit hohem Aufkommen

Ein größerer Server mit ~500 Fragen pro Monat, hauptsächlich echte FAQ-Abfragen.

- ~100 Smalltalk × 3 Credits = 300 Credits
- ~400 echte FAQ-Antworten × 15 Credits = 6.000 Credits
- **Gesamt: etwa 6.300 Credits / Monat**

Weit jenseits der Plan-Kontingente. Lade regelmäßig auf oder frag uns nach einem [individuellen Enterprise-Plan](/de/docs/support-bot/ai-faq/enterprise-and-docs-sync#when).

## Credits aufladen {#top-ups}

Credit-Aufladungen sind auf der Seite **Preise** in deinem SCNX-Dashboard verfügbar. Gekauftes Guthaben wird deinem Stand gutgeschrieben und bleibt, bis du es verbrauchst. Solange dein Guthaben mindestens so hoch ist wie der Betrag deines Plans, kommt beim monatlichen Auffüllen nichts dazu.

## Wenn die Credits aufgebraucht sind {#out-of-credits-behavior}

Ist das Guthaben deines Servers bei null, kann die KI nichts beantworten, bis wieder Guthaben da ist. Was Mitglieder in dieser Zeit in Kanälen sehen, legst du unter **KI-Einstellungen → Fallback-Verhalten → Wenn das KI-Guthaben aufgebraucht ist** fest:

- **Mitgliedern sagen, dass der Server kein KI-Guthaben mehr hat** (empfohlen, Standard) - der Bot schreibt kurz, dass dem Server das KI-Guthaben ausgegangen ist, und bittet das Team, es aufzuladen.
- **Stattdessen anbieten, ein Ticket zu öffnen** - der Bot schreibt, dass das KI-Guthaben ausgegangen ist, und schlägt vor, ein Ticket zu öffnen. Die Nachricht hat keinen Button, sorge also dafür, dass Mitglieder dein Ticket-Panel finden.
- **Stillschweigen (nichts tun)** - der Bot sagt gar nichts. Mitglieder könnten denken, der Bot sei defekt. Nutze das nur, wenn du dein Guthaben aktiv überwachst.

Auf den [Pre-Ticket-Gatekeeper](/de/docs/support-bot/ai-faq/pre-ticket-gatekeeper) wirkt diese Einstellung nicht: Ohne Guthaben wird das Ticket einfach geöffnet.

## Credit-Verbrauch senken {#reducing-spend}

Wenn du schneller Credits verbrauchst, als dir lieb ist, liegen die wichtigsten Stellschrauben bei der Kanal-Auto-Antwort - dort läuft die KI deutlich häufiger als beim Gatekeeper:

- **Erhöhe die Abklingzeit**, damit ein Mitglied nicht in kurzer Folge Antwort um Antwort auslösen kann. Siehe [Filter der Kanal-Auto-Antwort](/de/docs/support-bot/ai-faq/channel-mode#filters).
- **Erhöhe die Mindestlänge der Frage**, damit kurzes Geplauder übersprungen wird.
- **Füge weitere zu ignorierende Präfixe hinzu**, um befehlsartige Nachrichten anderer Bots zu überspringen.
- **Deaktiviere die Kanal-Auto-Antwort in lauten Kanälen** - den Pre-Ticket-Gatekeeper allein laufen zu lassen ist meist deutlich günstiger, da er nur dann ausgelöst wird, wenn jemand wirklich ein Ticket öffnet.
- **Archiviere veraltete FAQ-Einträge**, damit sie nicht die Suche der KI belasten.

:::info Wo du deine Nutzung prüfst
Das Panel **KI-Einstellungen → Status** auf der AI-FAQ-Seite zeigt dein aktuelles Guthaben und wie viele Antworten es ungefähr abdeckt. Die Seite [Insights](/de/docs/support-bot/ai-faq/insights) zeigt, wie viele Antworten tatsächlich generiert wurden und wohin sie gingen.
:::
