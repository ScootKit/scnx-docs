---
title: "Wichteln-Modul: Ablauf, Befehle und Termine"
sidebar_label: "Wichteln"
description: "Alles zum Wichteln-Modul: Anmeldung mit Wunschzettel, Auslosung, Arten der Übergabe, Geschenknachrichten, Termine, /wichteln-Befehle und Konfigurationsprobleme."
---

# Wichteln

Veranstalte Wichteln auf deinem Server: Mitglieder melden sich an, bekommen zufällig eine Person zum Beschenken zugelost und übergeben ihre Geschenke per anonymer Geschenknachricht oder mit Buttons für verschickt und erhalten.

<ModuleOverview moduleName="wichteln" />

Wer lieber zuschaut statt liest, hier ist das Video:

<Video url="https://youtu.be/ct7068VGLuM" />

## Funktionen {#features}

- Mitglieder treten über einen Button an der Anmeldenachricht bei und schreiben einen Wunschzettel mit Wünschen, Hobbys und Dingen, die sie nicht mögen.
- Jedes Mitglied bekommt genau eine beschenkte Person und wird von genau einem anderen Mitglied beschenkt. Niemand zieht sich selbst.
- Die Runde startet von selbst zu einem Termin, den du festlegst, oder manuell mit `/wichteln start`. Bis dahin zeigt der Bot eine "Start am ..."-Nachricht mit Live-Countdown.
- Die Auslosung läuft automatisch zu einem Termin, den du festlegst, oder manuell mit `/wichteln draw`.
- Nach der Auslosung bekommt jeder Wichtel eine private Nachricht mit der beschenkten Person und deren Wunschzettel.
- Drei Arten der Übergabe: nur anonyme Geschenknachrichten (Standard), Geschenknachrichten zusammen mit Buttons für verschickt und erhalten, oder nur die Buttons für verschickt und erhalten.
- Optionale Wunschzettel-Pflicht und Geschenk-Erinnerungen. Die Runde ist standardmäßig von Anfang bis Ende anonym, und ein optionaler Beitrag am Ende listet auf, wer wen beschenkt hat.
- Mitglieder, die austreten, werden in der Geschenkkette automatisch ersetzt.
- Jeder Text, jede Button-Beschriftung und jede Nachricht ist anpassbar.
- Das Modul ist optional: Es passiert nichts, bis ein Admin mit `/wichteln start` eine Runde startet oder du einen Rundenstart festlegst.

## Einrichtung {#setup}

