---
slug: secret-santa-event
title: "Wichteln für deinen Discord-Server"
description:
  "Das neue Wichtel-Modul übernimmt das ganze Wichteln auf deinem Server: Anmeldung, Auslosung, private Nachricht mit der
  beschenkten Person und anonyme Geschenknachrichten, die der Bot für dich zustellt."
date: 2026-11-29T10:00
authors:
  - scderox
tags:
  - Custom Bot
  - Modules
  - Events
image: ../../../blog/assets/29-11-2026-wichteln-event/de.jpeg
---

Wir haben ein Wichtel-Modul gebaut. Es heißt **[Wichteln](/docs/custom-bot/modules/fun/wichteln)** (auf Englisch **Secret
Santa**) und übernimmt das ganze Wichteln auf deinem Server. Deine Mitglieder melden sich an, der Bot lost aus, wer wen
beschenkt, und alle bekommen ihre beschenkte Person per privater Nachricht.

Du bestimmst, wann es startet, wann ausgelost wird und wann die Geschenke zugestellt werden. Den Rest erledigt der Bot.

![Discord Wichteln: Anonyme Geschenke, automatisch im Bot](@site/blog/assets/29-11-2026-wichteln-event/de.jpeg)

<!-- truncate -->

## So läuft eine Runde

Du startest eine Runde mit `/wichteln start`, oder du legst einen Rundenstart fest, und der Bot öffnet die Anmeldung von
selbst. Bis dahin zeigt er eine "Start am ..."-Nachricht mit Live-Countdown.

Mitglieder treten mit einem Button bei und schreiben einen kurzen Wunschzettel: Wünsche, Hobbys, Dinge, die sie nicht
mögen. Bis zur Auslosung können sie ihn ändern. Andere Mitglieder sehen ihn nicht.

Bei der Auslosung bekommt jedes Mitglied genau eine beschenkte Person, und niemand zieht sich selbst. Jeder Wichtel
erhält eine private Nachricht mit der beschenkten Person und deren Wunschzettel. Du kannst ein Budget festlegen, das in
den Nachrichten angezeigt wird, und für die Auslosung braucht es mindestens drei Personen.

## Geschenknachrichten

Ein Wichtel kann seiner beschenkten Person über den Bot eine anonyme Nachricht schicken, optional mit einer Datei. Der
Bot hält sie zurück und stellt sie an dem Tag zu, den du festgelegt hast. Die beschenkte Person kann nicht über den Bot
antworten und erfährt nie, von wem es kam.

Das ist der Standard. Deine Mitglieder müssen nichts verschicken.

Tauschen deine Mitglieder wirklich Geschenke aus, kannst du stattdessen die **Art der Übergabe** wechseln:

- **Nur Geschenknachricht** ist der Standard: nur anonyme Nachrichten.
- **Geschenknachricht und außerhalb der Plattform** fügt die Buttons "Geschenk verschickt" und "Geschenk erhalten"
  hinzu, damit Mitglieder ihr Geschenk als verschickt und erhalten markieren können.
- **Nur außerhalb der Plattform** hat keine Geschenknachrichten, nur die Buttons für verschickt und erhalten.

Du kannst die Art der Übergabe wechseln, während eine Runde läuft.

## Anonym, bis du etwas anderes sagst

Niemand erfährt, wer wen beschenkt hat, und standardmäßig nennt auch der Log-Kanal keine Paare. Möchtest du am Ende eine große Auflösung, schalte
**Auflösung veröffentlichen** ein und wähle einen Kanal. Der Bot postet dann die komplette Liste, nachdem die Geschenke
zugestellt wurden. Moderator:innen können mit `/wichteln submission` jederzeit nachschlagen, was ein einzelnes
Mitglied erhalten und gesendet hat.

## Wenn jemand aussteigt

Es steigen immer mal Leute aus. Verlässt ein Mitglied nach der Auslosung die Runde oder den Server, repariert der Bot die
Kette: Der Wichtel des fehlenden Mitglieds bekommt dessen beschenkte Person, und beide werden per privater Nachricht
informiert. Eine Geschenknachricht, die schon für die alte beschenkte Person geschrieben wurde, wird gelöscht, und der
Wichtel wird gebeten, eine neue zu schreiben. Wer nach der Auslosung auf "Verlassen" drückt, wird zuerst um eine
Bestätigung gebeten, damit niemand aus Versehen aussteigt.

## Einrichten

Aktiviere das Modul in deiner [Modulliste](https://scnx.app/de/glink?page=bot/modules?query=wichteln), wähle den Kanal
für das Event und lege deine Termine fest. Jeder Text, jeder Button und jede Nachricht lässt sich ändern, damit alles zu
deinem Server passt. In der [Dokumentation](/docs/custom-bot/modules/fun/wichteln) findest du jede Einstellung und die
Berechtigungen, die der Bot braucht.

Mitglieder müssen Direktnachrichten von Servermitgliedern erlauben, sonst kann der Bot sie nicht erreichen. Das
solltest du in deiner Ankündigung zur Anmeldung erwähnen.

Wenn etwas nicht funktioniert, eröffne ein Ticket auf [scnx.app/help](https://scnx.app/help). Viel Spaß damit.

Viele Grüße aus München,\
\- Simon
