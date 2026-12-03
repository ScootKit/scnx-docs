---
slug: secret-santa-event
title: "Wichteln für deinen Discord-Server"
description:
  "Unser neues Wichtel-Modul übernimmt das Wichteln auf deinem Server, von der Anmeldung über die Auslosung bis zu
  anonymen Geschenknachrichten, die an dem Tag ankommen, den du festlegst."
date: 2026-11-29T10:00
authors:
  - scderox
tags:
  - Custom Bot
  - Modules
  - Events
image: ../../../blog/assets/29-11-2026-wichteln-event/de.jpeg
---

Wir haben ein Modul fürs **[Wichteln](/docs/custom-bot/modules/fun/wichteln)** gebaut (auf Englisch heißt es **Secret
Santa**). Wer schon einmal auf Discord gewichtelt hat, weiß, wie viel Handarbeit normalerweise darin steckt: Eine
Person sammelt die Namen, lost aus und schreibt dann allen einzeln, wen sie beschenken. Das übernimmt jetzt der Bot.
Deine Mitglieder melden sich per Button an, der Bot lost aus, und jeder Wichtel erfährt per privater Nachricht, wen er
beschenkt. Du kümmerst dich im Grunde nur noch um die Termine.

![Discord Wichteln: Anonyme Geschenke, automatisch im Bot](@site/blog/assets/29-11-2026-wichteln-event/de.jpeg)

<!-- truncate -->

Wer lieber zuschaut statt liest, hier ist das Video:

<Video url="https://youtu.be/ct7068VGLuM" />

## So läuft eine Runde ab

Eine Runde startest du entweder selbst mit `/wichteln start`, oder du legst einen Rundenstart fest und der Bot öffnet
die Anmeldung, wenn es so weit ist. Bis dahin steht im Wichtel-Kanal eine "Start am ..."-Nachricht mit Live-Countdown,
damit alle schon wissen, dass etwas kommt. Anmeldeschluss, Auslosung und Geschenkzustellung sind jeweils eigene
Termine, so kannst du zwischen Auslosung und Zustellung genug Zeit lassen, damit sich alle in Ruhe etwas überlegen
können. Möchtest du die Auslosung lieber selbst in der Hand behalten, lässt du ihren Termin leer und führst
`/wichteln draw` aus, sobald du so weit bist.

Mitmachen geht über einen Button, danach schreiben die Mitglieder ihren Wunschzettel mit Wünschen, Hobbys und allem, was
sie lieber nicht bekommen möchten. Lesen kann ihn nur der eigene Wichtel, und ändern lässt er sich bis zur Auslosung.
Wenn du ein Budget vorgeben möchtest, gibt es dafür einen optionalen Budget-Text, den du in den Nachrichten des Bots
anzeigen lassen kannst.

Bei der Auslosung sorgt der Bot dafür, dass jedes Mitglied genau eine Person beschenkt und selbst von genau einer
anderen beschenkt wird, wobei sich niemand selbst zieht. Dafür braucht es mindestens drei Teilnehmende. Anschließend
bekommt jeder Wichtel eine private Nachricht mit seiner beschenkten Person und deren Wunschzettel, weshalb Mitglieder
Direktnachrichten von Servermitgliedern erlauben müssen. Schreib das am besten gleich in deine Ankündigung, sonst
erreicht der Bot einen Teil der Leute schlicht nicht.

## Wie die Geschenke ankommen

Auf den meisten Servern kennt man die Adressen der anderen nicht, deshalb muss standardmäßig auch niemand etwas
verschicken. Stattdessen schreibt der Wichtel seiner beschenkten Person über den Bot eine anonyme Geschenknachricht mit
bis zu 1500 Zeichen und kann eine Datei anhängen. Der Bot hält die Nachricht bis zur Geschenkzustellung zurück und
schickt sie erst dann los. Das geht nur in eine Richtung: Die beschenkte Person kann die Nachricht lesen, aber nicht
über den Bot antworten, und erfährt auch nicht, von wem sie stammt.

Wenn bei euch echte Geschenke verschickt werden, kannst du die Art der Übergabe umstellen:

- **Nur Geschenknachricht** ist der Standard von oben, bei dem alles über Nachrichten läuft, die der Bot zustellt.
- **Geschenknachricht und außerhalb der Plattform** behält die Geschenknachrichten und gibt dem Wichtel zusätzlich einen
  Button "Geschenk verschickt". Sobald er ihn drückt, bekommt die beschenkte Person einen Button "Geschenk erhalten", und
  der Bot behält so den Überblick, welche Geschenke noch unterwegs sind.
- **Nur außerhalb der Plattform** lässt die Geschenknachrichten weg und nur die beiden Buttons übrig. Das passt, wenn
  die Geschenke komplett außerhalb von Discord übergeben werden.

Die Art der Übergabe lässt sich übrigens auch mitten in der Runde wechseln, und was schon geschrieben oder markiert
wurde, bleibt erhalten.

## Wer was erfährt

Standardmäßig bleibt die ganze Runde anonym: Öffentlich wird nichts darüber gepostet, wer wen beschenkt hat, und selbst
im Log-Kanal tauchen keine Paare auf. Wenn ihr am Ende trotzdem gern auflöst, schaltest du **Auflösung veröffentlichen**
ein und wählst einen Auflösungs-Kanal, in dem der Bot nach der Zustellung die komplette Liste postet. Unabhängig davon
können Moderator:innen mit der Berechtigung "Server verwalten" über `/wichteln submission` nachsehen, was ein einzelnes
Mitglied geschickt und bekommen hat. Das hilft, wenn jemand meint, sein Geschenk sei nie angekommen, und die Wichtel
werden vorher darauf hingewiesen.

## Wenn jemand aussteigt

Über ein paar Wochen springt meistens irgendwer ab, sei es aus der Runde oder gleich vom ganzen Server. Passiert das nach
der Auslosung, repariert der Bot die Kette selbst: Der Wichtel der fehlenden Person übernimmt deren beschenkte Person,
und beide bekommen dazu eine private Nachricht. Hatte dieser Wichtel schon eine Geschenknachricht für seine bisherige
beschenkte Person geschrieben, wird sie gelöscht, weil sie ja für jemand anderen gedacht war, und der Bot bittet ihn um
eine neue. Weil ein Ausstieg ab diesem Zeitpunkt also auch andere betrifft, fragt "Verlassen" nach der Auslosung erst
nach einer Bestätigung.

## Einrichten

Aktiviere das Modul in deiner [Modulliste](https://scnx.app/de/glink?page=bot/modules?query=wichteln), wähle den Kanal
für das Wichteln und trag deine Termine ein. Alle Texte, Buttons und Nachrichten lassen sich ändern. Wenn dir die
Standardformulierungen also nicht nach deinem Server klingen, schreib sie einfach um. In der
[Dokumentation](/docs/custom-bot/modules/fun/wichteln) findest du alle Einstellungen und die Berechtigungen, die der Bot
braucht.

Ich bin gespannt, was sich eure Mitglieder einfallen lassen. Wenn etwas nicht funktioniert, eröffne ein Ticket auf
[scnx.app/help](https://scnx.app/help).

Viele Grüße aus München,\
\- Simon
