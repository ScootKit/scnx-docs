---
sidebar_position: 5.5
title: "Support-Feedback: alle Bewertungen im Blick"
sidebar_label: "Feedback"
description: Sieh dir die Bewertungen aus Modmail, Ticket-System, Voice-Support und Forum-Support an einem Ort an und finde heraus, was du verbessern kannst.
---

# Feedback

Die Seite [Feedback](https://scnx.app/glink?page=support-system/feedback) in deinem Dashboard zeigt die Bewertungen aus allen deinen Support-Systemen. Du siehst, wie sich deine Bewertungen entwickeln, kannst Themen und Teammitglieder vergleichen und lesen, was Mitglieder geschrieben haben.

![Feedback-Seite mit durchschnittlicher Bewertung, Zeitverlauf und den Bewertungen der Teammitglieder](@site/docs/assets/support-bot/feedback-overview-de.png)

## Einrichtung {#setup}

Mitglieder können deinen Support nur bewerten, wenn Feedback aktiviert ist. Das kannst du für [Modmail](/de/docs/support-bot/modmail/support-feedback), das [Ticket-System](/de/docs/support-bot/ticket-system/support-feedback), [Voice-Support](/de/docs/support-bot/voice-support/configuration#user-feedback) und [Forum-Support](/de/docs/support-bot/forum-support/support-feedback) einzeln einrichten.

Es kann etwa eine Minute dauern, bis neue Bewertungen auf der Seite erscheinen.

## Was die Seite zeigt {#overview}

Der Tab **Übersicht** fasst alle Support-Systeme zusammen. Die anderen Tabs zeigen jeweils ein System.

| Bereich                    | Was du siehst                                                                                                                                                                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zahlen                     | Die durchschnittliche Bewertung, die Anzahl der Bewertungen und die Anzahl der schlechten Bewertungen im Vergleich zum vorherigen, gleich langen Zeitraum.                                          |
| Bewertungen im Zeitverlauf | Die durchschnittliche Bewertung und die Anzahl der Bewertungen im ausgewählten Zeitraum.                                                                                                            |
| Verteilung                 | Wie viele Mitglieder einen, zwei, drei, vier oder fünf Sterne vergeben haben.                                                                                                                       |
| Team                       | Die durchschnittliche Bewertung jedes Teammitglieds. Klicke auf einen Namen, um nur seine Bewertungen anzuzeigen.                                                                                   |
| Nach Thema                 | Die durchschnittliche Bewertung jedes Themas. Klicke auf ein Thema, um danach zu filtern. Diesen Bereich findest du auf den Tabs aller Systeme außer Voice-Support, denn dort gibt es keine Themen. |
| Einträge                   | Die einzelnen Bewertungen mit den Antworten auf deine Feedback-Fragen.                                                                                                                              |

## Schlechten Bewertungen nachgehen {#low-ratings}

Bewertungen mit einem oder zwei Sternen gelten als schlechte Bewertungen. Klicke auf **Schlechte Bewertungen**, um nur diese Einträge anzuzeigen. Du kannst auch selbst nach Bewertung filtern und die Einträge mit **Schlechteste zuerst** sortieren.

Jeder Eintrag zeigt das Support-System, das Thema, das Ticket, das Mitglied und das zuständige Teammitglied. Gibt es ein Transkript, kannst du es direkt von dort öffnen. Für Voice-Support gibt es keine Transkripte.

![Schlechte Bewertungen mit den Antworten des Mitglieds und einem Button zum Öffnen des Transkripts](@site/docs/assets/support-bot/feedback-low-de.png)

## Anonymes Feedback {#anonymous}

Wenn anonymes Feedback aktiviert ist, schützt die Seite deine Mitglieder:

- Einträge zeigen weder das Mitglied noch das Ticket und nur den Tag der Bewertung.
- Neue Bewertungen erscheinen erst in Gruppen von mindestens zehn.
- Ein Thema wird erst angezeigt, wenn es dafür mindestens fünf anonyme Bewertungen gibt. Vorher zählen sie als Bewertungen "ohne Thema".

:::note
Wenn du Feedback in einen Kanal sendest und es diesen Kanal nicht mehr gibt, werden neue anonyme Bewertungen nicht angezeigt. Wähle einen neuen Feedback-Kanal, um sie zu sehen.
:::

## Berechtigungen {#permissions}

[Trusted Admins](/de/docs/scnx/guilds/trusted-admins) brauchen die Berechtigung **Support-Bewertungen anzeigen**, um die Seite zu öffnen.