1. Aktiviere das Modul in [deinem SCNX-Dashboard](https://scnx.app/de/glink?page=bot/modules?query=wichteln%26ref=scnx-app-docs).
2. Öffne die [Konfiguration](#configuration-config) und wähle den "Wichtel-Kanal". Der Bot benötigt dort die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten".
3. Lege optional die [Termine](#dates), einen "Log-Kanal", "Auflösung veröffentlichen" mit einem "Auflösungs-Kanal", wenn die Liste der Wichtel veröffentlicht werden soll, und die Texte in den [Nachrichten](#configuration-messages) fest (zum Beispiel das optionale Budget im "Budget-Text").
4. Starte eine Runde mit `/wichteln start`, oder lege den "Rundenstart" fest, dann öffnet der Bot die Anmeldung selbst. Der Bot postet die Anmeldenachricht im Wichtel-Kanal.

Das Modul bemerkt sofort, wenn Mitglieder den Server verlassen, siehe [Mitglieder, die austreten](#repair).

## Nutzung {#usage}

### Start {#start}

Eine Runde startet auf zwei Arten:

- **Manuell:** `/wichteln start` öffnet die Anmeldung sofort. Ist schon eine Runde geplant, startet der Befehl sie jetzt.
- **Automatisch:** lege den "Rundenstart" fest. Bis dahin postet der Bot eine "Start am ..."-Nachricht mit Live-Countdown im Wichtel-Kanal. Zum Rundenstart wird dieselbe Nachricht zur Anmeldenachricht.

Zum automatischen Start solltest du Folgendes wissen:

- Der Wichtel-Kanal muss gesetzt und nutzbar sein. Ist er es nicht, wird nichts gepostet, das Problem wird im Log-Kanal gemeldet, und der Bot versucht es erneut.
- Jeder Rundenstart startet genau eine Runde. Lege für die nächste Runde einen neuen Termin fest.
- Solange eine andere Runde läuft, wird keine Runde geplant oder gestartet.
- Änderst du den Termin, während die Runde geplant ist, wandert der Countdown mit. Leerst du ihn, wird die geplante Runde abgebrochen.
- Mitglieder können der geplanten Runde nicht beitreten. Das geht, sobald die Anmeldung geöffnet ist.

### Anmeldung {#signup}

Die Anmeldenachricht zeigt die Regeln, den Anmeldeschluss und die Zahl der Teilnehmenden, und das Budget, falls du eines festgelegt hast. Mitglieder nutzen die Buttons darunter:

- **Mitmachen** nimmt das Mitglied in die Runde auf.
- **Wunschzettel schreiben** öffnet ein Fenster, in dem das Mitglied seinen Wunschzettel schreibt. Der Wunschzettel kann bis zur Auslosung geändert werden.

Drückt ein Mitglied **Mitmachen**, bekommt es eine private Bestätigung mit den Buttons **Wunschzettel schreiben** und **Verlassen**. Um vor der Auslosung auszutreten, drückt ein Mitglied erneut **Mitmachen** und dann **Verlassen**.

Wird die Anmeldenachricht versehentlich gelöscht, postet der Bot sie neu.

Beitreten ist bis zum Anmeldeschluss möglich, oder bis zur Auslosung, wenn du keinen Anmeldeschluss festgelegt hast. Mitglieder müssen Direktnachrichten von Servermitgliedern erlauben, sonst kann der Bot sie nicht erreichen.

Andere Mitglieder können den Wunschzettel nicht sehen. Nach der Auslosung erhält ihn nur der Wichtel des Mitglieds per Direktnachricht.

### Auslosung {#draw}

Es werden mindestens 3 Teilnehmende benötigt. Sind es weniger, wird die Runde abgebrochen. Die Auslosung läuft automatisch zum eingestellten Auslosungs-Termin. Lässt du den Auslosungs-Termin leer, wird nur gelost, wenn ein Admin `/wichteln draw` ausführt.

Ist "Wunschzettel erforderlich" aktiviert, bekommen Mitglieder ohne Wunschzettel etwa einen Tag vor der automatischen Auslosung eine Warnung. Mitglieder, die bei der Auslosung noch keinen Wunschzettel haben, werden ausgeschlossen und per Direktnachricht darüber informiert.

### Art der Übergabe {#delivery-modes}

Die Einstellung "Art der Übergabe" in der [Konfiguration](#configuration-config) legt fest, wie Geschenke übergeben werden. Der Standard ist **Nur Geschenknachricht**.

| Modus                                         | Was Mitglieder tun können                                                                                                                                                                           | Was der Bot tut                                                                                                      |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Nur Geschenknachricht (Standard)              | Eine anonyme Geschenknachricht mit **Geschenknachricht senden** schicken. Es gibt keine Buttons für verschickt oder erhalten.                                                                       | Hält die Geschenknachrichten zurück und stellt sie zum Zeitpunkt der Geschenkzustellung zu.                          |
| Geschenknachricht und außerhalb der Plattform | Eine Geschenknachricht schicken und das Geschenk zusätzlich mit **Geschenk verschickt** markieren. Die beschenkte Person bekommt dann den Button **Geschenk erhalten**.                             | Stellt Geschenknachrichten zum Zeitpunkt der Geschenkzustellung zu und verfolgt verschickte und erhaltene Geschenke. |
| Nur außerhalb der Plattform                   | Das Geschenk mit **Geschenk verschickt** markieren, die beschenkte Person bestätigt mit **Geschenk erhalten**. Es gibt keine Geschenknachrichten. Geschenke werden außerhalb von Discord übergeben. | Verfolgt nur verschickte und erhaltene Geschenke.                                                                    |

Der Platzhalter `%modeHint%` in den Nachrichten zur Auslosung, neuen beschenkten Person, Erinnerung und im Dashboard nach der Auslosung zeigt eine kurze Erklärung zum aktuellen Modus. Ein eigener Text ohne `%modeHint%` zeigt sie einfach nicht an.

Du kannst den Modus wechseln, während eine Runde läuft:

- Neue Nachrichten nutzen die Buttons des neuen Modus. Buttons in älteren Direktnachrichten, die der neue Modus nicht mehr hat, sagen dem Mitglied, dass die Funktion ausgeschaltet ist.
- Vorhandene Geschenknachrichten und Markierungen für verschickt und erhalten bleiben erhalten. In "Nur außerhalb der Plattform" werden Geschenknachrichten nicht zugestellt, aber wieder zugestellt, wenn du vor dem Zeitpunkt der Geschenkzustellung zurückwechselst.
- Hat dein Server die Standardtexte der Nachrichten früher gespeichert, setze die Auslosungs-Nachricht, die Erinnerung, die Nachricht zur neuen beschenkten Person und das Dashboard nach der Auslosung auf die neuen Standards zurück, um die neue Formulierung zu bekommen.

### Schenken {#gifting}

Nach der Auslosung bekommt jeder Wichtel eine Direktnachricht mit der beschenkten Person und dem Wunschzettel, dazu eine kurze Erklärung, wie das Geschenk im aktuellen Modus übergeben wird. Der Button **Meine beschenkte Person** an der Dashboard-Nachricht zeigt die beschenkte Person erneut an. Je nach Modus:

- **Nur außerhalb der Plattform und Geschenknachricht und außerhalb der Plattform:** Der Wichtel drückt in der Direktnachricht **Geschenk verschickt**. Die beschenkte Person erhält eine Direktnachricht mit einem Button **Geschenk erhalten** und drückt ihn, um den Erhalt zu bestätigen.
- **Nur Geschenknachricht und Geschenknachricht und außerhalb der Plattform:** Der Wichtel schickt eine Geschenknachricht, siehe [Geschenknachrichten](#gift-messages).

Wenn du "Erinnerungstage vor der Zustellung" einstellst, erhalten Wichtel, die ihr Geschenk noch nicht abgegeben haben, so viele Tage vor der Geschenkzustellung eine Erinnerung.

### Geschenknachrichten {#gift-messages}

In den Modi "Nur Geschenknachricht" und "Geschenknachricht und außerhalb der Plattform" können Wichtel ihrer beschenkten Person über den Bot eine anonyme Nachricht und optional eine Datei schicken. Der Bot hält sie zurück und stellt sie zum Zeitpunkt der Geschenkzustellung zu. Das geht nur in eine Richtung: Die beschenkte Person kann nicht über den Bot antworten. In "Nur außerhalb der Plattform" ist die Funktion ausgeblendet und nichts wird zugestellt.

- **Wo:** Der Button **Geschenknachricht senden** ist an der Dashboard-Nachricht neben "Meine beschenkte Person", in der Auslosungs-Nachricht und in der Erinnerung. Er kann bis zur Geschenkzustellung genutzt werden.
- **Das Formular:** Es fragt nach einer Nachricht mit bis zu 1500 Zeichen. Ist der SCNX-Dateispeicher auf deinem Bot verfügbar, hat das Formular außerdem ein optionales Dateifeld für eine Datei mit bis zu 8 MB. Wichtel können das Formular erneut öffnen und Nachricht oder Datei bis zur Geschenkzustellung ändern.
- **Dateien:** Programme, Skripte und Webseiten werden nicht akzeptiert. Dateiname und Dateiinhalt sind für die beschenkte Person sichtbar, Wichtel sollten also nichts hineinschreiben, was sie verrät. Nach der Runde bleiben die Dateien in der SCNX-Bibliothek deines Servers.
- **Zustellung:** Zum Termin der Geschenkzustellung bekommt die beschenkte Person eine Direktnachricht mit der Nachricht und dem Link zur Datei. Kann sie nicht per Direktnachricht erreicht werden, kann sie stattdessen an der Dashboard-Nachricht **Mein Geschenk ansehen** drücken.
- **Anonymität:** Die Zustellung enthält nie den Absender, die beschenkte Person erfährt über den Bot also nicht, wer es geschickt hat. Bedenke, dass die optionale Liste der Wichtel auflistet, wer wen beschenkt hat, wenn du "Auflösung veröffentlichen" einschaltest. Mit `/wichteln submission user:<User>` können Mitglieder mit der Berechtigung "Server verwalten" nachschlagen, was ein Mitglied erhalten und gesendet hat und ob es zugestellt wurde. Wichtel werden darauf hingewiesen, dass Moderator:innen es nachschlagen können.
- **Mitglieder, die austreten:** Wechselt eine beschenkte Person, weil die Geschenkkette repariert wird, wird die noch nicht zugestellte Geschenknachricht ihres Wichtels gelöscht, weil sie für eine andere Person geschrieben wurde. Der Wichtel wird gebeten, eine neue zu schreiben.

Die Geschenknachrichten werden 30 Tage nach dem Ende der Runde zusammen mit den übrigen Rundendaten gelöscht.

### Geschenkzustellung und Ende der Runde {#reveal}

Die Runde ist standardmäßig von Anfang bis Ende anonym. Zum Termin der Geschenkzustellung stellt der Bot die Geschenknachrichten zu (nicht in "Nur außerhalb der Plattform") und die Runde endet. Die Dashboard-Nachricht zeigt dann den Abschlusstext mit den Summen der verschickten und erhaltenen Geschenke. Es wird nichts öffentlich gepostet, und niemand erfährt, wer wen beschenkt hat. Moderator:innen können Einsendungen trotzdem mit `/wichteln submission` nachschlagen. Ohne Termin für die Geschenkzustellung endet die Runde 14 Tage nach der Auslosung.

Wenn du veröffentlichen möchtest, wer wen beschenkt hat, schaltest du "Auflösung veröffentlichen" ein und wählst einen "Auflösungs-Kanal". Dann postet der Bot nach der Zustellung der Geschenknachrichten im Auflösungs-Kanal eine Nachricht, die auflistet, wer wen beschenkt hat, gefolgt von den Summen der verschickten und erhaltenen Geschenke. Die Paare sind in diesem Kanal für alle sichtbar. Die Texte des Beitrags stehen in der Nachrichten-Gruppe "Auflösung der Wichtel" und werden nur verwendet, solange "Auflösung veröffentlichen" eingeschaltet ist.

Hast du in einer früheren Version den Auflösungs-Beitrag genutzt, schalte "Auflösung veröffentlichen" ein, um ihn weiter zu posten. Die frühere Einstellung "Auflösung" heißt jetzt "Geschenkzustellung" und behält ihren Wert.

### Mitglieder, die austreten {#repair}

Wenn ein Mitglied nach der Auslosung auf "Verlassen" drückt, von einem Admin entfernt wird oder den Server verlässt, repariert der Bot die Geschenkkette: Der Wichtel des fehlenden Mitglieds bekommt dessen beschenkte Person, und beide Seiten werden per Direktnachricht informiert. Bleiben weniger als 3 Teilnehmende übrig, wird die Runde abgebrochen. Vor der Auslosung wird ein Mitglied, das den Server verlässt, einfach aus den Anmeldungen entfernt.

Nach der Auslosung fragt **Verlassen** erst nach einer Bestätigung, weil sich die Änderung nicht rückgängig machen lässt und andere Mitglieder betrifft.

Dass ein Mitglied den Server verlassen hat, bemerkt der Bot über den **Server Members Intent**, den SCNX bei der Einrichtung einschaltet. Wurde er später ausgeschaltet, holt der Bot es beim nächsten Abgleich der Teilnehmenden nach, spätestens bei der Auslosung. Du kannst ein Mitglied auch jederzeit mit `/wichteln kick` entfernen.

### Termine {#dates}

Rundenstart, Anmeldeschluss, Auslosung und Geschenkzustellung stellst du jeweils mit einem Feld für Datum und Uhrzeit ein. Die Uhrzeiten gelten in der Zeitzone deines Servers (der Zeitzone des Bots). Jeder Termin enthält das Jahr, trage also für jede Runde die echten Termine ein. Ein leer gelassener Termin wird nicht verwendet.

- **Rundenstart:** zu diesem Zeitpunkt öffnet der Bot die Anmeldung, siehe [Start](#start). Lass das Feld leer, um manuell mit `/wichteln start` zu starten.
- **Anmeldeschluss:** danach können keine Mitglieder mehr beitreten, und das Dashboard wechselt auf eine "geschlossen"-Nachricht. Wunschzettel schreiben oder ändern und Aussteigen geht bis zur Auslosung weiter. Ohne Anmeldeschluss können sich Mitglieder bis zur Auslosung anmelden.
- **Auslosung:** der Bot lost zu diesem Zeitpunkt automatisch aus. Lass das Feld leer, um nur manuell mit `/wichteln draw` auszulosen.
- **Geschenkzustellung:** zu diesem Zeitpunkt werden die Geschenknachrichten zugestellt und die Runde endet. Ist "Auflösung veröffentlichen" eingeschaltet, wird dann auch die Liste der Wichtel veröffentlicht. Lass das Feld leer, damit die Runde 14 Tage nach der Auslosung endet.

Jeder automatische Schritt läuft zum eingestellten Zeitpunkt. War der Bot dann offline, holt er es nach, sobald er wieder da ist. Ein Termin in der Vergangenheit läuft, sobald du die Konfiguration speicherst.

## Befehle {#commands}

<SlashCommandExplanation />

Alle Befehle benötigen die Berechtigung "Server verwalten". Der Name des Befehls folgt der Sprache deines Bots: Bots auf Deutsch nutzen `/wichteln`, Bots in jeder anderen Sprache (Standard: Englisch) nutzen `/secret-santa`. Die Unterbefehle heißen überall gleich.

| Befehl                             | Beschreibung                                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/wichteln start`                  | Startet eine neue Runde und postet die Anmeldenachricht im Wichtel-Kanal. Eine geplante Runde startet sofort.                                                     |
| `/wichteln draw`                   | Lost die beschenkten Personen sofort aus, ohne auf den Auslosungs-Termin zu warten.                                                                               |
| `/wichteln cancel`                 | Bricht die aktuelle Runde ab, geplant oder laufend.                                                                                                               |
| `/wichteln kick user:<User>`       | Entfernt ein Mitglied aus der Runde. Nach der Auslosung wird die Geschenkkette repariert.                                                                         |
| `/wichteln submission user:<User>` | Zeigt die Geschenknachrichten, die ein Mitglied in der aktuellen oder letzten Runde erhalten und gesendet hat, mit Wichtel, beschenkter Person und Zustellstatus. |

Es kann immer nur eine Runde aktiv sein. Eine geplante Runde zählt als aktiv.

## Konfiguration {#configuration}

### Konfiguration {#configuration-config}

In dieser Konfigurationsdatei kannst du die Kanäle, Termine und Regeln des Wichtelns einrichten. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=wichteln%7Cconfigs/wichteln).

| Feld                               | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wichtel-Kanal                      | Kanal, in dem die Anmeldenachricht gepostet wird. Hier treten Mitglieder bei, schreiben ihren Wunschzettel und übergeben ihre Geschenke.                                                                                                                                                                                                                                                                                                    |
| Auflösung veröffentlichen          | Wenn aktiv, veröffentlicht der Bot zum Zeitpunkt der Geschenkzustellung im Auflösungs-Kanal einen Beitrag, wer wen beschenkt hat. Wenn aus (Standard), bleibt die Runde von Anfang bis Ende anonym und nichts wird öffentlich gepostet. Moderator:innen können Einsendungen trotzdem nachschlagen.                                                                                                                                          |
| Auflösungs-Kanal                   | Kanal, in dem der Beitrag gepostet wird, wer wen beschenkt hat. Wird nur angezeigt, solange "Auflösung veröffentlichen" aktiv ist.                                                                                                                                                                                                                                                                                                          |
| Log-Kanal                          | Optionaler Kanal, in den eine Log-Zeile für Beitritte, Austritte, verschickte und erhaltene Geschenke, Entfernungen, Abbrüche und die Auslosung geschrieben wird. Die Log-Zeilen verraten keine Paare, außer du fügst den Texten für "verschickt" und "erhalten" die Platzhalter für Wichtel und beschenkte Person hinzu.                                                                                                                   |
| Wunschzettel erforderlich          | Wenn aktiviert, nehmen nur Mitglieder teil, die vor der Auslosung einen Wunschzettel geschrieben haben. Wer noch keinen hat, bekommt etwa einen Tag vor der Auslosung eine Warnung und wird nicht mitgelost, wenn der Wunschzettel bei der Auslosung weiterhin fehlt.                                                                                                                                                                       |
| Art der Übergabe                   | Wie Geschenke übergeben werden, siehe [Art der Übergabe](#delivery-modes). "Nur Geschenknachricht" (Standard): anonyme Geschenknachrichten, die der Bot zustellt. "Geschenknachricht und außerhalb der Plattform": Geschenknachrichten plus Buttons, um ein Geschenk als verschickt und erhalten zu markieren. "Nur außerhalb der Plattform": keine Geschenknachrichten, nur die Buttons. Du kannst den Modus mitten in der Runde wechseln. |
| Erinnerungstage vor der Zustellung | Anzahl der Tage vor der Geschenkzustellung, an denen Wichtel, die ihr Geschenk noch nicht abgegeben haben, eine Erinnerung bekommen. 0 schaltet die Erinnerung aus.                                                                                                                                                                                                                                                                         |
| Rundenstart                        | Direkt nach dem Speichern postet der Bot eine "Start am ..."-Nachricht und öffnet zur eingestellten Uhrzeit selbst die Anmeldung, ein Befehl ist nicht nötig. Leer lassen, um manuell mit /wichteln start zu starten.                                                                                                                                                                                                                       |
| Regeln vor Anmeldebeginn anzeigen  | Wenn aktiv, stehen die Regeln schon unter der "Start am ..."-Nachricht, solange die Runde geplant ist. Wenn aus (Standard), erscheinen sie erst, wenn die Anmeldung offen ist.                                                                                                                                                                                                                                                              |
| Anmeldeschluss                     | Zu diesem Zeitpunkt endet die Anmeldung. Leer lassen für keinen Anmeldeschluss.                                                                                                                                                                                                                                                                                                                                                             |
| Auslosung                          | Zu diesem Zeitpunkt wird automatisch ausgelost. Leer lassen, wenn du nur manuell mit /wichteln draw auslosen willst.                                                                                                                                                                                                                                                                                                                        |
| Geschenkzustellung                 | Der Zeitpunkt, zu dem Geschenknachrichten zugestellt werden und die Runde endet. Ist "Auflösung veröffentlichen" aktiv, wird zu diesem Zeitpunkt auch die Liste der Wichtel veröffentlicht. Leer lassen, damit die Runde 14 Tage nach der Auslosung endet.                                                                                                                                                                                  |

### Nachrichten {#configuration-messages}

In dieser Konfigurationsdatei kannst du jeden Text des Moduls anpassen. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=wichteln%7Cconfigs/wichteln-messages). Die folgenden Platzhalter können verwendet werden, mit einem Prozentzeichen davor geschrieben, zum Beispiel `%giftee%`. Welche Platzhalter eine Nachricht unterstützt, siehst du jeweils im Dashboard.

| Nachrichtengruppe     | Inhalt                                                                                                                                                                                                                                                                                             | Platzhalter                                                                                                                    |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Dashboards            | Die Nachrichten für Geplant, Anmeldung, Anmeldung geschlossen, Ausgelost, Beendet und Abgebrochen im Wichtel-Kanal sowie die Regeln und das optionale Budget. Das Budget ist standardmäßig leer. Schreib es in den "Budget-Text" und füge `%budget%` in die Nachrichten ein, die es zeigen sollen. | `%budget%`, `%deadline%`, `%draw%`, `%start%`, `%relative%`, `%count%`, `%sent%`, `%received%`, `%modeHint%`, `%server%`       |
| Buttons               | Beschriftungen der Buttons für Mitmachen, Wunschzettel, Verlassen (mit seinen Buttons zum Bestätigen und Abbrechen), Meine beschenkte Person, Verschickt und Erhalten sowie die Texte des Wunschzettel-Fensters.                                                                                   | keine                                                                                                                          |
| Geschenknachrichten   | Die Buttons Geschenknachricht senden und Mein Geschenk ansehen, die Hinweise der Übergabearten, die Formular-Texte, die Zustellungs-Nachricht an die beschenkte Person, die Antworten der Wichtel und beschenkten Personen und die Texte der Moderations-Suche.                                    | `%delivery%`, `%max%`, `%message%`, `%file%`, `%fileName%`, `%fileUrl%`, `%user%`, `%santa%`, `%giftee%`, `%status%`, `%time%` |
| Direktnachrichten     | Die Auslosungs-Nachricht, Verschickt- und Erhalten-Hinweise, Wunschzettel-Warnungen, Erinnerungen, Reparatur-Hinweise und Entfernungs-Hinweise.                                                                                                                                                    | `%giftee%`, `%letter%`, `%budget%`, `%deadline%`, `%modeHint%`, `%repairNote%`, `%server%`                                     |
| Antworten             | Kurze private Antworten, wenn Mitglieder oder Admins einen Button drücken oder einen Befehl nutzen.                                                                                                                                                                                                | `%giftee%`, `%letter%`, `%count%`, `%user%`, `%server%`                                                                        |
| Auflösung der Wichtel | Der Beitrag mit der Liste der Wichtel und die Summen-Nachricht, nur verwendet, solange "Auflösung veröffentlichen" aktiv ist. Lass die Summen leer, um sie zu überspringen.                                                                                                                        | `%pairs%`, `%count%`, `%sent%`, `%received%`                                                                                   |
| Log                   | Zeilen für Beitritte, Austritte, verschickte und erhaltene Geschenke, Entfernungen, Abbrüche und die Auslosung. Standardmäßig nennen die Zeilen für verschickt und erhalten niemanden, damit die Paare geheim bleiben.                                                                             | `%user%`, `%count%` und optional `%santa%` und `%giftee%` in den Zeilen für verschickt und erhalten                            |
| Probleme              | Die Texte der Konfigurationsprobleme: die Absage, wenn keine Runde gestartet werden kann, die Hinweise und die Beschreibung jedes Problems.                                                                                                                                                        | `%setting%`, `%problem%`, `%warnings%`, `%detail%`, `%channel%`, `%permissions%`                                               |

## Fehlerbehebung {#troubleshooting}

### Konfigurationsprobleme {#config-problems}

Das Modul prüft deine Konfiguration beim Start des Bots, beim Speichern der Konfiguration, bei `/wichteln start` und bei jedem geplanten Schritt einer Runde. Wenn eine Einstellung das Modul an etwas hindert, sagt es dir das, statt still nichts zu tun.

- `/wichteln start` startet keine Runde, wenn der "Wichtel-Kanal" nicht gesetzt ist, nicht gefunden wird oder Berechtigungen fehlen. Die private Antwort nennt die Einstellung und was nicht stimmt. Andere Probleme siehst du in einer zweiten privaten Nachricht, nachdem die Runde gestartet wurde.
- Im "Log-Kanal" wird jedes Problem einmal gepostet. Erst wenn du es behebst und es wiederkommt, steht es erneut dort.
- Bei SCNX-Bots werden die Probleme, die gerade zutreffen, zusätzlich im Dashboard unter den Problemen deines Bots angezeigt. Sie verschwinden, sobald du sie behoben hast.

| Problem                                                                                                    | Folge                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Wichtel-Kanal nicht gesetzt, nicht gefunden oder Berechtigungen fehlen                                     | Die Runde kann nicht gestartet werden.                                               |
| Auflösung veröffentlichen aktiv, aber kein Auflösungs-Kanal oder der Kanal ist nicht nutzbar               | Die Liste der Wichtel wird nicht gepostet.                                           |
| Erinnerungstage vor der Zustellung gesetzt, aber kein Termin für die Geschenkzustellung                    | Es werden keine Geschenk-Erinnerungen gesendet.                                      |
| Geschenknachrichten an (Art der Übergabe mit Geschenknachrichten), aber SCNX-Dateispeicher nicht verfügbar | Geschenknachrichten sind reiner Text. Wird nur beim Start einer Runde gezeigt.       |
| Wunschzettel erforderlich, aber kein Auslosungs-Termin                                                     | Mitglieder bekommen vor der Auslosung keine Wunschzettel-Warnung.                    |
| Kein Auslosungs-Termin                                                                                     | Es wird nicht automatisch ausgelost. Nutze `/wichteln draw`.                         |
| Kein Anmeldeschluss                                                                                        | Mitglieder können sich bis zur Auslosung anmelden.                                   |
| Termine in falscher Reihenfolge                                                                            | Ein Schritt kann vor dem Schritt laufen, auf den er folgen sollte.                   |
| Der Anmeldeschluss liegt beim Start der Runde schon in der Vergangenheit                                   | Die Runde kann nicht gestartet werden. Ändere den Anmeldeschluss oder lass ihn leer. |
| Der Termin für Auslosung oder Geschenkzustellung liegt beim Start der Runde schon in der Vergangenheit     | Der Schritt läuft, sobald du die Konfiguration speicherst.                           |
| Log-Kanal nicht gefunden oder Berechtigungen fehlen                                                        | Log-Zeilen gehen verloren.                                                           |
| Automatische Auslosung mit weniger als 3 Teilnehmenden                                                     | Die Runde wird abgebrochen.                                                          |

Alle diese Texte kannst du in der Gruppe "Probleme" der [Nachrichten](#configuration-messages) anpassen.

<details>
    <summary>Die Anmeldenachricht wird nicht gepostet</summary>
    <ul>
        <li>Nennt der Bot bei <code>/wichteln start</code> eine Einstellung, behebe sie wie unter <a href="#config-problems">Konfigurationsprobleme</a> beschrieben.</li>
        <li>Stelle sicher, dass in der Konfiguration ein "Wichtel-Kanal" festgelegt ist.</li>
        <li>Mit einem "Rundenstart" erscheint die Nachricht direkt nach dem Speichern. Ein Termin, der mehr als 7 Tage zurückliegt, wird ignoriert.</li>
        <li>Stelle sicher, dass der Bot in diesem Kanal die Berechtigungen "Kanal ansehen", "Nachrichten senden" und "Links einbetten" hat.</li>
        <li>Es kann nur eine Runde aktiv sein. Brich die aktuelle Runde zuerst mit <code>/wichteln cancel</code> ab.</li>
    </ul>
</details>
<details>
    <summary>Ein Mitglied hat seine Direktnachricht nicht erhalten</summary>
    <ul>
        <li>Das Mitglied muss Direktnachrichten von Servermitgliedern erlauben. Kann die Auslosungs-Nachricht oder eine Reparatur-Nachricht nicht zugestellt werden, wird das nur im Log-Kanal gemeldet, falls du einen festgelegt hast.</li>
        <li>Mit dem Button "Meine beschenkte Person" an der Dashboard-Nachricht kann das Mitglied jederzeit nachsehen, wen es beschenkt.</li>
        <li>In den Modi mit dem Button "Geschenk verschickt": Drückt ein Wichtel ihn und die beschenkte Person ist per Direktnachricht nicht erreichbar, wird das Geschenk nicht als verschickt markiert und der Wichtel wird gebeten, es später erneut zu versuchen.</li>
    </ul>
</details>
<details>
    <summary>Ein Mitglied, das den Server verlassen hat, ist noch in der Runde</summary>
    <ul>
        <li>Der Bot bemerkt Austritte über den Server Members Intent. Wurde er später im Discord Developer Portal ausgeschaltet, wird das Mitglied beim nächsten Abgleich der Teilnehmenden entfernt, spätestens bei der Auslosung.</li>
        <li>Du kannst ein Mitglied auch jederzeit mit <code>/wichteln kick</code> entfernen.</li>
    </ul>
</details>
<details>
    <summary>Die Runde wurde bei der Auslosung abgebrochen</summary>
    <ul>
        <li>Es werden mindestens 3 Teilnehmende benötigt. Ist "Wunschzettel erforderlich" aktiviert, zählen Mitglieder ohne Wunschzettel nicht mit.</li>
    </ul>
</details>
<details>
    <summary>Die Liste der Wichtel wird nicht gepostet</summary>
    <ul>
        <li>Die Liste der Wichtel ist standardmäßig aus. Schalte in der Konfiguration "Auflösung veröffentlichen" ein und lege einen "Auflösungs-Kanal" fest.</li>
        <li>Stelle sicher, dass der Bot im Auflösungs-Kanal Nachrichten senden kann.</li>
    </ul>
</details>

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jedes teilnehmende Mitglied gespeichert:

- Die Discord-Benutzer-ID des Mitglieds und seiner beschenkten Person
- Der Wunschzettel, den das Mitglied geschrieben hat
- Ob das Geschenk verschickt und erhalten wurde und ob eine Erinnerung gesendet wurde
- Ob das Mitglied aus der Runde entfernt wurde
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Die folgenden Daten werden über jede Runde gespeichert:

- Das Jahr, die Phase der Runde, der Startzeitpunkt, für den sie erstellt wurde, und die Anmeldenachricht
- Der Zeitpunkt der Auslosung und des Rundenendes

Die folgenden Daten werden über jede Geschenknachricht gespeichert:

- Die Discord-Benutzer-ID des Wichtels und der beschenkten Person
- Die Nachricht und, falls vorhanden, Link, Name und Größe der Datei
- Wann sie gesendet und zugestellt wurde und ob die Zustellung fehlgeschlagen ist
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Die Dateien selbst liegen in der SCNX-Bibliothek deines Servers und werden nicht mit der Runde gelöscht.

Die Daten einer Runde werden 30 Tage nach dem Ende der Runde automatisch gelöscht. Um alle von diesem Modul gespeicherten Daten sofort zu löschen, [setze die Modul-Datenbank zurück](/de/docs/custom-bot/additional-features/#reset-module-database).
