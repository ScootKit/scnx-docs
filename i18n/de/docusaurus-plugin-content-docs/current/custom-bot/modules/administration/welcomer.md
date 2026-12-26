---
title: "Willkommen und Boosts: Nachrichten und Rollen"
sidebar_label: "Willkommen und Boosts"
description: "Alle Einstellungen des Moduls Willkommen und Boosts: Nachrichten zu Beitritt, Boost und Verlassen, Beitritts- und Boost-Rollen, Kanäle und Fehlerbehebung."
---

# Willkommen und Boosts

Einfaches Modul, um neuen Nutzern "Hi" zu sagen, ihnen Rollen zu geben und um sich bei Nutzern, die deinen Server boosten, zu bedanken.

<ModuleOverview moduleName="welcomer" />

## Wofür ist das gut? {#use-case}

Neue Mitglieder sollen sich gesehen fühlen und Grundzugang bekommen, ohne dass jemand etwas tun muss: eine Begrüßung in `#willkommen` und die Rolle `Mitglied`.

## Funktionen {#features}

- Heiße neue Nutzer mit eigenen Nachrichten (und dynamischen Bildern) willkommen.
- Verabschiede Nutzer, die deinen Server verlassen.
- Bedanke dich bei Nutzern mit eigenen Nachrichten, die deinen Server geboostet haben und erpresse sie emotional, indem du ihnen eine Nachricht sendest, wenn sie deinen Server entboosten.
- Füge unbegrenzt viele Nachrichten zum Beitritt, Boost oder Verlassen in verschiedenen Kanälen hinzu.
- Gebe neuen Nutzern und Boostern automatisch Rollen.
- Lasse den Bot zufällige Nachrichten nutzen, um ein wenig Abwechslung in deine Willkommens-, Verlassens-, Boost- und Entboost-Nachrichten zu bekommen.
- Lösche automatisch Willkommens-Nachrichten von Nutzern, die deinen Server innerhalb von 7 Tagen wieder verlassen.
- Füge einen Button unter Willkommens-Nachrichten hinzu, der es deinen bestehenden Nutzern erlaubt, Mitglieder willkommen zu heißen.

## Einrichtung {#setup}

### Willkommens-Nachricht einrichten {#setup-welcome-messages}

