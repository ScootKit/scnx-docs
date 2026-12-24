---
title: "Partner-Liste: Befehle, Kategorien und Embed"
sidebar_label: "Partner-Liste"
description: "Referenz zum Modul Partner-Liste: die /partner-Befehle, Kategorien und Kategorie-Rollen, Embed der Liste, Benachrichtigungen per PN und gespeicherte Daten."
---

# Partner-Liste

Erstelle eine Liste mit allen Partnern deines Servers - nach Kategorie sortiert.

<ModuleOverview moduleName="partner-list" />

## Wofür ist das gut? {#use-case}

Du hast Partnerschaften mit anderen Servern und willst eine aufgeräumte Liste statt eines Kanals voller alter Werbung.

## Funktionen {#features}

Dieses Modul soll die Verwaltung von Partnerschaften mit anderen Discord-Servern vereinfachen.

- Erstelle stets eine aktuelle Embed-Liste von all deinen aktuellen Partnern.
- Erstelle benutzerdefinierte Kategorien, um deine Partnerschaften zu sortieren.
- Weise zu und entferne automatisch Rollen von Partnern.
- Sende deinen Partnern automatisch Benachrichtigungen über Änderungen ihres Partner-Status.

Hier ist ein Beispiel einer Partner-Liste (Du kannst das Erscheinungsbild anpassen):

![](@site/docs/assets/custom-bot/modules/partner-list/example.png)

## Einrichtung {#setup}

