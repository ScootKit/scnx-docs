---
slug: support-bot-calendar-queue-feedback
title: "Support-Bot: ein Kalender, eine Ticket-Warteschlange und dein ganzes Feedback auf einer Seite"
description:
  "Der Support-Bot bekommt einen Kalender für Schließungen und Feiertage, eine Ticket-Warteschlange, eine Seite für alle
  Bewertungen, temporäre Räume im Voice-Support und die Möglichkeit, Tickets selbst oder automatisch zu löschen."
date: 2026-12-23T10:00
authors:
  - scderox
tags:
  - Support Bot
  - Release
  - Modmail
  - Voice Support
image: ../../../blog/assets/23-12-2026-support-bot-december/hero-de.png
---

Pünktlich zu den Feiertagen bekommt der **Support-Bot** ein großes Update. Das meiste davon geht auf eure Vorschläge auf
Featureboard zurück. Hier die Kurzfassung:

- 📅 **[Kalender](/docs/support-bot/general/calendar):** Plane Schließungen, Feiertage und Zeiten, in denen Antworten länger
  dauern. Dein Bot informiert deine Mitglieder automatisch.
- 🔢 **[Ticket-Warteschlange](/docs/support-bot/general/ticket-queue):** Dein Team beansprucht das nächste Ticket mit einem
  Klick, und Mitglieder sehen ihre Position.
