---
title: "Discord temporäre Voice-Channels: Join-to-Create einrichten"
sidebar_label: "Temporäre Kanäle"
description: "Join-to-Create auf Discord: Mitglieder bekommen eigene temporäre Sprachkanäle, stellen sie privat und laden ein. Leere Kanäle werden gelöscht oder archiviert."
---

# Temporäre Kanäle

Temporäre Kanäle sind Join-to-Create-Sprachkanäle: Ein Mitglied betritt einen bestimmten Sprachkanal, der Bot erstellt ihm einen eigenen, verschiebt es dorthin und entfernt den Kanal wieder, sobald er leer ist.

<ModuleOverview moduleName="temp-channels" />

## Beispiel: Join-to-Create für einen Gaming-Server {#example}

| Einstellung                            | Wert                  | Wirkung                                                          |
| -------------------------------------- | --------------------- | ---------------------------------------------------------------- |
| Kanal                                  | ➕ Kanal erstellen    | Wer beitritt, bekommt einen Kanal.                               |
| Kategorie                              | Voice-Lounge          | Neue Kanäle erscheinen dort und übernehmen ihre Rechte.          |
| Kanalname                              | `Raum von %nickname%` | Zum Beispiel "Raum von Alex".                                    |
| Löschverzögerung                       | `10`                  | Ein leerer Kanal verschwindet nach 10 Sekunden.                  |
| Kanalmodus ändern erlauben             | an                    | Besitzer können den Kanal privat stellen und Freunde hinzufügen. |
| Umgehungsrollen für den privaten Modus | @Moderator            | Dein Team sieht auch private Kanäle und kann beitreten.          |
| Einstellungskanal                      | #kanal-einstellungen  | Besitzer verwalten ihren Kanal per Knopf.                        |

## Was geht mit temporären Kanälen nicht? {#limits}

- **Mehrere Erstell-Kanäle.** Es gibt eine Einstellung "Kanal", also genau einen Join-to-Create-Kanal mit einer Kategorie und einem Namensformat.
- **Mehr als ein Kanal pro Mitglied.** Wer erneut beitritt, landet im vorhandenen Kanal.
- **Den Kanal an jemand anderen übergeben.** Besitzer bleibt, wer ihn erstellt hat.

## Funktionen {#features}

- Benutzer können einen persönlichen Sprachkanal erstellen, indem sie einem dafür vorgesehenen „Erstellungs"-Sprachkanal beitreten.
- Temporäre Sprachkanäle werden automatisch gelöscht, wenn alle Mitglieder sie verlassen (mit einer konfigurierbaren Verzögerung), oder optional archiviert und später wiederhergestellt.
- Erstelle optional neben jedem Sprachkanal einen „No-Mic"-Textkanal, der nur für Benutzer sichtbar ist, die sich gerade im Sprachkanal befinden.
- Kanalbesitzer können den Zugriffsmodus (öffentlich/privat) ändern, Benutzer hinzufügen oder entfernen und Kanaleinstellungen (Name, Bitrate, Benutzerlimit, NSFW) bearbeiten.
- Einstellungen können über Slash-Befehle, ein Einstellungsmenü mit Schaltflächen oder die integrierte Kanalbearbeitung von Discord verwaltet werden.
- Konfigurierbares Kanalnamenformat mit Unterstützung für Nutzername, Nickname, Tag und Kanalnummer.
- Sende optional eine Direktnachricht an Benutzer, wenn ihr temporärer Kanal erstellt wurde.
- Wenn ein Benutzer bereits über einen aktiven temporären Kanal verfügt, wird er beim Beitreten zum Erstellungskanal in seinen bestehenden Kanal verschoben, anstatt einen neuen zu erstellen.
- Begrenze optional die maximale Anzahl der gleichzeitig aktiven temporären Kanäle.
- Verwaiste oder leere Kanäle werden beim Bot-Start automatisch bereinigt.

## Einrichtung {#setup}

