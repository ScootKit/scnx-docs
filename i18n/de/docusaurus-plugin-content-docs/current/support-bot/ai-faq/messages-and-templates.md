---
sidebar_position: 6
title: Nachrichten & Vorlagen
description: Bearbeite Lade-Antwort, Antwortvorlage und Gatekeeper-Nachrichten von AI FAQ und sieh, welche Platzhalter du nutzen kannst.
---

# Nachrichten und Vorlagen

Die wichtigsten Nachrichten von AI FAQ kannst du in deinem Dashboard bearbeiten. Diese Seite listet sie auf, zeigt, wo sie erscheinen, und welche Platzhalter du darin verwenden kannst. Ein paar kurze Hinweise, etwa bei einer abgelehnten Frage oder aufgebrauchtem Guthaben, sind feste Texte.

## So funktionieren Standardwerte {#defaults}

- Jede Nachricht kommt mit einem freundlichen Standardtext in der Sprache deines Bots.
- Wenn du eine Nachricht im Dashboard bearbeitest, wird deine eigene Formulierung gespeichert.
- **Das Leeren einer Nachricht** (Feld leeren) lässt den Bot auf den Standard zurückfallen - so funktioniert der Bot in jeder unterstützten Sprache, auch wenn du nie etwas angefasst hast.
- Nicht-englische Übersetzungen werden über unser Übersetzungssystem verwaltet. Wenn du eine Übersetzung beisteuern oder korrigieren möchtest, melde dich bei uns - übersetzte Formulierungen in deinem eigenen Dashboard zu ändern ist in Ordnung, aber erwarte nicht, dass dieselbe Formulierung serverseitig in einer anderen Sprache erscheint.

## Verfügbare Platzhalter {#placeholders}

Du kannst jeden dieser Platzhalter in eine Nachricht einfügen, und der Bot füllt ihn vor dem Senden aus:

| Platzhalter   | Wozu er wird                                                                                       |
| ------------- | -------------------------------------------------------------------------------------------------- |
| `%aiAnswer%`  | Der von der KI generierte Antworttext. **Erforderlich** in den beiden Antwort-Wrapper-Nachrichten. |
| `%username%`  | Der Benutzername des Mitglieds.                                                                    |
| `%mention%`   | Eine anklickbare Erwähnung des Mitglieds.                                                          |
| `%tag%`       | Der vollständige Discord-Tag des Mitglieds.                                                        |
| `%userID%`    | Die Discord-ID des Mitglieds.                                                                      |
| `%guildName%` | Der Name deines Servers.                                                                           |

Alle üblichen [globalen Platzhalter](/de/docs/support-bot/general/global-placeholders) (Bot-Identität, Zeitstempel, Öffnungszeiten usw.) werden ebenfalls unterstützt.

## Nachrichten der Kanal-Auto-Antwort {#channel-templates}

Diese werden verwendet, wenn die KI auf eine Nachricht in einem deiner ausgewählten Kanäle antwortet - siehe [Kanal-Auto-Antwort](/de/docs/support-bot/ai-faq/channel-mode).

- **Antwort wird geladen** - der Platzhalter, der als Antwort auf die Nachricht des Mitglieds gesendet wird, während die KI nachdenkt. Standard: „Looking that up...". Sie wird an Ort und Stelle mit der finalen Antwort bearbeitet, sobald die KI fertig ist.
- **Vorlage für die Antwort-Nachricht** - der Wrapper um die Antwort der KI. **Muss `%aiAnswer%` enthalten** - dort wird die eigentliche Antwort der KI eingefügt. Der Standard ist ein freundliches Embed mit einem Hinweis im Footer, dass die Antwort KI-generiert ist.

### Modal-Beschriftungen (Gatekeeper) {#modal-labels}

Auch der Text im Fragen-Pop-up selbst ist bearbeitbar, getrennt von den oben genannten Vorlagen-Nachrichten. Diese befinden sich bei den übrigen Gatekeeper-Einstellungen.

- **Eigener Modal-Titel** - die Überschrift oben im Pop-up. Bis zu 45 Zeichen.
- **Eigenes Label für das Fragenfeld** - die Beschriftung über dem Textfeld, in das das Mitglied tippt. Bis zu 45 Zeichen.
- **Eigener Modal-Platzhalter** - der graue Hinweistext im Textfeld. Bis zu 100 Zeichen.

Alle drei fallen auf einen lokalisierten Standard zurück, wenn sie leer bleiben.

## Nachrichten des Pre-Ticket-Gatekeepers {#gate-templates}

Diese werden verwendet, wenn der [Pre-Ticket-Gatekeeper](/de/docs/support-bot/ai-faq/pre-ticket-gatekeeper) aktiv ist.

- **Pre-Modal-Willkommensnachricht** - wird direkt vor dem Erscheinen des Fragen-Pop-ups gesendet. Standardmäßig leer. Nutze sie, um Mitgliedern mitzuteilen „Wir versuchen zuerst, mit KI zu antworten", damit das Pop-up nicht überrascht.
- **Vorlage für Gatekeeper-Antwort** - der Wrapper um die Gatekeeper-Antwort der KI. **Muss `%aiAnswer%` enthalten.** Die Knöpfe „Das hat geholfen" und „Ich brauche weiterhin Hilfe" werden automatisch unter deinem Wrapper hinzugefügt.
- **„Das hat geholfen"-Antwort** - wird gesendet, wenn das Mitglied auf **Das hat geholfen** klickt. Der Standard ist ein freundliches Dankeschön. Es wird kein Ticket geöffnet.

Die Hinweise bei einer abgelehnten Frage und bei aufgebrauchtem Guthaben kannst du nicht bearbeiten. Was bei leerem Guthaben passiert, legst du unter [Wenn das KI-Guthaben aufgebraucht ist](/de/docs/support-bot/ai-faq/credits-and-pricing#out-of-credits-behavior) fest.

## Beispiel-Anpassungen {#examples}

Eine häufige Anpassung, direkt im Nachrichten-Editor des genannten Felds.

### Willkommensnachricht vor dem Modal im eigenen Stil

Erscheint zusammen mit dem KI-Pop-up. Sie setzt Erwartungen und macht den Ablauf angenehmer.

> Hey %mention%! Ich bin der Helfer von **%guildName%**. Bevor ich dich mit unserem Team verbinde, schaue ich kurz in unsere FAQ - vielleicht kann ich deine Frage sofort beantworten. (Du erreichst jederzeit einen Menschen, falls ich daneben liege.)

## Die Nachrichten bearbeiten {#editing}

- Öffne die Seite [**KI-FAQ → KI-Einstellungen**](https://scnx.app/glink?page=support-system/ai-faq/settings) in deinem Dashboard.
- Jede Nachricht befindet sich in dem Abschnitt, zu dem sie gehört (Kanal-Auto-Antwort oder Pre-Ticket-Gatekeeper).
- Jede Nachricht nutzt denselben Rich-Editor wie der Rest des Support-Bots - Embed-Farbe, Titel, Beschreibung, Footer, Bild.
- Die verfügbaren Platzhalter sind im Platzhalter-Helfer jedes Editors aufgelistet.

:::tip KI-Hinweis beibehalten
Die Standard-Antwort-Wrapper enthalten einen kleinen Hinweis „KI-generierte Antwort. Kann falsch sein." Wir empfehlen, in deiner eigenen Formulierung eine gleichwertige Zeile beizubehalten, damit Mitglieder die Antwort der KI nicht für die eines Menschen halten.
:::