- Standardmäßig können nur Mitglieder mit der Berechtigung "Nachrichten verwalten" `/partner` nutzen. Ändern kannst du das in den [Befehlsberechtigungen](/docs/custom-bot/slash-commands) deines Servers.
- Konfiguriere anschließend die Partner-Liste:
  1. Erstelle einen Kanal, in den der Bot die Partner-Liste senden soll. Der Bot muss über die Berechtigungen „Kanal ansehen", „Nachrichtenverlauf anzeigen", „Nachrichten senden" und „Links einbetten" verfügen. Nutzt du Kategorie-Rollen, braucht er auch „Rollen verwalten" und eine Rolle über diesen Rollen.
  2. Öffne die [Modul-Konfiguration](https://scnx.app/de/glink?page=bot/configuration?file=partner-list%7Cconfig)
     und [konfiguriere das Modul](#configuration).
  3. Lade die Konfiguration deines Bots neu, um die Änderungen zu übernehmen – der Bot sendet automatisch eine Partner-Liste.

## Verwendung {#usage}

- Um einen neuen Partner hinzuzufügen, verwende [`/partner add`](#commands).
- Um einen Partner zu bearbeiten, verwende [`/partner edit`](#commands).
- Um einen Partner zu löschen, verwende [`/partner delete`](#commands).
- Die Partner-Liste wird automatisch aktualisiert, es sind keine manuellen Aktionen erforderlich.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                                                                                        | Beschreibung                                                                                                                                                                                                                                                                                                                                                                |
| ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/partner add name:<Text> category:<Kategorie> owner:<Mitglied> invite-url:<Text>`                                            | Erstellt einen neuen Partner. Du kannst einen beliebigen Text als Namen des Partners eingeben, eine beliebige URL als Einladungs-URL verlinken und eine Kategorie aus den [konfigurierten Kategorien](#configuration) auswählen. Wenn die Option aktiviert ist, wird eine Nachricht an den Partner gesendet.                                                                |
| `/partner edit id:<PartnerID> [name:<Text>] [category:<Kategorie>] [owner:<Mitglied>] [invite-url:<Text>] [staff:<Mitglied>]` | Bearbeitet einen vorhandenen Partner. Du kannst den Namen, die Einladungs-URL, den Besitzer, die Kategorie und das zugewiesenen Teammitglied aktualisieren – nur die von dir angegebenen Optionen werden aktualisiert. Du kannst entweder eine ID eines bestehenden Partners eingeben oder die automatische Vervollständigung nutzen, um den richtigen Partner auszuwählen. |
| `/partner delete id:<PartnerID>`                                                                                              | Löscht einen vorhandenen Partner. Du kannst entweder eine ID eines bestehenden Partners eingeben oder die automatische Vervollständigung nutzen, um den richtigen Partner auszuwählen. Gelöschte Partner können nicht wiederhergestellt werden.                                                                                                                             |

`owner` ist die Kontaktperson des Partnerservers. Für eine Kategorie-Rolle muss diese Person auf deinem Server sein. Die
Nachricht beim Entfernen wird nur geschickt, wenn sie noch auf deinem Server ist.

## Konfiguration {#configuration}

Mit dieser Konfigurationsdatei kannst du Benachrichtigungen für Partner einrichten, das Embed der Partner-Liste bearbeiten und vieles mehr.
Öffne die Konfigurationsdatei in
deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=partner-list%7Cconfig).

| Feld                                | Beschreibung                                                                                                                                                                                     |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Kanal                               | In diesen Kanal wird die Partner-Liste gesendet. Der Bot bearbeitet später seine eigene Nachricht. Wird der Kanal nicht gefunden, schaltet sich das Modul ab.                                    |
| Partnerlisten-Embed                 | Dies ist die Konfiguration der Partner-Liste.                                                                                                                                                    |
| Partnerlisten-Embed: Titel          | Titel des Partner-Listen-Embeds.                                                                                                                                                                 |
| Partnerlisten-Embed: Beschreibung   | Beschreibung des Partner-Listen-Embeds.                                                                                                                                                          |
| Partnerlisten-Embed: Partner-String | Format einer Partnerzeile. Platzhalter: `%nr%` (Nummer in der Kategorie), `%name%`, `%invite%`, `%userID%` (Besitzer), `%teamMemberID%` (Teammitglied, das den Partner angelegt hat) und `%id%`. |
| Partnerlisten-Embed: Farbe          | Dies ist die Farbe der Partner-Listen-Embeds.                                                                                                                                                    |
| Kategorien                          | Dies sind die Kategorien, denen Partner zugeordnet werden können. Jede Kategorie muss anders sein. Nur diese Kategorien können über Befehle ausgewählt werden.                                   |
| Kategorie-Rollen                    | Dies sind die Rollen, die neuen Partnern zugewiesen und von gelöschten Partnern entfernt werden.<br />Erstes Feld: Kategoriename (Groß-/Kleinschreibung beachten)<br/>Zweites Feld: ID der Rolle |
| Partner-Benachrichtigung senden?    | Wenn diese Option aktiviert ist, wird den Partnern eine Nachricht gesendet, wenn sie hinzugefügt oder entfernt werden.                                                                           |
| Partner-Willkommens-PN              | <i>Nur sichtbar, wenn „Partner-Benachrichtigung senden?" aktiviert ist.</i><br/>Diese Nachricht wird an den Partner gesendet, wenn dieser hinzugefügt wird.                                      |
| Partner-Entfernung-PN               | <i>Nur sichtbar, wenn „Partner-Benachrichtigung senden?" aktiviert ist.</i><br/>Diese Nachricht wird an den Partner gesendet, wenn dieser entfernt wird.                                         |

## Beispiel-Einrichtung {#example}

Ein Partnerkanal mit zwei Kategorien:

| Einstellung                      | Wert                              |
| -------------------------------- | --------------------------------- |
| Kanal                            | `#partner`                        |
| Kategorien                       | `Gaming`, `Creator`               |
| Kategorie-Rollen                 | `Gaming` = Rolle `Gaming-Partner` |
| Partner-Benachrichtigung senden? | Aktiviert                         |

Lege dann mit `/partner add` einen Partner an. Die Kontaktperson bekommt die Kategorie-Rolle und eine DM.

## Was kann das Modul nicht? {#limits}

- Andere Server können sich nicht selbst eintragen. Für Anfragen nimm [Bewerbungen](/de/docs/custom-bot/modules/support/applications) oder ein [Ticket-Thema](/de/docs/custom-bot/modules/support/tickets).
- Ob ein Invite-Link noch funktioniert, prüft das Modul nicht.

## Fehlerbehebung {#troubleshooting}

<details>
    <summary>Die Partner-Liste wird nicht im konfigurierten Kanal angezeigt oder korrekt aktualisiert.</summary>
    <ul>
        <li>Stelle sicher, dass der Bot über die Berechtigungen „Kanal anzeigen", „Nachrichten senden" und „Nachrichtenverlauf anzeigen" für den Kanal verfügt.</li>
        <li>Stelle sicher, dass keiner deiner Kategoriefelder leer ist.</li>
        <li>Starte deinen Bot neu.</li>
    </ul>
</details>

<details>
    <summary>Kann ich den ID-Counter neu starten?</summary>

    Nein. Die ID ist eine eindeutige Identifikationsnummer und kann nicht zurückgesetzt werden. Dies ist eine technische Einschränkung – du kannst den Parameter <code>%id%</code> aus deinem „partner-string" unter „Partnerlisten-Embed" in deiner <a href="https://scnx.app/de/glink?page=bot/configuration?file=partner-list%7Cconfig">Modulkonfiguration</a> entfernen oder das Parameter <code>%nr%</code> verwenden, wodurch die Nummern automatisch aktualisiert werden.

</details>

## Gespeicherte Daten {#data-usage}

Über jeden über [Befehle](#commands) angelegten Partner werden folgende Daten gespeichert:

- Eine eindeutige ID, die den Datenbankeintrag identifiziert
- Der für diesen Partner angegebene Einladungslink
- Die Benutzer-ID des Teammitglieds, das den Partner angelegt hat, und die des Partner-Besitzers
- Der angegebene Name des Partners
- Die angegebene Kategorie des Partners
- Metadaten zum Eintrag (Datum der Erstellung und letzten Aktualisierung)

Um gespeicherte Daten zu löschen, verwende [`/partner delete`](#commands)
oder [lösche die Moduldatenbank](/docs/custom-bot/additional-features#reset-module-database).