1. Erstelle einen Sprachkanal, dem Benutzer beitreten, um ihren temporären Kanal zu erstellen. Konfiguriere ihn in der [Modul-Konfiguration](#configuration).
2. Erstelle eine Kategorie, in der die temporären Kanäle erstellt werden, und konfiguriere diese in der Modul-Konfiguration.
3. Der Bot braucht im Erstellungskanal und in der Zielkategorie "Kanal ansehen", "Kanäle verwalten", "Mitglieder verschieben" und "Verbinden". In der Kategorie braucht er außerdem "Rollen verwalten": Damit ändert er die Kanalrechte, wenn ein Kanal privat wird und damit der Ersteller ihn bearbeiten darf. Über den Einladungslink von SCNX bekommt dein Bot die Berechtigung "Administrator", die all das abdeckt. Lass sie ihm, private Kanäle sind darauf angewiesen.
4. Bei der Verwendung von „No-Mic"-Kanälen benötigt der Bot zusätzlich die Berechtigungen `Nachrichten senden`, `Links einbetten`, `Nachrichten anpinnen` und `Rollen verwalten` für die Kategorie.
5. Konfiguriere optional einen Einstellungskanal, in dem der Bot ein Einstellungsmenü mit Schaltflächen veröffentlicht, damit Benutzer ihre Kanäle verwalten können.

## Nutzung {#usage}

**Erstellen eines temporären Kanals**: Tritt dem konfigurierten Erstellungs-Sprachkanal bei. Der Bot erstellt daraufhin einen neuen Sprachkanal (und optional einen „No-Mic"-Textkanal) und verschiebt dich automatisch hinein.

**Verwalte deinen Kanal**: Während du dich in deinem temporären Kanal befindest, kannst du:

- Nutze `/temp-channel mode`, um zwischen öffentlichem und privatem Zugriff zu wechseln.
- Nutze `/temp-channel add-user`, um einem Benutzer Zugriff auf deinen privaten Kanal zu gewähren.
- Nutze `/temp-channel remove-user`, um einem Benutzer den Zugriff zu entziehen.
- Nutze `/temp-channel list-users`, um zu sehen, wer Zugriff hat.
- Nutze `/temp-channel edit`, um den Kanalnamen, die Bitrate, das Benutzerlimit oder die NSFW-Einstellung zu ändern.

Alternativ kannst du die tastenbasierte Benutzeroberfläche zur Verwaltung deines Kanals nutzen, sofern ein Einstellungskanal oder ein „No-Mic"-Kanal konfiguriert wurde.

**Löschen / Archivieren eines Kanals**: Wenn alle Mitglieder einen temporären Kanal verlassen, wird dieser nach dem konfigurierten Zeitlimit (Standard: 3 Sekunden) automatisch gelöscht. Falls die [Archivierung](#archiving) aktiviert ist, wird der Kanal stattdessen in eine versteckte Archiv-Kategorie verschoben und kann wiederhergestellt werden, sobald der Ersteller dem Erstellungskanal erneut beitritt.

## Wie verwalten Mitglieder ihren Kanal mit Buttons? {#panel}

Der Bot postet ein Einstellungs-Panel in deinem Einstellungskanal. Ist "No-Mic Kanal für Einstellungen" aktiviert (Standard), bekommt zusätzlich jeder neue Temp-Kanal das Panel in seinen No-Mic-Kanal oder in den Textchat des Sprachkanals. Die Buttons funktionieren für die Person, die den Kanal erstellt hat, solange sie darin verbunden ist.

| Button                               | Wirkung                                                                                                                                                                                                                           | Sichtbar, wenn                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| Nutzer hinzufügen / Nutzer entfernen | Öffnet eine Mitgliederauswahl. Wer entfernt wird, fliegt auch aus dem Kanal.                                                                                                                                                      | "Kanalmodus ändern erlauben" an ist |
| Nutzer anzeigen                      | Zeigt, wer hinzugefügt wurde                                                                                                                                                                                                      | "Kanalmodus ändern erlauben" an ist |
| Privat / Öffentlich                  | Privat blendet den Kanal für `@everyone` aus und sperrt den Beitritt. Zugriff bekommen Ersteller, hinzugefügte Mitglieder und die "Umgehungsrollen für den privaten Modus". Öffentlich übernimmt wieder die Rechte der Kategorie. | "Kanalmodus ändern erlauben" an ist |
| Kanal bearbeiten                     | Name, Bitrate, Nutzerlimit (0 bis 99, 0 heißt kein Limit) und Altersbeschränkung                                                                                                                                                  | "Kanaländerungen erlauben" an ist   |

Wer in Discord die Berechtigung "Administrator" hat, kann private Kanäle immer sehen und betreten.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                                                         | Beschreibung                                                                                                                                                         |
| ---------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/temp-channel mode public:<Boolean>`                                                          | Schalte deinen Kanal zwischen öffentlichem und privatem Modus um. Nur verfügbar, wenn die Option „Kanalmodus ändern erlauben" aktiviert ist.                         |
| `/temp-channel add-user user:<User>`                                                           | Gewähre einem Benutzer Zugriff auf deinen temporären Kanal (relevant für private Kanäle). Nur verfügbar, wenn die Option „Kanalmodus ändern erlauben" aktiviert ist. |
| `/temp-channel remove-user user:<User>`                                                        | Entziehe einem Benutzer den Zugriff auf deinen temporären Kanal. Nur verfügbar, wenn die Option „Kanalmodus ändern erlauben" aktiviert ist.                          |
| `/temp-channel list-users`                                                                     | Zeige eine Liste der Benutzer an, denen Zugriff auf deinen Kanal gewährt wurde. Nur verfügbar, wenn die Option „Kanalmodus ändern erlauben" aktiviert ist.           |
| `/temp-channel edit [user-limit:<Integer>] [bitrate:<Integer>] [name:<Text>] [nsfw:<Boolean>]` | Bearbeite die Einstellungen deines temporären Kanals. Nur verfügbar, wenn die Option „Kanaländerungen erlauben" aktiviert ist.                                       |
| `Add to Channel` (Nutzer-Kontextmenü)                                                          | Fügt einen Nutzer zu deinem temporären Kanal hinzu. Nur der Ersteller des temporären Kanals kann es in diesem Kanal nutzen.                                          |
| `Remove from Channel` (Nutzer-Kontextmenü)                                                     | Entfernt einen Nutzer aus deinem temporären Kanal. Nur der Ersteller des temporären Kanals kann es in diesem Kanal nutzen.                                           |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du das Modul konfigurieren. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=temp-channels%7Cconfig).

| Feld                                                                                                     | Beschreibung                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kanal                                                                                                    | Der Sprachkanal, dem Benutzer beitreten müssen, um einen neuen temporären Kanal zu erstellen.                                                                                                                                                       |
| Kanaländerungen erlauben                                                                                 | Falls aktiviert, können Kanalersteller den Namen und die Einstellungen ihres Sprachkanals über Befehle sowie die integrierten Discord-Menüs ändern.                                                                                                 |
| Löschverzögerung                                                                                         | Die Anzahl der Sekunden, die der Bot wartet, nachdem alle Mitglieder den Kanal verlassen haben, bevor er den temporären Kanal löscht.                                                                                                               |
| Kategorie                                                                                                | Die Kategorie, in der neue temporäre Kanäle erstellt werden.                                                                                                                                                                                        |
| Kanalname                                                                                                | Das Format für temporäre Kanalnamen. Unterstützt die Variablen `%username%`, `%nickname%`, `%number%` und `%tag%`.                                                                                                                                  |
| No-Mic-Kanal erstellen                                                                                   | Falls aktiviert, wird neben jedem Sprachkanal ein Textkanal erstellt, der nur für Benutzer sichtbar ist, die sich aktuell im Sprachkanal befinden.                                                                                                  |
| No-Mic Kanalnachricht                                                                                    | Die Nachricht, die im „No-Mic"-Textkanal gesendet wird, wenn dieser erstellt wird.                                                                                                                                                                  |
| PN senden                                                                                                | Falls aktiviert, sendet der Bot eine Direktnachricht an den Benutzer, wenn sein temporärer Kanal erstellt wurde.                                                                                                                                    |
| Nachrichteninhalt                                                                                        | Der Inhalt der Direktnachricht, die an Benutzer gesendet wird, wenn ihr Kanal erstellt wurde.                                                                                                                                                       |
| Standardmäßig auf öffentliche Kanäle                                                                     | Falls aktiviert (Standard), sind neue temporäre Kanäle öffentlich und übernehmen die Berechtigungen der Kategorie. Sonst starten sie privat.                                                                                                        |
| Umgehungsrollen für den privaten Modus                                                                   | Rollen, die private temporäre Kanäle immer betreten und sehen können, unabhängig davon, wer sie erstellt hat. Nützlich für Teammitglieder oder Moderatoren-Rollen.                                                                                  |
| Kanalmodus ändern erlauben                                                                               | Falls aktiviert, können Kanalersteller zwischen öffentlichem und privatem Modus wechseln und den Benutzerzugriff verwalten.                                                                                                                         |
| Einstellungskanal                                                                                        | Ein Textkanal, in dem der Bot ein Einstellungsmenü mit Schaltflächen zur Verwaltung temporärer Kanäle postet. Leer lassen zum Deaktivieren.                                                                                                         |
| No-Mic Kanal für Einstellungen                                                                           | Falls aktiviert, wird das Einstellungsmenü im „No-Mic"-Textkanal gesendet (oder im integrierten Discord-Textchat des Sprachkanals, falls „No-Mic"-Kanäle deaktiviert sind).                                                                         |
| Einstellungspanel Nachricht                                                                              | Die im Einstellungsmenü angezeigte Nachricht.                                                                                                                                                                                                       |
| Nicht im Kanal Nachricht                                                                                 | Antwort, wenn jemand einen Befehl oder Button nutzt, ohne im eigenen Temp-Kanal zu sein.                                                                                                                                                            |
| Modus gewechselt / Benutzer hinzugefügt / Benutzer entfernt / Benutzerliste / Kanal bearbeitet-Nachricht | Die Bestätigungen nach den jeweiligen Befehlen und Buttons.                                                                                                                                                                                         |
| Bearbeitungsfehler-Nachricht                                                                             | Antwort, wenn eine Änderung am Kanal nicht übernommen werden konnte.                                                                                                                                                                                |
| Kanallimit aktivieren                                                                                    | Falls aktiviert, ist die Anzahl gleichzeitig bestehender temporärer Kanäle begrenzt.                                                                                                                                                                |
| Maximale aktive Kanäle                                                                                   | _Nur sichtbar, wenn "Kanallimit aktivieren" aktiviert ist._ Wie viele aktive (nicht archivierte) temporäre Kanäle gleichzeitig existieren können. Standard: 10.                                                                                     |
| Nachricht bei erreichtem Kanal-Limit                                                                     | Die Nachricht, die per Direktnachricht an einen Benutzer gesendet wird, der versucht, einen Kanal zu erstellen, wenn das Limit erreicht ist.                                                                                                        |
| Kanalarchivierung aktivieren                                                                             | Falls aktiviert, werden Kanäle in eine versteckte Archiv-Kategorie verschoben, wenn alle Mitglieder sie verlassen, anstatt gelöscht zu werden. Der Kanal des Erstellers wird wiederhergestellt, sobald dieser dem Erstellungskanal erneut beitritt. |
| Archivkategorie                                                                                          | Die Kategorie, in die archivierte Kanäle verschoben werden. Diese Kategorie sollte für normale Benutzer ausgeblendet sein.                                                                                                                          |
| Archivierte Kanäle nach (Stunden) löschen                                                                | Wie lange ein archivierter Kanal aufbewahrt wird, bevor er dauerhaft gelöscht wird. Auf `0` setzen, um ihn nie automatisch zu löschen. Standard: 168 (7 Tage).                                                                                      |

:::tip
Die **Nutzerlisten-Nachricht**, die `/temp-channel list-users` sendet (`listUsers` in der Konfiguration),
unterstützt beide Formate des [Nachrichten-Editors](/de/docs/scnx/guilds/message-editor/). Wenn die konfigurierte
Nachricht den V4-Editor verwendet und den Platzhalter `%users%` nicht enthält, wird die Liste der erlaubten Nutzer
als Text-Display-Block am Ende der Nachricht angehängt, statt sie in eine Embed-Beschreibung zu quetschen.
:::

### Kanalarchivierung {#archiving}

Wenn die Archivierung aktiviert ist, werden temporäre Kanäle nicht gelöscht, sobald alle Mitglieder sie verlassen. Stattdessen werden sie in eine konfigurierte Archiv-Kategorie verschoben und alle Berechtigungen werden entzogen. Wenn der ursprüngliche Ersteller dem Erstellungskanal erneut beitritt, wird sein archivierter Kanal wiederhergestellt (wobei der vorherige öffentliche/private Modus und die Liste der zugelassenen Benutzer erhalten bleiben), anstatt einen neuen Kanal zu erstellen.

Archivierte Kanäle werden nach Ablauf der konfigurierten Dauer (Standard: 7 Tage) automatisch gelöscht. Dies wird durch eine stündliche Bereinigung durchgeführt.

Um die Archivierung einzurichten:

1. Erstelle eine Kategorie für archivierte Kanäle und verbirg sie vor normalen Benutzern.
2. Aktiviere „Kanalarchivierung aktivieren" in der [Konfiguration](#configuration) und lege die Archivkategorie fest
3. Passe optional die Dauer für das automatische Löschen an.

## Fehlerbehebung {#troubleshooting}

<details>
  <summary>Temporäre Kanäle werden nicht erstellt</summary>
  <ul>
    <li>Stelle sicher, dass der Erstellungs-Sprachkanal und die Kategorie korrekt konfiguriert sind.</li>
    <li>Stelle sicher, dass der Bot in der Kategorie über die Berechtigungen <code>Kanäle verwalten</code>, <code>Mitglieder verschieben</code>, <code>Kanal anzeigen</code>, und <code>Verbinden</code> verfügt.</li>
    <li>Prüfe, ob der Benutzer bereits einen aktiven temporären Kanal hat – in diesem Fall wird er stattdessen in seinen bestehenden Kanal verschoben.</li>
  </ul>
</details>

<details>
  <summary>Kanäle werden nicht gelöscht, wenn sie leer sind</summary>
  <ul>
    <li>Stelle sicher, dass der Bot über die Berechtigung <code>Kanäle verwalten</code> verfügt.</li>
    <li>Der Bot wartet den konfigurierten Timeout ab, bevor er einen Kanal löscht. Wenn innerhalb dieses Zeitfensters jemand beitritt, bleibt der Kanal erhalten.</li>
  </ul>
</details>

<details>
  <summary>No-Mic-Kanäle sind für die Mitglieder des Sprachkanals nicht sichtbar</summary>
  <ul>
    <li>Stelle sicher, dass der Bot in der Kategorie, in der Kanäle erstellt werden, über die Berechtigung <code>Rollen verwalten</code> verfügt.</li>
    <li>Stelle sicher, dass „No-Mic-Kanal erstellen" in der Konfiguration aktiviert ist.</li>
  </ul>
</details>

## Warum fliegt ein Mitglied sofort aus dem Erstell-Kanal? {#limit-reached}

"Kanallimit aktivieren" ist an, und die Zahl bei "Maximale aktive Kanäle" ist erreicht. Das Mitglied bekommt die "Nachricht bei erreichtem Kanal-Limit" als PN, sieht sie also nur mit offenen PNs. Erhöhe das Limit oder schalte es aus.

## Warum hat ein Mitglied wieder den alten Kanalnamen? {#old-name}

Mit "Kanalarchivierung aktivieren" bekommt ein zurückkehrendes Mitglied seinen archivierten Kanal samt Namen zurück. Ein geändertes "Kanalname"-Format gilt für neu erstellte Kanäle.

## Warum erscheint der neue Kanalname noch nicht? {#rename-limit}

Discord erlaubt nur zwei Umbenennungen eines Kanals alle zehn Minuten. Der Bot meldet dann, dass die Änderung übernommen wird, sobald Discord es zulässt. Niemand muss sie noch einmal abschicken.

## Warum kommt "Du musst in deinem Temp-Channel sein um das zu tun"? {#not-in-channel}

Slash-Befehle und Buttons funktionieren nur für die Person, die den Kanal erstellt hat, und nur, während sie darin verbunden ist. Andere im Kanal können ihn nicht ändern. Den Text änderst du unter "Nicht im Kanal Nachricht".

## Warum lässt sich ein Kanal nicht privat schalten oder umbenennen? {#change-disabled}

Bei "Diese Einstellung deines Temp-Kanals darf auf diesem Server nicht geändert werden." ist "Kanalmodus ändern erlauben" (privat, öffentlich, Mitglieder hinzufügen) oder "Kanaländerungen erlauben" (Name, Bitrate, Limit) ausgeschaltet. Kommt stattdessen die "Bearbeitungsfehler-Nachricht", prüfe, ob der Bot in der Kategorie "Kanäle verwalten" und "Rollen verwalten" hat, ob die Bitrate zwischen 8000 und dem Maximum deines Servers liegt und das Nutzerlimit zwischen 0 und 99.

## Gespeicherte Daten {#data-usage}

Folgende Daten werden über jeden temporären Kanal gespeichert:

- Die Discord-Kanal-ID des temporären Sprachkanals
- Die Discord-Benutzer-ID des Kanal-Erstellers
- Die Discord-Kanal-ID des zugehörigen mikrofonlosen Textkanals (falls zutreffend)
- Die Liste der Benutzer mit Zugriff auf den Kanal
- Ob der Kanal öffentlich oder privat ist
- Ob der Kanal archiviert ist und wann er archiviert wurde (falls die Archivierung aktiviert ist)
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Um alle von diesem Modul gespeicherten Daten zu löschen, [setze die Modul-Datenbank zurück](/de/docs/custom-bot/additional-features/#reset-module-database).
