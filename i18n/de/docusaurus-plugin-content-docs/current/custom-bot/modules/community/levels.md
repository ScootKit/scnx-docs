---
title: "Discord Level-System: XP, Rollen und Rangliste"
sidebar_label: "Level-System"
description: "XP für Nachrichten und Sprachzeit, Rollen pro Level, Live-Rangliste und Levelaufstiegs-Nachrichten: alle Einstellungen und Befehle."
inline_guides: [discord-level-bot]
---

import LevelSimulator from '/src/components/LevelSimulator';

# Level-System

Das Level-System gibt Mitgliedern XP für Nachrichten und für Zeit im Sprachkanal, lässt sie aufsteigen, kann ab bestimmten Leveln Rollen vergeben und zeigt eine Rangliste auf deinem Server.

:::tip Schritt-für-Schritt-Anleitung
Du legst XP-Tempo und Level-Rollen zum ersten Mal fest? Lies unseren [Ratgeber zum Level-Bot für Discord](https://scnx.xyz/de/guides/discord-level-bot).
:::

<ModuleOverview moduleName="levels" />

## Funktionen {#features}

- Verleihe eine zufällige Menge an XP an Nutzer für Nachrichten, die sie senden, mit konfigurierbaren Mengen und
  Abklingzeit.
- Verleihe XP basierend auf der Zeit, die ein Nutzer [in einem Sprachkanal verbringt](#voice-xp).
- Zeige [tägliche Nachrichten- und Voice-Statistiken](#commands-user) im `/profile`-Embed neben den Lifetime-Werten an.
- Wähle eine von [drei Levelkurven](#level-curves) oder [gib deine eigene ein](#custom-level-curve).
- Füge Rollen als [Levelbelohnungen](#level-rewards) hinzu.
- Konfiguriere [bestimmte Levelaufstiegsnachrichten](#level-up-messages) - du kannst bestimmte Nachrichten für bestimmte
  Level hinzufügen oder zufällige Nachrichten verwenden, damit dein Chat sich nicht zu sehr wiederholt!
- Füge [Multiplikator-Kanäle und -Rollen](#multiplicators) hinzu.
- Zeige die aktuelle [Rangliste](#live-leaderboard) live in einem Discord-Kanal an.
- Starte dein Level-System mit Level 0 und konfiguriere ein Maximallevel.
- Lasse inaktive Mitglieder mit dem [Inaktivitätsverfall](#inactivity-decay) langsam XP verlieren (optional, standardmäßig deaktiviert).
- [Verwalte XP und Level von Nutzern](#manage-levels) auf deinem Server.

## Einrichtung {#setup}

- Nachdem du [das Modul aktiviert hast](https://scnx.app/de/glink?page=bot/modules?query=levels), erhalten Nutzer XP
  basierend auf deiner [Konfiguration](#configuration) für das Senden von Nachrichten und das Verbringen von Zeit in
  Sprachkanälen.
- Der Bot kann nur XP für Nachrichten vergeben, auf die er Zugriff hat. Stelle daher sicher, dass er auf jedem Kanal die
  folgenden Berechtigungen hat: Kanal anzeigen, Nachrichtenverlauf anzeigen. Wenn du Levelaufstiegsnachrichten in einen
  Kanal senden möchtest, benötigt er außerdem die Berechtigungen Nachrichten senden und Links einbetten. Für das
  Vergeben von Rollenbelohnungen benötigt der Bot die Berechtigung Rollen verwalten. Die höchste Rolle des Bots muss
  außerdem höher sein als die Rolle, die der Bot zuweisen soll.
- Wenn du von einem anderen System wechselst, kannst du [Nutzer-XP und -Level manuell verwalten](#manage-levels) und XP
  sowie Level manuell von deinem alten System übertragen.
- Es sind viele weitere Funktionen enthalten, die verwendet werden können, um die Aktivität auf deinem Server zu
  fördern, wie z.B. [Multiplikator-Kanäle und -Rollen](#multiplicators) und [Live-Ranglisten](#live-leaderboard), die
  zusätzliche Einrichtung erfordern, aber du musst sie nicht konfigurieren, um das Modul zu verwenden.
- Du kannst auch Nachrichten anpassen und andere Optionen in deiner [Konfiguration](#configuration) einstellen.

## Beispiel: Level-System mit Rollen für einen Gaming-Server {#example}

Chat und Sprachkanäle sollen zählen, Spam-Kanäle nicht, und Mitglieder sollen sich Rollen verdienen:

| Einstellung                                       | Wert                             | Wirkung                                                            |
| ------------------------------------------------- | -------------------------------- | ------------------------------------------------------------------ |
| Für Nachrichten mindestens / maximal gegebenes XP | `25` / `65`                      | Jede gezählte Nachricht gibt zufällig so viel XP.                  |
| Cooldown                                          | `60000`                          | Höchstens eine Nachricht pro Minute zählt (Wert in Millisekunden). |
| Pro Sprachminute vergebenes XP                    | `0.5`                            | 30 XP pro Stunde im Sprachkanal.                                   |
| Level-Belohnung-Rollen                            | `5` → @Mitglied, `20` → @Veteran | Rollen ab Level 5 und 20.                                          |
| Nur die höchste Level-Rolle behalten              | an                               | @Veteran ersetzt @Mitglied.                                        |
| Kanäle ohne XP                                    | #bot-befehle                     | Dort gibt es kein XP.                                              |
| Level-Up-Kanal                                    | #level-ups                       | Level-Up-Nachrichten stören den Chat nicht.                        |

Die Rollen aus "Level-Belohnung-Rollen" kannst du überall nutzen, wo Discord Rollen kennt: Gib @Veteran Zugang zu einem Kanal oder verlange die Rolle bei einem [Gewinnspiel](/docs/custom-bot/modules/community/giveaways#example).

## Was arbeitet mit dem Level-System zusammen? {#interplay}

- **Gewinnspiele:** `/gmanage start` kennt keine Level-Bedingung. Verlange stattdessen eine Level-Belohnungsrolle.
- **[Live-Nachrichten](/docs/custom-bot/modules/community/live-messages):** Eine sich selbst aktualisierende Nachricht kann das höchste Level und die Zahl der Mitglieder mit XP zeigen.
- **Info-Befehle:** Die Nutzerinformationen des Bots enthalten Level und XP.
- **[Custom Commands](/docs/custom-commands/bot-modules):** Flows können auf Level-Ups reagieren und XP vergeben oder ändern, zum Beispiel XP für eine Vorstellung im Vorstellungskanal.
- **[Weekly Activity](/docs/custom-bot/modules/community/weekly-activity):** Level summieren sich nur über die Zeit. Für eine Wochen-Rangliste nimm Weekly Activity dazu.
- **[Wirtschaftssystem](/docs/custom-bot/modules/community/economy-system):** Zwischen XP und Geld gibt es keine eingebaute Verbindung. Ein Flow kann eine herstellen.

## Verwendung {#usage}

- Nach dem [Einrichten des Moduls](#setup) erhalten Nutzer XP für das Senden von Nachrichten und für das Verbringen von
  Zeit in Sprachkanälen.
- Für Nachrichten-XP gibt es eine Abklingzeit (standardmäßig 1500 ms), Nachrichten von Bots zählen nicht. Standardmäßig
  bringt eine Nachricht zwischen 25 und 65 XP und eine Minute im Sprachkanal 0,5 XP.
- Sobald ein Nutzer einen Schwellenwert erreicht, der auf deiner [anpassbaren Levelkurve](#level-curves) basiert, steigt
  er zum nächsten Level auf. Du kannst Belohnungen, wie Rollen, für das Erreichen bestimmter
  Level [konfigurieren](#configuration).
- Nutzer können ihre eigenen und die aktuellen XP anderer Nutzer überprüfen und sehen, wie viel XP für einen
  Levelaufstieg erforderlich ist, indem sie [`/profile`](#commands) verwenden. Eine vollständige Rangliste mit den XP
  aller Nutzer ist mit [`/leaderboard`](#commands) verfügbar oder
  eine [stets aktuelle Version davon kann in einen Kanal gesendet werden](#live-leaderboard).
- Um die XP und das Level eines Nutzers auf deinem Server manuell anzupassen, verwende die [`/manage-levels`](#commands)
  Befehle, nachdem du [Cheats in deiner Konfiguration aktiviert hast](#configuration).

### Live-Rangliste {#live-leaderboard}

Anstatt deine Nutzer jedes Mal [`/leaderboard`](#commands) ausführen zu lassen, wenn sie die Nutzer mit den meisten
Leveln sehen wollen, kannst du eine Live-Rangliste aktivieren. Dies ist eine Nachricht, welche
alle fünf Minuten auf die aktuelle Rangliste aktualisiert wird. Das bedeutet, dass Nutzer keine Befehle ausführen oder
eine Webseite besuchen müssen, um die besten Nutzer auf deinem Server zu sehen. Sie können auch auf "Mein Level
anzeigen" klicken, um ihr eigenes Level anzuzeigen, anstatt den Befehl [`/profile`](#commands) auszuführen. Die Antwort
ist nur für den Nutzer selbst sichtbar.

Um die Live-Rangliste zu aktivieren, setze den "Live Ranglisten-Kanal" in deiner [Konfiguration](#configuration) auf
einen beliebigen Kanal auf deinem Server, auf dem der Bot die Berechtigungen "Nachrichten senden", "
Nachrichtenverlauf anzeigen" und "Kanal anzeigen" hat. Für die besten Ergebnisse richte deinen Kanal so ein, dass Nutzer
keine Nachrichten in diesen Kanal senden können. Sobald
konfiguriert, [lade deine Konfiguration neu](/docs/scnx/guilds/bots/#basics) und der Bot sendet eine Nachricht in den
Kanal, die fortan alle 5 Minuten bearbeitet wird.

![Screenshot einer Live-Rangliste vom ScootKit Server](@site/docs/assets/custom-bot/modules/levels/live-leaderboard-de.png)

### Tägliche Aktivitätsstatistik {#daily-stats}

Das `/profile`-Embed zeigt neben den Lifetime-Werten an, wie viele Nachrichten der Nutzer heute geschrieben und wie viel Zeit er heute im Voice verbracht hat. Die Tageszähler werden um Mitternacht in der konfigurierten Zeitzone des Bots zurückgesetzt.

### Levelaufstiegsnachrichten {#level-up-messages}

Wenn ein Nutzer ein Level aufsteigt, wird standardmäßig eine Levelaufstiegsnachricht gesendet. Du
kannst [konfigurieren](#configuration), in welchen Kanal die Levelaufstiegsnachricht gesendet werden soll (wenn keiner
konfiguriert ist, wird sie in den aktuellen Kanal gesendet). Du kannst auch [konfigurieren](#configuration), dass keine
Levelaufstiegsnachrichten gesendet werden sollen oder dass Levelaufstiegsnachrichten auf Aufstiege
mit [Levelbelohnungen](#level-rewards) beschränkt werden.

Es gibt zwei Arten von Levelaufstiegen: Mit und ohne [Levelbelohnungen](#level-rewards), intern "normale"
Levelaufstiege (ohne Levelbelohnungen) und "mit Belohnung" (für Levelaufstiege mit Nachrichtenbelohnungen) genannt.
Aufgrund des Belohnungsaspekts haben beide Typen separate Konfigurationsfelder.

Standardmäßig wird die Levelaufstiegskonfiguration aus der [Nachrichtenkonfiguration](#configuration-strings) verwendet.
Du kannst jedoch auch das Konfigurationsfeld "Zufällige Nachrichten" in
deiner [Modulkonfiguration](#configuration-config) aktivieren. In diesem Fall wird eine Nachricht basierend auf ihrem
Typ aus der [Konfigurationsdatei für zufällige Levelaufstiegsnachrichten](#configuration-random-levelup-messages)
ausgewählt. Diese Funktion ist besonders nützlich, um das Leveln auf Servern unterhaltsam zu gestalten, da
Levelaufstiegsnachrichten einzigartig sind und sich nicht wiederholen. Wenn für einen bestimmten erforderlichen Typ
keine zufälligen Nachrichten verfügbar sind, greift der Bot auf die Konfiguration in deiner
Nachrichtenkonfigurationsdatei zurück.

Zusätzlich zu den [globalen Parametern](/docs/custom-bot/global-parameters) sowie `%newLevel%` / `%role%` unterstützen Levelaufstiegsnachrichten (sowohl die Kanal-Nachricht als auch die Rollen-Reward-Variante, inklusive zufälliger und ausgewählter Levelaufstiegsnachrichten) folgende Platzhalter:

| Platzhalter        | Wert                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| `%xpGained%`       | Die XP, die für die Aktion vergeben wurden, die den Levelaufstieg ausgelöst hat.                   |
| `%xpType%`         | Ob der Levelaufstieg durch eine `Message` (Nachricht) oder durch `Voice`-Aktivität entstanden ist. |
| `%totalXP%`        | Die gesamten XP des Nutzers nach dem Levelaufstieg.                                                |
| `%nextLevelXP%`    | Die XP, die für das nächste Level erforderlich sind.                                               |
| `%totalMessages%`  | Die Lifetime-Nachrichtenanzahl des Nutzers.                                                        |
| `%messagesToday%`  | Die heutige Nachrichtenanzahl des Nutzers (Reset um Mitternacht in der Zeitzone des Bots).         |
| `%voiceTimeToday%` | Die heutige Voice-Zeit des Nutzers (Reset um Mitternacht in der Zeitzone des Bots).                |

Zusätzlich möchtest du vielleicht die Levelaufstiegsnachricht für ein bestimmtes Level anpassen. Dies ist in
der [Konfigurationsdatei für ausgewählte Nachrichten](#configuration-special-levelup-messages) möglich. Wenn ein Nutzer
ein in dieser Konfigurationsdatei enthaltenes Level erreicht, wird die in dieser Datei konfigurierte Nachricht
verwendet, unabhängig vom Typ des Levelaufstiegs. Dies ist besonders nützlich, wenn du Level hast, für die du spezielle
Levelaufstiegsnachrichten haben möchtest. Es kann auch praktisch sein, wenn du eine Levelbelohnung hast, die nicht über
das [Levelbelohnungssystem](#level-rewards) dieses Moduls angeboten wird, und du deine Belohnung in der
Levelaufstiegsnachricht erklären möchtest.

### Level-Simulator {#level-simulator}

Die Menge an XP, die ein Nutzer benötigt, um ein bestimmtes Level zu erreichen, hängt
von [deiner Levelkurve](#level-curves) und deiner [Levelkonfiguration](#configuration) ab. Um die Auswahl der richtigen
Levelkurve (oder sogar das [Entwerfen deiner eigenen](#custom-level-curve)) zu erleichtern, haben wir unten einen
Level-Simulator eingefügt. Gib einfach die Werte aus [deiner Konfiguration](#configuration) ein, um zu sehen, wie viel
XP benötigt wird, um ein bestimmtes Level zu erreichen und wie viele Nachrichten ein durchschnittlicher Nutzer dafür
benötigt. [XP für Sprachkanäle](#voice-xp) werden nicht berücksichtigt.

<LevelSimulator />

### XP für Sprachkanäle {#voice-xp}

Für jede Minute, die ein Nutzer mit anderen Mitgliedern in einem Sprachkanal verbringt, erhält er
eine [konfigurierbare](#configuration) Menge an XP.
Keine XP gibt es, wenn er allein in seinem Kanal ist (Bots zählen nicht), stumm oder taub geschaltet ist oder in einem Stage-Kanal sitzt. Zahlen
werden gerundet und XP werden alle 15
Minuten oder beim Verlassen des Kanals vergeben. Dies motiviert deine Mitglieder, in Sprachkanälen aktiv und engagiert
zu sein, und beugt Missbrauch des Systems vor.

Standardmäßig werden Levelaufstiegsnachrichten in den Textkanal des Sprachkanals gesendet, mit dem der Nutzer verbunden
ist. Du kannst jedoch bei Bedarf einen separaten Kanal in deiner [Konfiguration](#configuration) angeben.

### Levelkurven {#level-curves}

Eine Levelkurve wird verwendet, um die Menge an XP zu berechnen, die erforderlich ist, um ein bestimmtes Level auf
deinem Server zu erreichen. Du kannst sie dir als eine Formel vorstellen, die zur Berechnung dieser XP-Menge verwendet
wird. Deine Wahl der Levelkurve beeinflusst maßgeblich, zusätzlich zu deiner [Levelkonfiguration](#configuration), wie
schwer es für Nutzer ist, auf deinem Server aufzusteigen.

Wir liefern drei verschiedene Levelkurven im Bot mit, aber du kannst auch [deine eigene nutzen](#custom-level-curve).

Die folgenden Levelformeln sind verfügbar:

- **Standardmäßige Linearfunktion** (standardmäßig ausgewählt): Jedes Level kostet gleich viel zusätzliches XP. Sie
  ist die leichtere der beiden linearen Kurven und für die meisten Server ein guter Start.\
  Die Formel lautet $f(x) = 750x$ (wobei $x$ das zu berechnende Level ist), die Kurve wächst also linear.
- **Einfache Linearfunktion**: Trotz ihres Namens braucht diese Kurve ab Level 2 **mehr** XP als die standardmäßige
  Linearfunktion. Sie wächst ebenfalls linear, aber jedes Level kostet $1250$ XP statt $750$.\
  Die Formel lautet $f(x) = 750x + ((x-1) * 500)$.
- **Potenzfunktion**: Mit dieser Kurve ist der Einstieg sehr leicht, höhere Level werden aber deutlich schwerer.\
  Die Formel lautet $f(x) = 350 * (x-1)^2$ (wobei $x$ das zu berechnende Level ist), die Kurve wächst also quadratisch.
- **Eigene Formel**: Du kannst eine beliebige mathematische Formel eingeben, um eine vollständige Anpassbarkeit zu
  ermöglichen. Weitere Informationen findest du im Abschnitt [eigene Levelkurve](#custom-level-curve).

Wenn du dich fragst, was die Formeln bedeuten oder deine eigene entwerfen möchtest, findest du weitere Details im
Abschnitt [eigene Levelkurve](#custom-level-curve).

Die Wahl der Levelkurve muss nicht schwer sein: Mit der **standardmäßigen Linearfunktion** fährst du auf den meisten
Servern gut. Geht das Leveln zu schnell, wechsle zur **einfachen Linearfunktion** oder zur **Potenzfunktion**. Du kannst
auch bei deiner Kurve bleiben und stattdessen die [XP-Mengen](#configuration) anpassen. Probiere verschiedene
Einstellungen in unserem [Level-Simulator](#level-simulator) aus.

Hier siehst du die Levelkurven im Vergleich:

![Levelkurven gezeichnet mit Geogebra. In Rot siehst du die Potenzfunktion, in Blau die einfache Linearfunktion und in Grün die standardmäßige Linearfunktion.](@site/docs/assets/custom-bot/modules/levels/level-curves.png)

> **Vergleich der Levelkurven**: Rot ist die Potenzfunktion, Blau die einfache Linearfunktion und Grün die
> standardmäßige Linearfunktion. Du kannst den Vergleich auch
> [in Geogebra öffnen](https://www.geogebra.org/calculator/bwgc6dvp) und dort
> [deine eigene Levelkurve](#custom-level-curve) daneben zeichnen.

### Eigene Levelkurve {#custom-level-curve}

Du kannst eine eigene Levelkurve in deiner [Konfiguration](#configuration) eingeben.

Die Levelformel ist eine mathematische Darstellung deiner Levelkurve. Das Ergebnis der Formel gibt die Anzahl
der XP zurück, die für ein bestimmtes Level $x$ benötigt werden. Um beispielsweise Level $15$ mit unserer
standardmäßigen linearen
Kurve ($f(x) = 750 * x$) zu berechnen, würdest du $15$ anstelle von $x$ in diese Levelformel eingeben. Dies würde
zu $f(15) = 750 * 15 = 11.250$ führen, was bedeutet, dass $11.250$ XP erforderlich sind, um Level $15$ zu erreichen.

Um deine eigene Levelformel zu entwerfen, musst du deine eigene mathematische Formel eingeben. Diese Formel sollte nur
die Variable $x$ (und keine anderen Variablen) verwenden, die das zu berechnende Level bedeuten soll. Das Ergebnis der
Formel sollte
die erforderliche XP sein, um dieses Level x (deine Variable) zu erreichen.

Beispiele für gültige eigene Levelkurven: `x*750` (unsere standardmäßige Linearfunktion), `x*750+((x-1)*500)` (unsere
einfache Linearfunktion), `350 * (x-1)^2` (unsere Potenzfunktion).

### Levelbelohnungen {#level-rewards}

Wenn ein Nutzer ein bestimmtes Level erreicht, möchtest du ihm vielleicht eine Rolle geben, um seine Aktivität zu
belohnen. Dies ist besonders
nützlich, um aktive Nutzer mit neuen Berechtigungen auf deinem Server zu belohnen, die Farbe ihres Nutzernamens zu
ändern oder ihr
Level in ihrem Profil anzuzeigen.

Um diese Funktion zu nutzen, erstelle zuerst die Rollen, die du vergeben möchtest, wenn Nutzer ein bestimmtes Level
erreichen. Danach
[passe deine Konfiguration](#configuration) mit diesen Rollen wie unten beschrieben an.

Gib im ersten Feld der Konfigurationsoption "Level-Belohnung-Rollen" das Level ein, bei dem der Nutzer die
Rolle erhalten soll. Wähle im zweiten Feld die Rolle aus, die dem Nutzer gewährt werden soll:

![Screenshot der SCNX Dashboard Levelbelohnungskonfiguration](@site/docs/assets/custom-bot/modules/levels/level-rewards-de.png)

Standardmäßig "stapeln" sich Levelrollen, was bedeutet, dass ein Nutzer mehrere Levelrollen haben kann. Um dieses
Verhalten zu deaktivieren und zu erzwingen, dass ein Nutzer jeweils nur eine Levelrolle haben kann, aktiviere "Nur die höchste Level-Rolle behalten" in
deiner [Konfiguration](#configuration).

### Multiplikator-Kanäle und -Rollen {#multiplicators}

Standardmäßig hat jeder Nutzer und jeder Kanal einen Multiplikationsfaktor von 1. Um Nutzer mit bestimmten Rollen (wie
Server-Booster) zu belohnen, kannst du ihren Rollenmultiplikator erhöhen. Du könntest auch den Kanalmultiplikator eines
Kanals erhöhen, in dem du die Aktivität steigern möchtest.

Die Menge der für jede Nachricht vergebenen XP wird nach folgender Formel berechnet (wobei `XPAmount` zufällig
basierend auf deinen [Konfigurationswerten](#configuration) ausgewählt wird):\
`XP = XPAmount * Kanalmultiplikator * RollenMultiplikator`\
Das bedeutet, dass Nachrichten ohne Multiplikatoren nur die `XPAmount` XP erhalten, da sowohl der
`Kanalmultiplikator` als auch der `RollenMultiplikator` 1 sind.

Um Rollenmultiplikatoren zu konfigurieren, öffne deine [Konfiguration](#configuration) und füge ein Element zum Feld "XP-Multiplikator Rollen"
hinzu. Wähle dort im ersten Feld die Rolle aus, der du einen Multiplikator zuweisen möchtest, und gib im
zweiten Feld den Multiplikatorfaktor ein. Wenn ein Nutzer eine der konfigurierten Rollen hat, erhöht sich sein
`RollenMultiplikator`-Faktor.
Wenn ein Nutzer mehr als eine der in diesem Feld konfigurierten Rollen hat, werden die Faktoren
jeder Rolle miteinander multipliziert. Aus diesem Grund empfehlen wir, Situationen zu vermeiden, bei denen Nutzer
mehrere Multiplikationsrollen haben.

Die Rollenmultiplikatoren eines bestimmten Nutzers können mit dem Befehl [`/profile`](#commands) eingesehen werden.

Zusätzlich zum Rollenmultiplikator kannst du auch einen Kanalmultiplikator konfigurieren. Öffne
dazu deine [Konfiguration](#configuration) und füge
ein Element zum Feld "XP-Multiplikator Kanäle" hinzu.
Wähle dort im ersten Feld den Kanal aus, dem du einen Multiplikator zuweisen möchtest, und gib im
zweiten Feld den Multiplikatorfaktor ein. Wenn ein Nutzer eine Nachricht in einem Kanal mit einem konfigurierten
Multiplikationsfaktor
sendet, wird der `Kanalmultiplikator`-Faktor auf den konfigurierten Faktor gesetzt.

> **Beispiel 1**: Ein Nutzer hat eine Rolle, die mit dem Faktor $5$ konfiguriert wurde. Es gelten keine
> Kanalmultiplikatoren. Sein XP-Wert
> für diese Nachricht beträgt 50,
> aber aufgrund der Rolle mit Faktor fünf werden $250$ XP ($= 50 * 5 * 1$) vergeben.\
> **Beispiel 2**: Ein anderer hat drei Rollen, die jeweils mit den Faktoren $5$, $2$ und $3$ konfiguriert sind. Es
> gelten keine Kanalmultiplikatoren.
> Sein XP-Wert für seine Nachricht beträgt ebenfalls 50,
> aber aufgrund des Gesamtfaktors von ($5 * 2 * 3 = 30$) werden $1.500$ XP ($= 50 * 30 * 1$) vergeben.\
> **Beispiel 3**: Ein dritter Nutzer hat eine Rolle, die mit dem Faktor $1,5$ konfiguriert wurde. Ein Kanalmultiplikator
> von $1,9$
> gilt. Sein XP-Wert für diese Nachricht beträgt 50,
> aber aufgrund des Rollenfaktors $1,5$ und des Kanalfaktors $1,9$ werden $142,5$ XP ($= 50 * 1,5 * 1,9$) vergeben.

Du kannst jede gewünschte Kommazahl eingeben, aber wie du an diesen Beispielen sehen kannst, erzielen Werte zwischen $1$
und $2$ die besten Ergebnisse, da diese die XP-Menge im Vergleich zu Zahlen über $2$ nicht drastisch erhöhen. Eine
solche Konfiguration funktioniert auch dann gut, wenn du Nutzern mit mehren Multiplikationsrollen hast.

Um bestimmte Rollen oder Kanäle vom Chatten abzuhalten (z. B. einen Spam-Kanal), erwäge die Eingabe eines Wertes
unter $1$ als
Multiplikator, wodurch die Menge der vergebenen XP verringert wird. Wenn ein Kanal beispielsweise einen
Multiplikatorfaktor von $0,5$
hat, erhalten Nutzer dort nur halb so viele XP wie in anderen Kanälen. Du kannst auch Kanäle oder
Kategorien [konfigurieren](#configuration), die vollständig vom Leveln ausgeschlossen werden sollen.

### Inaktivitätsverfall {#inactivity-decay}

Der Inaktivitätsverfall ist eine optionale Funktion, durch die Mitglieder, die nicht mehr aktiv sind, langsam XP und
Level verlieren. So bleibt deine [Rangliste](#live-leaderboard) auf aktuelle Aktivität ausgerichtet und neuere
Mitglieder können aufholen. Die Funktion ist standardmäßig deaktiviert und ändert nichts auf deinem Server, bis du sie
in der Kategorie „Inaktivitätsverfall" deiner [Konfiguration](#configuration-config) aktivierst.

Ein Mitglied gilt als inaktiv, wenn es kein XP gesammelt hat, weder durch Nachrichten noch in
[Sprachkanälen](#voice-xp). Sobald ein Mitglied länger als die Schonfrist inaktiv ist, wendet der Bot pro Intervall
einen Verfallsschritt an. Beispiel: Bei einer Schonfrist von 30 Tagen, einem Intervall von 7 Tagen und einem Verlust von
5 Prozent verliert ein Mitglied, das nicht mehr schreibt, nach 30 Tagen 5 Prozent seiner XP und danach alle 7 Tage
erneut.

Du kannst festlegen, wie viele XP in jedem Schritt verloren gehen:

| Art des Verfalls         | Auswirkung eines Verfallsschritts                                         |
| ------------------------ | ------------------------------------------------------------------------- |
| Prozent des aktuellen XP | Das Mitglied verliert den konfigurierten Prozentsatz seiner aktuellen XP. |
| Fester XP-Betrag         | Das Mitglied verliert den konfigurierten XP-Betrag.                       |
| Anzahl an Leveln         | Das Mitglied verliert die konfigurierte Anzahl an Leveln.                 |

Gut zu wissen:

- Der Verfall wird einmal pro Stunde geprüft, aber ein Mitglied verliert pro Intervall nie mehr als einen Schritt - auch
  nicht, wenn der Bot eine Zeit lang offline war.
- Sobald ein Mitglied wieder XP sammelt, endet der Verfall. Bereits verlorene XP werden nicht zurückgegeben.
- Die XP fallen nie unter das konfigurierte „Niedrigstes Level". Dabei wird das angezeigte Level verwendet, die Option
  „Von Level 0 starten?" wird also berücksichtigt.
- Mitglieder mit einer der „Vom Verfall ausgenommenen Rollen" verlieren nie XP. Das Gleiche gilt für Mitglieder mit einer
  der „Rollen, die kein XP sammeln" aus deiner [Konfiguration](#configuration-config).
- [Levelbelohnungsrollen](#level-rewards) werden nach dem Verfall automatisch angepasst, sodass Mitglieder Rollen von
  Leveln verlieren, die sie nicht mehr haben.
- Mitglieder werden nicht benachrichtigt, wenn sie XP verlieren, und Mitglieder, die deinen Server verlassen haben,
  werden übersprungen.
- Mitglieder, deren XP mit einem [Administratorbefehl](#manage-levels) gesetzt wurden, die aber selbst nie XP gesammelt
  haben, sind erst betroffen, wenn sie zum ersten Mal XP sammeln.
- Mitglieder auf dem Maximallevel gelten als aktiv, wenn sie schreiben.
- Bestehende Mitglieder gelten ab dem Tag, an dem die Funktion auf deinem Server verfügbar wird, als aktiv. Das
  Aktivieren führt also nie dazu, dass alle auf einmal XP verlieren.

### Verwalten von Nutzer-XP und -Leveln auf deinem Server {#manage-levels}

- `/manage-levels reset-xp` setzt die XP eines Nutzers oder des ganzen Servers zurück. Der Befehl ist immer verfügbar.
- Ist die Option "Cheats" [in deiner Konfiguration](#configuration) aktiviert, kannst du mit `/manage-levels edit-level`
  das Level eines Nutzers erhöhen, senken oder festlegen. `/manage-levels edit-xp` macht dasselbe für XP. Wir empfehlen,
  die Option deaktiviert zu lassen, damit dein Level-System ohne Admin-Eingriffe fair bleibt.

Wer die Befehle nutzen darf, steht bei den [Administratorbefehlen](#commands-administrator).

Wir empfehlen, die Einmischung in das Level-System auf ein Minimum zu beschränken. Wenn Nutzer Diskrepanzen bei den
XP-Werten von
Administratoren feststellen, könnten sie deinen Server beschuldigen, manipuliert zu sein, und zu Servern wechseln, bei
denen sie dem Level-System vertrauen.
Aus diesem Grund empfehlen wir, dein Level-System so zu [konfigurieren](#configuration), dass reine Team-Kanäle
vom Leveln ausgeschlossen sind und die Cheats-Option deaktiviert bleibt, um zu verhindern, dass Administratoren dein
Level-System
(und damit das Vertrauen deiner Community) manipulieren.

## Befehle {#commands}

<SlashCommandExplanation />

### Nutzerbefehle {#commands-user}

Diese Befehle können von Nutzern auf deinem Server verwendet werden.

| Befehl                                    | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/profile `                               | Zeige dein Profil an, einschließlich deiner XP, Level, Rollenmultiplikatoren (falls vorhanden) sowie deiner heutigen Nachrichten- und Voice-Zeit.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `/profile [user:<Nutzer>]`                | Zeige das Profil eines Nutzers an, einschließlich seiner XP, Level, Rollenmultiplikatoren (falls vorhanden) sowie seiner heutigen Nachrichten- und Voice-Zeit.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `/leaderboard [sort-by:<levels\|xp>]`     | Zeige die Rangliste des Servers an, sortiert in Gruppen entweder nach XP oder Leveln, basierend auf entweder [deiner Konfiguration](#configuration) oder dem bereitgestellten `sort-by`-Parameter. Die Antwort ist ephemeral – nur der Nutzer, der den Befehl ausgeführt hat, sieht sie.                                                                                                                                                                                                                                                                                                                                                        |
| `/calculate-level level:<Integer>`        | _Opt-in. Nur verfügbar, wenn „/calculate-level-Befehl aktivieren" in der [Konfiguration](#configuration-config) aktiviert ist._ Zeigt die konfigurierte Levelformel, die für das angegebene Level erforderliche XP-Menge und die dafür benötigte Anzahl an Nachrichten (min/durchschn./max) an. Wenn [Voice-XP](#voice-xp) aktiviert sind, werden zusätzlich die benötigten Sprachkanal-Minuten ausgewiesen. Das eingegebene Level entspricht dem, was Nutzer in `/profile` sehen (berücksichtigt die Einstellung „Von Level 0 starten?"). Werte oberhalb des konfigurierten Maximallevels werden abgelehnt, wenn die Begrenzung aktiviert ist. |
| `View Level Profile` (Nutzer-Kontextmenü) | Zeigt das Level und die XP eines Nutzers an. Funktioniert wie `/profile user:<User>`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

### Administratorbefehle {#commands-administrator}

Standardmäßig sehen nur Mitglieder, die andere in den Timeout versetzen dürfen, den Befehl `/manage-levels`.
`/manage-levels reset-xp` ist immer verfügbar, `edit-xp` und `edit-level` brauchen die
[Konfigurationsoption](#configuration) "Cheats".

| Befehl                                                         | Beschreibung                                                                                                                                                                               |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/manage-levels reset-xp [confirm:<Boolean>]`                  | Setzt die XP auf dem gesamten Server zurück, wenn der `confirm`-Parameter übergeben wird.                                                                                                  |
| `/manage-levels reset-xp user:<Nutzer> [confirm:<Boolean>]`    | Setzt die XP eines Nutzers zurück, wenn der `confirm`-Parameter übergeben wird.                                                                                                            |
| `/manage-levels edit-level add user:<Nutzer> value:<Wert> `    | Fügt eine Anzahl von Leveln (`Wert`) zu den Leveln eines Nutzers hinzu.                                                                                                                    |
| `/manage-levels edit-level remove user:<Nutzer> value:<Wert> ` | Entfernt eine Anzahl von Leveln (`Wert`) von den Leveln eines Nutzers.                                                                                                                     |
| `/manage-levels edit-level set user:<Nutzer> value:<Wert> `    | Legt die Anzahl der Level (`Wert`) für einen Nutzer fest.                                                                                                                                  |
| `/manage-levels edit-xp add user:<Nutzer> value:<Wert>`        | Fügt eine Anzahl von XP (`Wert`) zu den XP eines Nutzers hinzu.                                                                                                                            |
| `/manage-levels edit-xp remove user:<Nutzer> value:<Wert>`     | Entfernt eine Anzahl von XP (`Wert`) von den XP eines Nutzers.                                                                                                                             |
| `/manage-levels edit-xp set user:<Nutzer> value:<Wert>`        | Legt die Anzahl der XP (`Wert`) fest, die ein Nutzer hat.                                                                                                                                  |
| `Set User XP` (Nutzer-Kontextmenü)                             | Legt die XP eines Nutzers fest. Öffnet ein Formular für den Wert. Funktioniert wie `/manage-levels edit-xp set`. Erfordert die Berechtigung „Administrator" und die Option „Cheats".       |
| `Set User Level` (Nutzer-Kontextmenü)                          | Legt das Level eines Nutzers fest. Öffnet ein Formular für den Wert. Funktioniert wie `/manage-levels edit-level set`. Erfordert die Berechtigung „Administrator" und die Option „Cheats". |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

Wie alle Module auf SCNX ermöglicht dir unser Levelmodul, sein Verhalten vollständig anzupassen. Um eine einfachere
Konfiguration zu ermöglichen,
haben wir die Konfiguration in mehrere Dateien aufgeteilt:

- [Hauptmodulkonfiguration](#configuration-config), wo du XP-Mengen, Levelkurven, Levelbelohnungen und vieles mehr
  konfigurieren kannst.
- [Nachrichtenkonfiguration](#configuration-strings), wo du Nachrichten und das Erscheinungsbild des Moduls anpassen
  kannst.
- [Zufällige Levelaufstiegsnachrichten](#configuration-random-levelup-messages), wo du Nachrichten hinzufügen kannst,
  die zufällig ausgewählt werden, wenn der Nutzer aufsteigt.
- [Ausgewählte Levelaufstiegsnachrichten](#configuration-special-levelup-messages), wo du die Levelaufstiegsnachricht
  für bestimmte Level überschreiben kannst.

### Modulkonfiguration {#configuration-config}

In dieser Konfigurationsdatei kannst du konfigurieren, wie viele XP Nutzer für das Senden von Nachrichten erhalten
sollen und wie sich dein
Level-System verhalten soll. Du
kannst [diese Datei in deinem Dashboard öffnen](https://scnx.app/de/glink?page=bot/configuration?file=levels|configs/config).

| Feld                                                | Beschreibung                                                                                                                                                                                                                                                                                                                                                           |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Für Nachrichten mindestens gegebenes XP             | Diese Menge an XP wird mindestens für jede gesendete Nachricht vergeben. Standard: 25.                                                                                                                                                                                                                                                                                 |
| Für Nachrichten maximal gegebenes XP                | Diese Menge an XP wird höchstens für jede gesendete Nachricht vergeben. Standard: 65.                                                                                                                                                                                                                                                                                  |
| Pro Sprachminute vergebenes XP                      | Wie viele XP Nutzer pro Minute erhalten, wenn sie sich mit anderen Mitgliedern in einem Sprachkanal befinden. Unterstützt Kommazahlen. Weitere Informationen im Abschnitt [XP für Sprachkanäle](#voice-xp).                                                                                                                                                            |
| Cooldown                                            | Wie viele Millisekunden vergehen müssen, bevor ein Nutzer für die nächste Nachricht wieder XP bekommt. So wird Spam nicht belohnt. Standard: 1500.                                                                                                                                                                                                                     |
| Art der Levelingkurve                               | Die Levelkurve, die für dein Level-System verwendet werden soll. Weitere Informationen im Abschnitt [Levelkurven](#level-curves).                                                                                                                                                                                                                                      |
| Eigene Levelformel (wenn aktiviert)                 | Deine eigene Levelformel. Weitere Informationen im Abschnitt [eigene Levelkurve](#custom-level-curve).                                                                                                                                                                                                                                                                 |
| Welche Level-Up-Nachrichten sollen gesendet werden? | Wenn dies auf "all" gesetzt ist, werden alle [Levelnachrichten](#level-up-messages) gesendet. Wenn du dies auf die Option "only-role-rewards" setzt, werden Levelaufstiegsnachrichten nur gesendet, wenn ein Levelaufstieg eine [Levelbelohnung](#level-rewards) beinhaltet. Wenn du dies auf "none" setzt, werden überhaupt keine Levelaufstiegsnachrichten gesendet. |
| Level-Up-Kanal                                      | Standardmäßig werden Levelaufstiegsnachrichten in den Kanal gesendet, in dem der Nutzer den Levelaufstieg erreicht hat. Hier kannst du stattdessen einen Kanal auswählen, in den Levelaufstiegsnachrichten gesendet werden sollen.                                                                                                                                     |
| Ranglisten-Sortierung                               | Standardmäßig enthält der Befehl [`/leaderboard`](#commands) Nutzer, die nach Leveln kategorisiert sind. Wenn dies unerwünscht ist, wähle die XP-Option, damit die Befehlsausgabe stattdessen nach XP sortiert wird.                                                                                                                                                   |
| Kanäle ohne XP                                      | Füge hier Kanäle oder Kategorien hinzu, die vom Leveln ausgeschlossen werden sollen. Nutzer können in diesen Kanälen oder Kategorien keine XP für gesendete Nachrichten verdienen.                                                                                                                                                                                     |
| Level-Belohnung-Rollen                              | Konfiguriere hier Levelbelohnungen für bestimmte Level. Erstes Feld: Level, Zweites Feld: Rolle. Weitere Informationen im Abschnitt [Levelbelohnungen](#level-rewards).                                                                                                                                                                                                |
| XP-Multiplikator Rollen                             | Ermöglicht es dir, Rollen zu konfigurieren, die einen höheren Multiplikationsfaktor als normal haben (Standardwert ist 1). Erfahre mehr im Abschnitt [Multiplikator-Kanäle und -Rollen](#multiplicators).                                                                                                                                                              |
| XP-Multiplikator Kanäle                             | Ermöglicht es dir, Kanäle zu konfigurieren, die einen höheren Multiplikationsfaktor als normal haben (Standardwert ist 1). Erfahre mehr im Abschnitt [Multiplikator-Kanäle und -Rollen](#multiplicators).                                                                                                                                                              |
| Nur die höchste Level-Rolle behalten                | Wenn aktiviert, werden alle vorherigen Levelrollen eines Nutzers entfernt, wenn er ein neues Level erreicht.                                                                                                                                                                                                                                                           |
| Level beim Verlassen zurücksetzen                   | Wenn aktiviert, werden alle Level und die XP eines Nutzers gelöscht, wenn er deinen Server verlässt.                                                                                                                                                                                                                                                                   |
| Zufällige Nachrichten                               | Wenn aktiviert, werden zufällige Levelnachrichten anstelle der standardmäßig konfigurierten Levelnachricht verwendet. Erfahre mehr im Abschnitt [Levelaufstiegsnachrichten](#level-up-messages).                                                                                                                                                                       |
| Live Ranglisten-Kanal                               | Wenn festgelegt, sendet der Bot eine [Live-Rangliste](#live-leaderboard) in diesen Kanal.                                                                                                                                                                                                                                                                              |
| Maximale Anzahl von Nutzern im Live Ranglistenkanal | Dies ist die maximale Anzahl der Nutzer, die im Live-Ranglisten-Kanal angezeigt werden. /leaderboard zeigt weiterhin die vollständige Rangliste an.<br/>Standard: 15, höchstens 25.                                                                                                                                                                                    |
| Von Level 0 starten?                                | Standardmäßig starten Nutzer mit Level 1. Wenn du diese Option aktivierst, starten alle Nutzer mit Level Null. Dies ist nur eine kosmetische Einstellung und kann daher rückwirkend angewendet werden. [Levelformeln](#level-curves) verwenden weiterhin das Level-System ab Eins beginnend, dies wird den Nutzern jedoch nicht angezeigt.                             |
| Benutzeranzeigemodus                                | Wie Nutzer in der Rangliste und in der Live-Rangliste angezeigt werden: "Erwähnung (Standard)", "Tag" (der Benutzername, bei großen Servern empfohlen) oder "Nickname".                                                                                                                                                                                                |
| Rollen, die kein XP sammeln                         | Rollen, die vom Leveln ausgeschlossen sind. Nutzer mit einer dieser Rollen erhalten keine XP für gesendete Nachrichten.                                                                                                                                                                                                                                                |
| Maximales Level aktivieren?                         | Wenn aktiviert, steigen Nutzer nach Erreichen des konfigurierten Maximallevels nicht mehr auf.                                                                                                                                                                                                                                                                         |
| Maximales Level                                     | _Nur sichtbar, wenn „Maximales Level aktivieren?" aktiviert ist._<br/>Das höchste Level, das ein Nutzer erreichen kann. Nutzer steigen nach Erreichen dieses Levels nicht mehr auf (können aber weiterhin XP erhalten). Standard: 200.                                                                                                                                 |
| /calculate-level-Befehl aktivieren                  | Wenn aktiviert, können Servermitglieder den Befehl [`/calculate-level`](#commands-user) verwenden, um basierend auf der konfigurierten Levelkurve und dem XP-pro-Nachricht-Bereich die für ein bestimmtes Level erforderlichen XP und die Anzahl an Nachrichten (sowie Voice-Minuten, sofern zutreffend) zu berechnen.                                                 |
| Cheats                                              | Um [Level und XP manuell zu verwalten](#manage-levels), aktiviere diese Option. Dies macht dein Level-System unfair, wenn es von Admins missbraucht wird.                                                                                                                                                                                                              |
| Inaktivitätsverfall aktivieren?                     | Wenn aktiviert, verlieren Mitglieder, die eine Weile kein XP gesammelt haben, langsam XP und Level. Level-Belohnungsrollen werden entsprechend angepasst. Bestehende Mitglieder gelten ab der Installation dieses Updates als aktiv. Mehr Informationen im Abschnitt [Inaktivitätsverfall](#inactivity-decay).                                                         |
| Schonfrist (Tage)                                   | _Nur sichtbar, wenn „Inaktivitätsverfall aktivieren?" aktiviert ist._<br/>Wie viele Tage ein Mitglied kein XP sammeln kann, bevor es beginnt, XP zu verlieren.                                                                                                                                                                                                         |
| Tage zwischen Verfallsschritten                     | _Nur sichtbar, wenn „Inaktivitätsverfall aktivieren?" aktiviert ist._<br/>Nach Ablauf der Schonfrist verlieren inaktive Mitglieder alle so viele Tage XP.                                                                                                                                                                                                              |
| Art des Verfalls                                    | _Nur sichtbar, wenn „Inaktivitätsverfall aktivieren?" aktiviert ist._<br/>Wie der folgende Betrag in jedem Verfallsschritt angewendet wird: „Prozent des aktuellen XP", „Fester XP-Betrag" oder „Anzahl an Leveln".                                                                                                                                                    |
| Verfallsbetrag                                      | _Nur sichtbar, wenn „Inaktivitätsverfall aktivieren?" aktiviert ist._<br/>Prozent, XP oder Anzahl an Leveln, die pro Verfallsschritt verloren gehen, abhängig von der Art des Verfalls.                                                                                                                                                                                |
| Niedrigstes Level                                   | _Nur sichtbar, wenn „Inaktivitätsverfall aktivieren?" aktiviert ist._<br/>Der Verfall setzt ein Mitglied nie unter dieses Level. Es wird das angezeigte Level verwendet, die Einstellung „Von Level 0 starten?" wird also berücksichtigt.                                                                                                                              |
| Vom Verfall ausgenommene Rollen                     | _Nur sichtbar, wenn „Inaktivitätsverfall aktivieren?" aktiviert ist._<br/>Mitglieder mit einer dieser Rollen verlieren nie XP durch Inaktivität.                                                                                                                                                                                                                       |

### Nachrichtenkonfiguration {#configuration-strings}

In dieser Konfigurationsdatei kannst du die Nachrichten dieses Moduls konfigurieren und andere Einstellungen zum
Erscheinungsbild des Moduls anpassen.
Du
kannst [diese Datei in deinem Dashboard öffnen](https://scnx.app/de/glink?page=bot/configuration?file=levels|configs/strings).

| Feld                                  | Beschreibung                                                                                                                                                                                                                                                                                                                |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nutzer nicht gefunden                 | Diese Nachricht wird gesendet, wenn jemand versucht, das Profil eines Nutzers zu überprüfen, der noch nie eine Nachricht gesendet hat und daher noch kein Profil besitzt.                                                                                                                                                   |
| Embed                                 | Diese Konfigurationsoption passt an, wie der Befehl [`/profile`](#commands) aussehen soll. Du kannst die Feldwerte der Einbettung, die Farbe der Einbettung und mehr ändern.                                                                                                                                                |
| Ranglisten-Embed                      | Diese Konfigurationsoption passt an, wie der Befehl [`/leaderboard`](#commands) aussehen soll. Du kannst die Feldwerte der Einbettung, die Farbe der Einbettung und mehr ändern.                                                                                                                                            |
| Levelaufstiegsnachricht               | Dies ist die [Levelaufstiegsnachricht](#level-up-messages), wenn ein Benutzer zu einem Level ohne Level-Rollenbelohnung aufsteigt. Bitte beachte, dass diese Einstellung nicht verwendet wird, wenn du "Zufällige Nachrichten" in der [Modulkonfiguration](#configuration-config) aktiviert hast.                           |
| Levelaufstiegsnachricht mit Belohnung | Dies ist die [Levelaufstiegsnachricht](#level-up-messages), wenn ein Benutzer zu einem Level mit einer Level-Rollenbelohnung aufsteigt, die der Benutzer erhält. Bitte beachte, dass diese Einstellung nicht verwendet wird, wenn du "Zufällige Nachrichten" in der [Modulkonfiguration](#configuration-config) aktivierst. |
| Live-Ranglisten-Embed                 | Diese Konfigurationsoption passt an, wie die [Live-Ranglisten-Einbettung](#live-leaderboard) für Benutzer erscheinen soll. Du kannst Einbettungswerte, die Farbe der Einbettung und mehr ändern.                                                                                                                            |
| Antwort des Live-Ranglisten-Knopfes   | Unter der [Live-Rangliste](#live-leaderboard) wird ein Knopf hinzugefügt, mit dem Benutzer ihr eigenes Level und ihre XP überprüfen können. Mit dieser Konfigurationsoption kannst du die Antwort des Bots anpassen, wenn der Knopf verwendet wird.                                                                         |

### Konfiguration für zufällige Levelaufstiegsnachrichten {#configuration-random-levelup-messages}

In dieser Konfigurationsdatei kannst du [Levelaufstiegsnachrichten](#level-up-messages) hinzufügen, von denen eine
zufällig ausgewählt wird,
wenn du die Konfiguration "Zufällige Nachrichten" in deiner [Modulkonfiguration](#configuration-config) aktiviert hast.
Jede
Konfigurationsoption stellt eine Nachricht dar, die zufällig ausgewählt werden kann. Du
kannst [diese Datei in deinem Dashboard öffnen](https://scnx.app/de/glink?page=bot/configuration?file=levels|configs/random-levelup-messages).

| Feld      | Beschreibung                                                                                                                                                                                                                                                                                                                                                                             |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Typ       | Hiermit wird konfiguriert, wann diese Nachricht zufällig ausgewählt werden kann. Wenn auf `normal` gesetzt, kann sie für Levelaufstiege ohne Rollenbelohnungen verwendet werden, die mit dem Level verbunden sind. Wenn auf `with-reward` gesetzt, wird die Nachricht nur verwendet, wenn ein Level eine Rollenbelohnung hat (dies erlaubt auch die Verwendung des `%role%`-Parameters). |
| Nachricht | Diese Nachricht wird verwendet, wenn dieses Konfigurationsobjekt zufällig ausgewählt wurde.                                                                                                                                                                                                                                                                                              |

### Konfiguration für ausgewählte Levelaufstiegsnachrichten {#configuration-special-levelup-messages}

In dieser Konfigurationsdatei kannst du die [Levelaufstiegsnachrichten](#level-up-messages) für bestimmte Level
überschreiben. Du
kannst [diese Datei in deinem Dashboard öffnen](https://scnx.app/de/glink?page=bot/configuration?file=levels|configs/special-levelup-messages).

| Feld      | Beschreibung                                                               |
| --------- | -------------------------------------------------------------------------- |
| Level     | Level, für das die Nachricht überschrieben werden soll.                    |
| Nachricht | Diese Nachricht wird gesendet, wenn das konfigurierte Level erreicht wird. |

## Fehlerbehebung {#troubleshooting}

<details>
<summary>Meine Benutzer steigen zu langsam / zu schnell auf.</summary>

Wie viele XP Benutzer erhalten, hängt von der [Konfiguration](#configuration) ab, und an welchen Punkten sie aufsteigen,
kann mit einer [Levelkurve](#level-curves) angepasst werden. Bitte passe diese Optionen an deine Bedürfnisse an. Nach
dem Ändern einer
Levelkurve steigen Benutzer anfangs möglicherweise schneller / langsamer auf – um dies zu beheben,
erwäge, [dein Levelsystem zurückzusetzen](#manage-levels).

</details>

<details>
<summary>Levelaufstiegsnachrichten werden nicht gesendet.</summary>

Um Levelaufstiegsnachrichten zu senden, benötigt der Bot die Berechtigung "Nachrichten senden" in dem Kanal, in den die
Levelaufstiegsnachricht gesendet werden soll.
In den meisten Fällen benötigt der Bot diese Berechtigung für jeden Kanal, in dem XP gewährt werden (es sei denn,
du [konfigurierst](#configuration) einen separaten Levelaufstiegskanal). Wenn du [Levelbelohnungen](#level-rewards)
verwendest,
benötigt der Bot auch die Berechtigung "Rollen verwalten" und die höchste Rolle des Bots sollte über der Rolle liegen,
die der Bot
als Belohnung zuweisen soll.

</details>

<details>
<summary>Meine Benutzer erhalten keine XP.</summary>

Um Benutzern XP für die Anwesenheit in einem Sprachkanal und für das Senden von Nachrichten zu geben, stelle sicher,
dass der Bot die Berechtigungen "Kanal anzeigen",
"Nachrichtenverlauf lesen" und "Mit Sprachkanal verbinden" auf jedem Kanal hat, für den XP vergeben werden sollen.
Andernfalls können keine
XP vergeben werden, da der Bot die Nachricht / den Sprachkanal nicht sehen kann.

</details>

<details>
<summary>Meine Live-Rangliste wird nicht korrekt gesendet oder aktualisert.</summary>

Die [Live-Rangliste](#live-leaderboard) kann nur gesendet werden, wenn der Bot die Berechtigungen "Kanal anzeigen", "
Nachrichtenverlauf anzeigen"
und "Nachrichten senden" im konfigurierten Ranglistenkanal hat. Stelle außerdem sicher, dass die Nachricht nicht mehr als 1024 Zeichen lang ist - setze ansonsten den Wert "Maximale Anzahl von Nutzern im Live Ranglistenkanal" in der [Konfiguration](#configuration) auf einen niedrigeren Wert.

</details>

<details>
<summary>Mitglieder verlieren keine XP.</summary>

Stelle sicher, dass „Inaktivitätsverfall aktivieren?" in der [Konfiguration](#configuration-config) eingeschaltet ist.
Der Verfall beginnt erst, nachdem die Schonfrist ohne gesammelte XP des Mitglieds abgelaufen ist, und pro Intervall wird
nur ein Schritt angewendet - es kann also eine Weile dauern, bis der erste Verlust eintritt. Mitglieder mit einer „Vom
Verfall ausgenommenen Rolle" oder „Rollen, die kein XP sammeln", Mitglieder, die das „Niedrigstes Level" erreicht haben, und
Mitglieder, die deinen Server verlassen haben, sind nie betroffen. Mehr dazu im Abschnitt
[Inaktivitätsverfall](#inactivity-decay).

</details>

## Warum bekommen Mitglieder im Sprachkanal kein XP? {#no-voice-xp}

Sprach-XP sammelt ein Mitglied nur, solange alles davon zutrifft:

- Mindestens eine weitere Person, kein Bot, ist im selben Kanal.
- Das Mitglied ist weder stummgeschaltet noch taub geschaltet.
- Der Kanal ist kein Stage-Kanal und steht nicht in "Kanäle ohne XP".
- Das Mitglied hat keine der "Rollen, die kein XP sammeln".
- "Pro Sprachminute vergebenes XP" ist größer als `0`.

Das XP wird alle 15 Minuten und beim Verlassen des Kanals gutgeschrieben, es erscheint also nicht sofort.

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jeden Benutzer gespeichert, der mindestens eine berechtigte Nachricht auf deinem Server
gesendet hat:

- Die eindeutige Discord-Benutzer-ID des Mitglieds, das die Nachricht gesendet hat.
- Die Anzahl der XP, die der Benutzer hat.
- Die Anzahl der berechtigten Nachrichten, die der Benutzer gesendet hat.
- Das aktuelle Level des Benutzers.
- Metadaten zum Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung).

Du kannst die Daten eines Benutzers mit dem Befehl [`/manage-levels reset-xp`](#manage-levels) und dem `user`-Parameter
löschen. Um alle Daten aller Benutzer zu löschen, verwende den Befehl ohne den `user`-Parameter.
Alternativ kannst du, um alle von diesem Modul gespeicherten Daten zu entfernen,
auch [die Moduldatenbank bereinigen](/docs/custom-bot/additional-features#reset-module-database).