- ⭐ **[Feedback-Seite](/docs/support-bot/general/feedback):** Alle Bewertungen aus allen Support-Systemen an einem Ort.
- 🎙️ **[Temporäre Räume](/docs/support-bot/voice-support/configuration#temp-rooms):** Der Voice-Support kann für jeden
  Anruf einen eigenen Sprachkanal erstellen.
- 🗑️ **[Tickets löschen](/docs/support-bot/general/ticket-deletion):** Lösche geschlossene Tickets selbst oder lass alte
  Tickets automatisch löschen.

![Support-Kalender mit einem Teamtreffen, einer Weihnachtspause und langsameren Antworten im Januar](@site/blog/assets/23-12-2026-support-bot-december/hero-de.png)

<!-- truncate -->

## Plane deine Schließungen im Kalender

Bisher konntest du nur Feiertage hinzufügen. Der neue
[Kalender](/docs/support-bot/general/calendar) kann deutlich mehr. Du kannst deinen Support für einen Urlaub schließen,
ankündigen, dass Antworten länger dauern, für ein paar Tage andere Öffnungszeiten festlegen oder einfach einen Hinweis
anzeigen.

Ein Eintrag kann für alle deine Support-Systeme oder nur für bestimmte Themen gelten. Ist dein Abrechnungs-Team im Urlaub,
kannst du das Thema "Abrechnung" schließen und alles andere geöffnet lassen. Mitglieder, die es auswählen, erfahren, wann
es wieder öffnet.

Einträge kannst du jedes Jahr oder jede Woche wiederholen und in einem Kanal oder in offenen Tickets ankündigen. Feiertage
für dein Land oder deine Region lassen sich automatisch hinzufügen. Tage, an denen dein Support geöffnet ist, schaltest du
einfach aus.

![Feiertage mit einem Schalter und einem eigenen Namen für jeden Tag](@site/docs/assets/support-bot/calendar-holidays-de.png)

Wenn du bereits eigene Feiertage hinzugefügt hast, funktionieren sie weiter. Beim ersten Speichern des Kalenders kannst du
sie in Kalendereinträge umwandeln.

## Bearbeite Tickets der Reihe nach

Wenn sich Teammitglieder ihre Tickets selbst aussuchen, bleiben die schwierigen oft am längsten liegen. Mit der
[Ticket-Warteschlange](/docs/support-bot/general/ticket-queue) klickt dein Team auf **Nächstes beanspruchen** und erhält
das vorderste Ticket. Dabei bekommt jedes Teammitglied nur Tickets aus Themen, auf die es Zugriff hat.

Mitglieder sehen ihre Position und die geschätzte Wartezeit in einer Nachricht, die der Bot aktuell hält. Du kannst
bestimmte Rollen oder Themen bevorzugen, die Anzahl der gleichzeitig beanspruchten Tickets begrenzen und Rollen festlegen,
die die Warteschlange überspringen dürfen.

![Einstellungen der Ticket-Warteschlange](@site/docs/assets/support-bot/queue-settings-de.png)

Die Warteschlange gibt es für Modmail und das Ticket-System. Standardmäßig ist sie ausgeschaltet.

## Dein ganzes Feedback auf einer Seite

Bisher musstest du für jedes Support-System eine eigene Seite öffnen, und die zeigte nur die letzten 30 Tage. Die neue
[Feedback-Seite](/docs/support-bot/general/feedback) fasst alles zusammen und zeigt jeden Zeitraum, den du möchtest. Du
siehst, wie sich deine Bewertungen entwickeln, kannst Themen und Teammitglieder vergleichen und bei einer schlechten
Bewertung direkt das Transkript des Tickets öffnen.

![Feedback-Seite mit durchschnittlicher Bewertung, Zeitverlauf und den Bewertungen der Teammitglieder](@site/docs/assets/support-bot/feedback-overview-de.png)

Anonymes Feedback bleibt anonym. Die Seite zeigt nie, wer es geschrieben hat oder zu welchem Ticket es gehört, und neue
Bewertungen erscheinen erst in Gruppen von mindestens zehn.

## Ein eigener Raum für jeden Anruf

Der [Voice-Support](/docs/support-bot/voice-support/intro) kann jetzt
[für jeden Anruf einen Sprachkanal erstellen](/docs/support-bot/voice-support/configuration#temp-rooms) und ihn danach
wieder löschen. Feste Support-Kanäle brauchst du dafür nicht mehr.

Außerdem legst du fest, wo dein Team auf Anrufe wartet: in ausgewählten Sprachkanälen, in einem beliebigen Sprachkanal auf
deinem Server oder gar nicht im Voice. Nach dem Anruf kann der Nutzer getrennt, in eine Lobby verschoben oder in seinen
vorherigen Kanal zurückgebracht werden.

## Lösche Tickets, die du nicht mehr brauchst

Auf der Seite Tickets kannst du jetzt [geschlossene Tickets löschen](/docs/support-bot/general/ticket-deletion), einzeln
oder alle Tickets eines Nutzers. Du entscheidest, ob alles oder nur der Inhalt gelöscht wird. Löschst du nur den Inhalt,
bleiben deine Statistiken vollständig.

![Dialog mit den Optionen "Nur Inhalte löschen" und "Alles löschen"](@site/docs/assets/support-bot/tickets-delete-dialog-de.png)

Mit dem [automatischen Löschen](/docs/support-bot/general/ticket-deletion#automatic-deletion) löscht dein Bot alte Tickets
nach einer Anzahl von Tagen, die du festlegst. Standardmäßig ist das ausgeschaltet, und vor dem Speichern siehst du, wie
viele Tickets betroffen sind. Anhänge werden dabei auch aus dem Dateispeicher deines Servers gelöscht.

Auch archivierte Themen kannst du jetzt löschen. Ihre Tickets bleiben erhalten.

## Weitere Änderungen

- **Automatisches Schließen für ein einzelnes Ticket ausschalten.** Wenn du inaktive Tickets automatisch schließt, kann
  dein Team mit dem neuen Befehl `autoclose` ein Ticket offen halten, wenn die Bearbeitung länger dauert.
- **`/calendar` für dein Team.** Zeigt, was gerade aktiv ist und was ansteht.
- **Archivierte Themen erscheinen nicht mehr in den Ticket-Filtern.** Mit **Archivierte Themen anzeigen** blendest du sie
  wieder ein.

## So aktualisierst du

Aktualisiere deinen Support-Bot und starte ihn neu. Deine bisherigen Einstellungen funktionieren weiter.
Ticket-Warteschlange, temporäre Räume und automatisches Löschen bleiben ausgeschaltet, bis du sie aktivierst.

Wenn du Öffnungszeiten oder das automatische Schließen verwendest, sieht dein Team nach dem Neustart die neuen Befehle
`/calendar` und `autoclose`. Beide kannst du in den Einstellungen ausschalten.

Hast du über die Feiertage geschlossen? Dann fang am besten mit dem
[Kalender](https://scnx.app/glink?page=support-system/calendar) an. Das dauert nur eine Minute.

## Einen Fehler gefunden?

Wenn etwas nicht funktioniert, eröffne ein Ticket unter [scnx.app/help](https://scnx.app/help), und unser Support-Team
schaut es sich an. Für Ideen und Feature-Wünsche ist Featureboard der richtige Ort.

Schöne Feiertage und Grüße aus München,\
\- Simon
