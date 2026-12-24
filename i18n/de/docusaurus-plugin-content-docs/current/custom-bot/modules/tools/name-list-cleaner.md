---
title: "Namenslisten Cleaner: Zeichenlisten und Optionen"
sidebar_label: "Namenslisten Cleaner"
description: "Optionen zum Bereinigen von Sonderzeichen am Anfang von Nicknames: Zeichen-Whitelist oder -Blacklist, ausgenommene Benutzer und die Prüfung von Benutzernamen."
---

# Namenslisten Cleaner

Entferne Sonderzeichen vom Anfang von Benutzernamen, um die Mitgliederliste sauber und sortiert zu halten.

<ModuleOverview moduleName="name-list-cleaner" />

## Wofür ist das gut? {#use-case}

Mitglieder setzen `!` oder `.` vor ihren Namen, um oben in der Mitgliederliste zu stehen. Das Modul entfernt diese Zeichen automatisch.

## Funktionen {#features}

- Entfernt automatisch Sonderzeichen am Anfang von Nicknames der Mitglieder.
- Lege eine Whitelist oder Blacklist erlaubter bzw. blockierter Zeichen fest.
- Nimm bestimmte Benutzer von der Namensbereinigung aus.
- Arbeitet mit dem Namen, der auf deinem Server angezeigt wird: dem Nickname, ohne Nickname dem Anzeigenamen.
- Verarbeitet beim Start des Bots alle bestehenden Mitglieder und überwacht Änderungen in Echtzeit.

## Einrichtung {#setup}

1. [Aktiviere das Modul](https://scnx.app/de/glink?page=bot/modules?query=name-list-cleaner) auf deinem Server.
2. Stelle sicher, dass der Bot die Berechtigung "Nicknames verwalten" hat und seine Rolle über den Rollen der Mitglieder steht, deren Nicknames bereinigt werden sollen.
3. Optional kannst du eine Zeichen-Whitelist oder -Blacklist [konfigurieren](#configuration), um festzulegen, welche Zeichen erlaubt sind.

## Nutzung {#usage}

Sobald das Modul aktiviert ist, arbeitet es automatisch:

- Wenn der Bot startet, durchsucht er alle bestehenden Mitglieder und bereinigt alle Nicknames, die mit Sonderzeichen beginnen.
- Ändert ein Mitglied Nickname, Benutzername oder Anzeigename, prüft und bereinigt der Bot den Namen sofort.
- Standardmäßig entfernt der Bot am Namensanfang alles außer den Buchstaben `a-z`, `A-Z` und Ziffern. Das betrifft auch
  Umlaute wie `Ä`, Buchstaben mit Akzent und nicht-lateinische Schriften. Trage Zeichen, die erlaubt sein sollen, in die Liste ein.
- Bliebe vom Namen nichts übrig, wird der Anzeigename des Mitglieds verwendet.
- Der Cleaner wirkt nur auf den zugrunde liegenden Basisnamen des Mitglieds. Zusätze anderer Module (Rollen-Präfixe von
  [Rollen-Nicknamen](/de/docs/custom-bot/modules/community/nicknames), Serien-Suffixe, Mute-Präfixe, die
  AFK-Markierung) bleiben unverändert -- ein konfigurierter Rollen-Präfix wie `[VIP]` verliert daher sein führendes `[`
  nicht mehr durch den Cleaner.
- Die veraltete Option "Nickname behalten" verändert das Verhalten im neuen System nicht mehr; siehe [Konfiguration](#configuration).

:::info
Der Bot kann den Nicknamen des Server-Besitzers nicht ändern. Dies ist eine Einschränkung von Discord.
:::

## Konfiguration {#configuration}

In dieser Konfigurationsdatei kannst du das Modul einrichten. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=name-list-cleaner%7Cconfigs/config).

| Feld                                | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nickname behalten                   | Veraltete Option. Früher wurde der Nickname beim Deaktivieren vollständig auf den Benutzernamen zurückgesetzt, sobald ein nicht erlaubtes Zeichen gefunden wurde. Im neuen zentralen Nickname-System bereinigt der Cleaner immer den Basisnamen direkt, sodass diese Option den resultierenden Nicknamen nicht mehr ändert. Zusätze anderer Module (Rollen-Präfix, Serien-Suffix, AFK-Markierung, ...) bleiben in beiden Fällen erhalten. |
| Zeichen-Whitelist/-Blacklist        | Einzelne Zeichen, eines pro Eintrag. Im Whitelist-Modus sind sie am Namensanfang zusätzlich zu `a-z`, `A-Z` und Ziffern erlaubt. Im Blacklist-Modus werden nur diese Zeichen entfernt. Ist die Liste leer, wird alles außer `a-z`, `A-Z` und Ziffern entfernt.                                                                                                                                                                            |
| Blacklist statt Whitelist verwenden | Schaltet die Zeichenliste auf Blacklist-Modus um.                                                                                                                                                                                                                                                                                                                                                                                         |
| Benutzer-Whitelist                  | Benutzer, die von der Namensbereinigung ausgenommen sind. Ihre Nicknames werden nicht verändert.                                                                                                                                                                                                                                                                                                                                          |
| Auch Benutzernamen überprüfen       | Mitglieder ohne Nickname werden ohnehin anhand ihres Anzeigenamens geprüft, diese Option ändert also nichts am Ergebnis.                                                                                                                                                                                                                                                                                                                  |

## Beispiel-Einrichtung {#example}

Nur die typischen Zeichen zum Vordrängeln sperren und Umlaute sowie andere Schriften behalten:

| Einstellung                         | Wert                                     |
| ----------------------------------- | ---------------------------------------- |
| Zeichen-Whitelist/-Blacklist        | `!`, `.`, `?`, `-`, `_` (je ein Eintrag) |
| Blacklist statt Whitelist verwenden | Aktiviert                                |

Aus `!!Alex` wird `Alex`, `Ömer` bleibt `Ömer`.

## Was kann das Modul nicht? {#limits}

- Es prüft nur den Anfang eines Namens, nicht die Mitte oder das Ende.
- Wörter oder Beleidigungen in Namen filtert es nicht.

## Fehlerbehebung {#troubleshooting}

- **Der Bot bereinigt keine Nicknames**: Stelle sicher, dass der Bot die Berechtigung "Nicknames verwalten" hat und seine Rolle über den Rollen der betroffenen Mitglieder steht.
- **Der Nickname des Server-Besitzers wird nicht bereinigt**: Der Bot kann den Nicknamen des Server-Besitzers nicht ändern. Dies ist eine Einschränkung von Discord.
- **Bestimmte Zeichen werden nicht entfernt**: Überprüfe deine Whitelist-/Blacklist-Konfiguration. Wenn die Zeichenliste leer ist, werden nur nicht-alphanumerische Zeichen am Anfang von Namen entfernt.