Willkommens-Nachrichten werden jedes mal gesendet, wenn ein neuer Nutzer deinen Server betritt. Du kannst einen Willkommens-Knopf hinzufügen, welcher es bestehenden Nutzern erlaubt, den neuen Nutzer willkommen zu heißen. Zusätzlich wird, falls [aktiviert](#configuration-config), die Nachricht gelöscht, wenn der Nutzer den Server innerhalb von 7 Tagen wieder verlässt.

1. Erstelle oder wähle einen deiner Kanäle, in welchen der Bot deine Nachricht schicken soll, wenn ein Nutzer beitritt. Der Bot benötigt
   die Rechte "Kanal anzeigen" ("View channel"), "Nachrichten senden" ("Send messages") und "Nachrichtenverlauf anzeigen" ("View message history") in diesem Kanal.
2. Füge den Kanal zur
   [Kanal-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels) hinzu, indem du als Kanal-Typ "join" nutzt und
   das Element [konfigurierst](#configuration-channels).
3. Konfiguriere die Nachricht:
   - Wenn du zufällige Nachrichten verwenden willst, aktiviere die Option "Zufällige Nachrichten?", öffne die
     [Zufällige Nachrichten](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Frandom-messages)-
     Konfigurationsdatei und [konfiguriere](#configuration-random-messages) die zufälligen Nachrichten mit dem Nachrichten-Typ
     "join".
   - Wenn du jedes mal die gleiche Nachricht senden willst, nutze die
     [Kanal-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels), um die
     [Nachricht zu konfigurieren](#configuration-channels).

### Boost / Unboost Nachrichten einrichten {#setup-boost-messages}

Boost-Nachrichten werden gesendet, wenn ein Nutzer deinen Server _das erste mal_ boostet und die Unboost-Nachricht wird gesendet, wenn ein Nutzer _alle seine Boosts_ von deinem Server entfernt hat. Aufgrund [Einschränkungen in Discords API](https://github.com/discord/discord-api-docs/discussions/3228#discussioncomment-1717560) werden diese Nachrichten nicht gesendet, wenn ein Nutzer die Anzahl seiner Boosts auf deinem Server erhöht oder verringert.

1. Erstelle oder wähle einen deiner Kanäle, in welchen der Bot eine Nachricht schreiben soll, wenn ein Nutzer deinen Server boostet. Der Bot benötigt
   die Rechte "Kanal anzeigen" ("View channel"), "Nachrichten senden" ("Send messages") und "Nachrichtenverlauf anzeigen" ("View message history") in diesem Kanal.
2. Füge den Kanal zur
   [Kanal-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels) hinzu, indem du
   den Kanal-Typ "boost" oder "unboost" benutzt
   und das Element [konfigurierst](#configuration-channels).
3. Konfiguriere die Nachricht:
   - Wenn du zufällige Nachrichten verwenden willst, aktiviere die "Zufällige Nachrichten?"-Option, öffne
     die [Zufällige Nachrichten](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Frandom-messages)-Konfigurationsdatei
     und [konfiguriere](#configuration-random-messages) die zufälligen Nachrichten mit dem Nachrichten-Typ
     "boost" oder "unboost".
   - Wenn du jedes mal die gleiche Nachricht senden willst, nutze
     die [Kanal-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels), um die
     [Nachricht zu konfigurieren](#configuration-channels).

### Verlassens-Nachrichten einrichten {#setup-leave-messages}

Verlassens-Nachrichten werden gesendet, wenn ein Nutzer deinen Server verlässt. Soll jeder Abschied gemeldet werden, auch von Mitgliedern, die innerhalb von sieben Tagen wieder gehen, schalte **Delete welcome message** aus.

1. Erstelle oder wähle einen deiner Kanäle, in welchen der Bot deine Nachricht schicken soll, wenn ein Nutzer deinen Server verlässt. Der Bot benötigt
   die Rechte "Kanal anzeigen" ("View channel"), "Nachrichten senden" ("Send messages") und "Nachrichtenverlauf anzeigen" ("View message history") auf diesen Kanal.
2. Füge den Kanal zur
   [Kanal-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels) hinzu, indem du als Kanal-Typ "leave" nutzt und
   das Element [konfigurierst](#configuration-channels).
3. Konfiguriere die Nachricht:
   - Wenn du zufällige Nachrichten verwenden willst, aktiviere die Option "Zufällige Nachrichten?", öffne die
     [Zufällige Nachrichten](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Frandom-messages)-
     Konfigurationsdatei und [konfiguriere](#configuration-random-messages) die zufälligen Nachrichten mit dem Nachrichten-Typ
     "leave".
   - Wenn du jedes mal die gleiche Nachricht senden willst, nutze
     die [Kanal-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels),
     um die [Nachricht zu konfigurieren](#configuration-channels).

### Beitritts- und Boost-Rollen einrichten {#setup-join-roles}

:::caution
Momentan werden Beitritts-Rollen Rollen, die sich Nutzer selbst über
Discords Einführung gegeben haben, überschrieben oder entfernt.
Dieser Fehler ist bekannt und wird bearbeitet.
:::

1. Öffne die [Modul-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fconfig).
2. Wähle die gewünschten Rollen in dem [jeweiligen Konfigurationsfeld](#configuration-config).
3. Achte darauf, dass dein Bot die Berechtigung "Rollen verwalten" ("Manage Roles") hat und seine eigene Rolle über den Rollen steht, die er vergeben soll.

Die Boost-Rollen laufen zusammen mit den Boost-Nachrichten: Lege in der Kanal-Konfiguration ein `boost`-Element an, damit die Rollen vergeben werden, und ein `unboost`-Element, damit sie wieder entfernt werden.

### Beitritts-Rollen als Basis-Rollen behandeln {#base-roles}

Wenn du **Beitritts-Rollen als Basis-Rollen behandeln (automatisch wiederherstellen)** in der Hauptkonfiguration des Welcomers aktivierst, behandelt der Bot jede unter "Rollen bei Beitritt vergeben" eingetragene Rolle als harte Garantie - jedes reguläre Mitglied wird im Besitz dieser Rollen gehalten.

Wenn aktiviert, setzt der Bot dies auf vier Wegen durch:

1. **Sofortiges erneutes Vergeben bei manueller Entfernung.** Entfernt ein Moderator oder Admin eine der Beitritts-Rollen von einem Mitglied, fügt der Bot sie innerhalb von ~2 Sekunden wieder hinzu. Das heißt, du kannst keine Beitritts-Rolle einzeln entziehen, solange diese Option aktiv ist - schalte sie vorher aus, falls nötig.
2. **Vergabe nach Aufhebung eines Halte-Zustands.** Wenn ein Mitglied aus Quarantäne, Join Gate oder Anti-Join-Raid entlassen wird, vergibt der Bot sofort alle fehlenden Beitritts-Rollen.
3. **Vergabe nach Abschluss der Mitgliedschafts-Prüfung.** Schließt ein wartendes Mitglied Discords Mitgliedschafts-Prüfung ab, erhält es die Beitritts-Rollen (das passiert bereits ohne die Option; sie bleibt mit der Option korrekt aktiviert).
4. **Täglicher Abgleich.** Täglich um 03:00 UTC iteriert der Bot über jedes gecachte Server-Mitglied und vergibt fehlende Beitritts-Rollen an reguläre Mitglieder. Ein initialer Abgleich läuft außerdem ~60 Sekunden nach dem Bot-Start - dies stellt Rollen wieder her, die während Ausfallzeiten verloren gegangen sind (z. B. wenn Nutzer die Mitgliedschafts-Prüfung abgeschlossen haben, während der Bot offline war).

**Mitglieder, die durch diese Funktion niemals Beitritts-Rollen erhalten:**

- Bots
- Mitglieder, die aktuell die Quarantäne-Rolle der Moderation tragen
- Mitglieder mit einer laufenden Quarantäne, auch wenn sie den Server verlassen haben und wieder beigetreten sind
- Mitglieder, die die Join-Gate-Halte-Rolle tragen (wenn Join Gate die Aktion "Rolle vergeben" nutzt)
- Mitglieder, die die Anti-Join-Raid-Halte-Rolle tragen (wenn Anti-Join-Raid die Aktion "Rolle vergeben" nutzt)
- Wartende Nutzer, die die Mitgliedschafts-Prüfung noch nicht abgeschlossen haben (es sei denn, "Rollen sofort vergeben" ist ebenfalls aktiviert)

**Moderation geht vor.** Entfernt der Bot selbst eine Beitrittsrolle im Rahmen einer Moderationsaktion (Quarantäne, Join Gate, Anti-Join-Raid), vergibt er sie nicht erneut.

Der tägliche Abgleich prüft nur Mitglieder, die der Bot bereits kennt, und ändert nur etwas, wenn wirklich eine Rolle fehlt. Auch auf großen Servern ist das unbedenklich.

## Nutzung {#usage}

Nach dem [Einrichten](#setup) des Moduls werden Nachrichten automatisch jedes mal gesendet, wenn die jeweilige Aktion ausgelöst wird.

Um Nutzern zu erlauben, einen Willkommens-Knopf zu benutzen, [aktiviere diese Funktion](#configuration-config) einfach in deiner Konfiguration.
Neue Beitrittsnachrichten bekommen dann einen Knopf mit deinem Text. Drückt ein anderes Mitglied darauf, verschwindet der Knopf (jedes neue Mitglied wird also einmal begrüßt) und die [eingestellte Willkommens-Knopf-Nachricht](#configuration-channels) wird in den gewählten Kanal gesendet. Das neue Mitglied selbst kann den Knopf nicht drücken.

## Befehle {#commands}

| Befehl                 | Typ                  | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Assign Join Roles`    | Nutzer-Kontextbefehl | Weist dem ausgewählten Mitglied die konfigurierten Beitrittsrollen zu, die ihm fehlen. Tut nichts bei Bots und bei zurückgehaltenen Mitgliedern: in Quarantäne, mit einer Rolle aus Join Gate oder Anti-Join-Raid oder, wenn **Rollen sofort geben statt Regelbestätigung abzuwarten?** aus ist, noch vor der Regelbestätigung von Discord. Eine offene Verifikation des Moderationsmoduls zählt nicht. Erfordert die Berechtigung **Rollen verwalten**. |
| `Check Welcome Status` | Nutzer-Kontextbefehl | Zeigt den Willkommens- und Beitrittsrollen-Status des ausgewählten Mitglieds an (nur für dich sichtbar). Erfordert die Berechtigung **Server verwalten**.                                                                                                                                                                                                                                                                                                |
| `Restore Base Roles`   | Nutzer-Kontextbefehl | Gibt dem ausgewählten Mitglied fehlende Beitrittsrollen zurück, wie die automatische [Basisrollen](#base-roles)-Funktion. Funktioniert nur, wenn **Beitrittsrollen als Basisrollen behandeln** aktiviert ist. Erfordert die Berechtigung **Rollen verwalten**.                                                                                                                                                                                           |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

Dieses Modul ist in mehrere Konfigurationsdateien unterteilt. Du kannst diese weiter unten finden.

### Kanäle {#configuration-channels}

In dieser Konfigurationsdatei kannst du die Kanäle einrichten und konfigurieren, in denen das Modul funktionieren soll. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fchannels).

:::info
Diese Konfigurationsdatei nutzt "Config-Elemente". Ein Config-Element repräsentiert einen Kanal, in den Nachrichten geschickt werden sollen, wenn eine Aktion ausgelöst wird. Du kannst einen Kanal mehrmals hinzufügen, das ist vor allem notwendig wenn du verschiedene Event-Typen in den selben Kanal senden willst.
:::

Jeder Kanal hat die folgenden Konfigurationsoptionen:

| Feld                                                             | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kanal                                                            | Das ist der Kanal, in welchen die Nachricht gesendet wird.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Kanal-Typ                                                        | Abhängig von diesem Wert wird das Config-Element die Konfiguration für ein bestimmten Event-Typ widerspiegeln (siehe [Einrichtung](#setup). Die folgenden Optionen sind verfügbar: <ul><li><code>join</code>: Dieses Config-Element wird angewandt, wenn ein neues Mitglied deinem Server beitritt.</li><li><code>leave</code>: Dieses Config-Element wird angewandt, wenn ein Mitglied deinen Server verlässt.</li><li><code>boost</code>: Dieses Config-Element wird angewandt, wenn ein Mitglied deinen Server zum ersten Mal boostet.</li><li><code>unboost</code>: Dieses Config-Element wird angewandt, wenn ein Mitglied seinen letzten Boost von deinem Server entfernt.</li></ul> |
| Zufällige Nachrichten?                                           | Wenn diese Option aktiviert ist, wird der Wert "Nachricht" _NICHT_ genutzt. Stattdessen wird eine der [zufälligen Nachrichten](#configuration-random-messages) mit dem selben Kanal-Typ gesendet.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Nachricht                                                        | Das ist die in den Kanal gesendete Nachricht, wenn "Zufällige Nachrichten?" nicht aktiviert ist. Diese Option [unterstützt dynamische Bildgeneration](https://scootk.it/imgen), um deine Nachrichten noch schöner zu machen✨.                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Willkommens-Knopf                                                | _Diese Option ist nur verfügbar, wenn "Kanal-Typ" auf "join" gesetzt ist_<br/>Wenn aktiviert wird unter jede Nachricht ein Knopf angehangen. Ein anderes Mitglied kann diesen Knopf drücken, worauf die konfigurierte Nachricht gesendet wird.                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Willkommens-Knopf-Inhalt                                         | _Nur sichtbar, wenn "Willkommens-Knopf" aktiviert ist._<br/>Das ist der Inhalt des unter die Nachricht angehängten Knopfs. Dieser Wert muss kürzer als 100 Zeichen sein.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Kanal, in welchen der Willkommensknopf die Nachricht senden soll | _Nur sichtbar, wenn "Willkommens-Knopf" aktiviert ist._<br/>Das ist der Kanal, in den die Willkommens-Knopf-Nachricht gesendet wird, wenn ein anderes Mitglied den Willkommens-Knopf drückt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Willkommens-Knopf-Nachricht                                      | _Nur sichtbar, wenn "Willkommens-Knopf" aktiviert ist._<br/>Das ist die in den konfigurierten Kanal gesendete Nachricht, wenn ein anderes Mitglied den Willkommens-Knopf drückt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

### Modul-Konfiguration {#configuration-config}

Diese Konfigurationsdatei erlaubt es dir, [Willkommen- und Boost-Rollen einzurichten](#setup-join-roles) und andere grundlegende Funktionen dieses Moduls zu konfigurieren. Öffne sie
in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=welcomer%7Cconfigs%2Fconfig).

| Feld                                                                       | Beschreibung                                                                                                                                                            |
| -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nutzer Rollen beim Beitreten geben                                         | Rollen, die neue Mitglieder bekommen. Gilt nicht rückwirkend, nutze dafür das [Massrole-Modul](/docs/custom-bot/modules/tools/massrole).                                |
| Rollen sofort geben statt Regelbestätigung abzuwarten?                     | Standardmäßig an. Ausgeschaltet gibt es die Beitrittsrollen erst, wenn das Mitglied die Regeln deines Servers akzeptiert hat.                                           |
| Beitrittsrollen als Basisrollen behandeln (automatische Wiederherstellung) | Standardmäßig aus. Sorgt dafür, dass jedes reguläre Mitglied die Beitrittsrollen behält. Siehe [Beitritts-Rollen als Basis-Rollen behandeln](#base-roles).              |
| Bots ignorieren?                                                           | Standardmäßig an. Bots, die beitreten oder gehen, bekommen keine Nachrichten und keine Beitrittsrollen.                                                                 |
| Zusätzliche Rollen beim Boost geben                                        | Rollen zusätzlich zur Booster-Rolle von Discord. Sie werden entfernt, wenn alle Boosts weg sind. Braucht die [Kanal-Elemente](#setup-join-roles) `boost` und `unboost`. |
| Willkommensnachricht löschen                                               | Standardmäßig an. Löscht die Willkommensnachricht, wenn das Mitglied innerhalb von sieben Tagen nach dem Beitritt wieder geht.                                          |
| PN beim Beitreten schicken? (von Nutzern oft als Spam empfunden)           | Standardmäßig aus. Schickt neuen Mitgliedern eine Direktnachricht. Wer Direktnachrichten gesperrt hat, bekommt sie nicht.                                               |
| Beitritt PN Nachricht                                                      | _Nur sichtbar, wenn die PN aktiviert ist._ Die Nachricht an neue Mitglieder.                                                                                            |

## Platzhalter {#placeholders}

Nachrichten zu Beitritt, Verlassen, Boost, Unboost und die Direktnachricht können diese Platzhalter nutzen:

| Platzhalter                 | Wird ersetzt durch                   |
| --------------------------- | ------------------------------------ |
| `%mention%`                 | Erwähnung des Mitglieds              |
| `%tag%`                     | Nutzername des Mitglieds             |
| `%memberProfilePictureUrl%` | URL des Profilbilds                  |
| `%memberProfileBannerUrl%`  | URL des Profilbanners                |
| `%createdAt%`               | Wann das Konto erstellt wurde        |
| `%joinedAt%`                | Wann das Mitglied beigetreten ist    |
| `%servername%`              | Name deines Servers                  |
| `%guildUserCount%`          | Anzahl der Mitglieder inklusive Bots |
| `%guildMemberCount%`        | Anzahl der Mitglieder ohne Bots      |
| `%boostCount%`              | Anzahl der Boosts                    |
| `%guildLevel%`              | Boost-Level deines Servers           |

Die Willkommens-Knopf-Nachricht hat eigene Platzhalter: `%userMention%`, `%userTag%`, `%userAvatarURL%` für das neue Mitglied und `%clickUserMention%`, `%clickUserTag%`, `%clickUserAvatarURL%` für das Mitglied, das den Knopf gedrückt hat.

### Zufällige Nachrichten {#configuration-random-messages}

Diese Konfigurationsdatei wird genutzt, wenn ein [konfigurierter Kanal](#configuration-channels) die "Zufällige Nachrichten?"-
Option nutzt. In diesem Fall wird der Bot zufällig eine der in dieser Datei konfigurierten Nachrichten des selben Kanal-Typs auswählen.

:::info
Diese Konfigurationsdatei nutzt "Config-Elemente". Ein Config-Element repräsentiert eine Nachricht mit einem bestimmten Typ. Wenn [ein Kanal](#configuration-channels) die "Zufällige Nachrichten?" Option nutzt, wird eine zufällige Nachricht des selben Typs ausgewählt.

:::

| Feld          | Beschreibung                                                                                                                                                                                                                     |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nachricht-Typ | _Schau dir dazu "Kanal-Typ" in der [Kanal-Konfiguration](#configuration-channels) an._                                                                                                                                           |
| Nachricht     | Das ist die Nachricht, die versendet wird, wenn dieses Nachrichtenobjekt zufällig ausgewählt wird. Diese Option [unterstützt dynamische Bildgeneration](https://scootk.it/imgen), um deine Nachrichten noch schöner zu machen✨. |

## Beispiel-Einrichtung {#example}

Eine Begrüßung mit Rolle:

| Einstellung                                            | Wert          |
| ------------------------------------------------------ | ------------- |
| Kanal                                                  | `#willkommen` |
| Kanal-Typ                                              | `join`        |
| Willkommens-Knopf (nur wenn "Channel-Type" = "join")   | Aktiviert     |
| Nutzer Rollen beim Beitreten geben                     | `Mitglied`    |
| Rollen sofort geben statt Regelbestätigung abzuwarten? | Deaktiviert   |

Die Rollen unter **Nutzer Rollen beim Beitreten geben** werden auch vergeben, während die Verifikation der [Moderation](/de/docs/custom-bot/modules/moderation/#verification) noch offen ist. Nutzt du die Verifikation, trage Mitgliederrollen dort unter **Rolle für Nutzer mit bestandener Verifikation** ein, nicht bei den Beitrittsrollen.

## Was kann das Modul nicht? {#limits}

- Alle bekommen dieselben Beitrittsrollen. Nach Einladung oder Antworten unterscheiden kann es nicht.
- Vor Raids schützt es nicht. Das übernehmen [Join Gate](/de/docs/custom-bot/modules/moderation/#join-gate) und [Anti-Join-Raid](/de/docs/custom-bot/modules/moderation/#anti-join-raid).

## Fehlerbehebung {#troubleshooting}

Fehler in diesem Modul sind bekanntermaßen schwierig zu beheben, da es hochflexible und anpassbar ist und dies eine komplizierte Konfigurationsstruktur mit sich bringt.
Wenn keiner der Schritte hierunter hilft (bitte probiere das zuerst!), kannst du jederzeit unsere
freundlichen Teammitglieder über [scnx.app/de/help](https://scnx.app/de/help) kontaktieren.

<details>
   <summary>Eine Nachricht wird nicht gesendet oder der Inhalt der Nachricht ist "Message not found".</summary>
   <ul>
      <li>Stelle sicher, dass der Bot die Berechtigungen "Kanal anzeigen" ("View channel"), "Nachrichten senden" ("Send messages") und "Nachrichtenverlauf anzeigen" ("View message history") im konfigurierten Kanal besitzt.</li>
      <li>Stelle sicher, dass ein <a href="#configuration-channels">Kanal-Element</a> mit dem richtigen Kanal und Event-Typ eingerichtet ist.</li>
      <li>Wenn du zufällige Nachrichten nutzt: Stelle sicher, dass mindestens eine <a href="#configuration-random-messages">zufällige Nachricht</a> für diesen Event-Typ konfiguriert ist. Die Nachricht in der <a href="#configuration-channels">Kanal-Konfiguration</a> wird ignoriert.</li>
      <li>Wenn du zufällige Nachrichten nicht nutzt: Stelle sicher, dass du eine gültige Nachricht in der <a href="#configuration-channels">Kanal-Konfiguration</a> konfiguriert hast.</li>
   </ul>
</details>

<details>
   <summary>Ich habe Probleme mit einem dynamischen Bild.</summary>

Bitte schaue dir, wie im Fehlerbild angezeigt, <a href="https://scootk.it/imgen">scootk.it/imgen</a> an.

</details>

<details>
   <summary>Es wird keine Nachricht gesendet, wenn ein Mitglied meinen Server ein weiteres Mal boostet.</summary>

Das liegt an einer <a href="https://github.com/discord/discord-api-docs/discussions/3228#discussioncomment-1717560">Discord API Limitation</a>. Wir können daran nichts ändern.

</details>

## Gespeicherte Daten {#data-usage}

Die folgenden Daten werden über jede konfigurierte Willkommensnachricht jedes mal gespeichert, wenn ein Mitglied deinem Server beitritt:

- Eine eindeutige ID, die den Datenbankeintrag identifiziert
- Die einzigartige Discord Nutzer-ID des Nutzers, der deinem Server beigetreten ist und die Willkommens-Nachricht ausgelöst hat
- Die einzigartige Discord Nachrichten-ID der Willkommens-Nachricht, die vom Bot gesendet wurde
- Die einzigartige Discord Kanal-ID des Kanals, in welchen der Bot die Willkommens-Nachricht geschrieben hat
- Der genaue Zeitpunkt, wann der Nutzer deinem Server beigetreten ist
- Metadaten zum Eintrag (Datum der Erstellung und letzten Aktualisierung)

Diese Daten werden genutzt, um gesendete Willkommensnachrichten wieder zu löschen, wenn ein Nutzer den Server innerhalb von sieben Tagen nach dem Beitreten wieder verlässt (falls [aktiviert](#configuration-config)). Es gibt keinen Weg, den Bot davon abzuhalten, diese Daten zu speichern (falls die Funktion im Nachhinein aktiviert wird),
aber die Daten werden nicht genutzt, bis die Funktion aktiviert ist.

Um alle Daten zu löschen, [lösche die Moduldatenbank](/docs/custom-bot/additional-features#reset-module-database).

## Anwendungsbeispiel {#use-cases}

- [Neue Mitglieder: Begrüßung, Verifikation und Rollen](/de/docs/use-cases/member-onboarding)
