---
title: "Discord Wirtschaftssystem: Währung, Daily-Belohnung und Rollen-Shop"
sidebar_label: "Wirtschaftssystem"
description: "Eigene Währung auf Discord: work, daily und weekly, Nachrichten-Drops, ein Shop, der Rollen verkauft, eine Geld-Bestenliste und Lösungen für typische Probleme."
---

# Wirtschaftssystem

Gib deinem Discord-Server eine eigene Währung: Mitglieder verdienen sie mit `/economy`-Befehlen und beim Chatten, bringen sie auf der Bank in Sicherheit, rauben sich gegenseitig aus und geben sie im Shop für Rollen aus.

<ModuleOverview moduleName="economy-system" />

## Beispiel: Ein Rollen-Shop, auf den Mitglieder sparen {#example}

Ein häufiges Ziel: Aktive Mitglieder können sich nach ein paar Wochen eine Farb- oder VIP-Rolle kaufen. Mit den Standardwerten bringen allein Daily (25) und Weekly (100) pro Woche 275, dazu kommen work, crime und Nachrichten-Drops.

| Einstellung                                  | Wert                | Wirkung                                                     |
| -------------------------------------------- | ------------------- | ----------------------------------------------------------- |
| Währungsbezeichnung / Symbol der Währung     | Coins / 🪙          | So werden Beträge angezeigt.                                |
| Tägliche Belohnung                           | `25`                | Alle 24 Stunden.                                            |
| Wöchentliche Belohnung                       | `100`               | Alle 7 Tage.                                                |
| Arbeits-Cooldown                             | `60`                | work einmal pro Stunde, so lohnt sich Dauerklicken weniger. |
| Nachrichten-Drop-Chance                      | `50`                | Im Schnitt bringt 1 von 50 Nachrichten einen Drop.          |
| Von Nachrichten-Drops ausgeschlossene Kanäle | #spam, #bot-befehle | Kein Geld für Spam.                                         |
| Shop-Kanal                                   | #shop               | Gekauft wird über das Menü unter der Shop-Nachricht.        |

Danach legt ein Shop-Manager die Rollen an, zum Beispiel:

`/shop add item-name:VIP item-id:vip price:5000 role:@VIP`

## Was kann das Wirtschaftssystem nicht? {#limits}

- **Etwas anderes als Rollen verkaufen.** Ein Shop-Artikel gibt immer genau eine Rolle. Ein Inventar gibt es nicht.
- **Geld an andere Mitglieder schicken.** Es gibt keinen Überweisungsbefehl. Ein [Custom-Commands-Flow](/docs/custom-commands/bot-modules) kann Geld überweisen.
- **Für Level, Einladungen oder Sprachzeit zahlen.** Eine eingebaute Verbindung zum [Level-System](/docs/custom-bot/modules/community/levels) gibt es nicht. Ein Flow kann auf ein Level-Up reagieren und Geld gutschreiben.
- **Ausrauben per Einstellung verbieten.** Mitglieder schützen ihr Geld mit `/economy deposit`. Geraubt wird nur aus dem Portemonnaie.
- **Nachrichten-Drops zeitlich begrenzen.** Jede Nachricht hat dieselbe Chance, schließe also Spam-Kanäle aus.

## Funktionen {#features}

- Nutzer können virtuelle Währung durch Arbeit, Verbrechen, das Sammeln von täglichen und wöchentlichen Belohnungen sowie durch Message-Drops verdienen.
- Ein Banksystem ermöglicht es Nutzern, Geldbeträge zur sicheren Verwahrung ein- und auszuzahlen.
- Raube andere Nutzer aus, um einen Prozentsatz ihres Guthabens zu stehlen.
- Ein Shop-System, in dem Nutzer mit ihrer verdienten Währung Rollen kaufen können.
- Shop-Verwalter können Shop-Artikel erstellen, bearbeiten und löschen.
- Eine automatisch aktualisierte Bestenliste zeigt die wohlhabendsten Nutzer an.
- Zufällige Message-Drops belohnen Nutzer beim Chatten mit Währung.
- Nutzer können Benachrichtigungen für Message-Drops ein- oder ausschalten.
- Admin-Befehle zum Hinzufügen, Entfernen oder Festlegen von Benutzerguthaben (optional, kann zur Gewährleistung der Fairness deaktiviert werden).

## Einrichtung {#setup}

1. Konfiguriere optional einen Bestenlisten-Kanal und einen Shop-Kanal in der [Modul-Konfiguration](#configuration-config) -- der Bot wird in diesen Kanälen automatisch aktualisierte Embeds senden und verwalten.
2. Stelle sicher, dass der Bot in den Bestenlisten- und Shop-Kanälen über die Berechtigungen `Kanal anzeigen`, `Nachrichten senden`, `Links einbetten` und `Nachrichten verwalten` verfügt.
3. Falls du das Shop-System mit Rollenbelohnungen nutzt, stelle sicher, dass der Bot über die Berechtigung `Rollen verwalten` verfügt und seine eigene Rolle in der Hierarchie über den zu vergebenden Rollen steht.
4. Konfiguriere den Währungsnamen, das Symbol und die Parameter zum Geldverdienen in der [Modul-Konfiguration](#configuration-config).

## Nutzung {#usage}

Nutzer können über den Befehl `/economy` mit dem Wirtschaftssystem interagieren:

- **Währung verdienen**: Nutze `/economy work`, `/economy crime`, `/economy daily` oder `/economy weekly`, um Geld zu verdienen. Jeder Befehl verfügt über eine eigene, konfigurierbare Abklingzeit (Cooldown).
- **Nutzer ausrauben**: Mit `/economy rob` nimmst du dir einen Anteil vom Barbestand einer anderen Person (bis zum eingestellten Maximum). Ein Raub gelingt immer, Geld auf der Bank ist sicher.
- **Guthaben prüfen**: Nutze `/economy balance`, um dein eigenes Guthaben oder das eines anderen Nutzers einzusehen (Barbestand, Bank und Gesamtguthaben).
- **Bankwesen**: Mit `/economy deposit` und `/economy withdraw` verschiebst du Geld zwischen Barbestand und Bank. Mit „all" verschiebst du alles. Einkäufe und Raubzüge betreffen nur den Barbestand.
- **Message-Drops**: Schalte Benachrichtigungen für Message-Drops mit `/economy msg_drop_msg enable` oder `/economy msg_drop_msg disable` ein oder aus.

Shop-Verwalter und Administratoren können den Shop verwalten:

- Nutze `/shop add`, um neue Artikel mit einem Namen, einer ID, einem Preis und einer Rollenbelohnung zu erstellen.
- Nutze `/shop edit`, um bestehende Artikel zu ändern.
- Nutze `/shop delete`, um Artikel zu entfernen.
- Mit `/shop list` sehen alle den Shop. Kaufen geht mit `/shop buy` oder über das Menü unter der Shop-Nachricht. Der Preis wird vom Barbestand abgezogen und die Rolle vergeben, eine vorhandene Rolle kann man nicht erneut kaufen.

Falls Cheats aktiviert sind, können Administratoren `/economy add`, `/economy remove`, `/economy set` und `/economy destroy` nutzen, um das Guthaben von Nutzern zu verwalten.

## Befehle {#commands}

<SlashCommandExplanation />

| Befehl                                                                                     | Beschreibung                                                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/economy work`                                                                            | Arbeite, um einen zufälligen Währungsbetrag (innerhalb der konfigurierten Minimum-/Maximum-Grenzen) zu verdienen. Unterliegt einer Abklingzeit.                                                                 |
| `/economy crime`                                                                           | Begehe ein Verbrechen mit einer Erfolgschance von 50 %. Bei Erfolg verdienst du Währung; bei Misserfolg verlierst du die Hälfte deines Barbestands. Geld auf der Bank ist sicher. Unterliegt einer Abklingzeit. |
| `/economy rob user:<User>`                                                                 | Raube einen anderen Nutzer aus, um einen Prozentsatz seines Guthabens zu stehlen (begrenzt auf ein konfiguriertes Maximum). Unterliegt einer Abklingzeit.                                                       |
| `/economy daily`                                                                           | Sammle deine tägliche Währungsbelohnung ein. Kann einmal alle 24 Stunden genutzt werden.                                                                                                                        |
| `/economy weekly`                                                                          | Sammle deine wöchentliche Währungsbelohnung ein. Kann einmal alle 7 Tage genutzt werden.                                                                                                                        |
| `/economy balance [user:<User>]`                                                           | Sieh dir dein eigenes Guthaben oder das eines anderen Nutzers an (Barbestand, Bank und Gesamtguthaben).                                                                                                         |
| `/economy deposit amount:<Text>`                                                           | Zahle Währung von deinem Barbestand auf dein Bankkonto ein. Nutze „all", um alles einzuzahlen.                                                                                                                  |
| `/economy withdraw amount:<Text>`                                                          | Hebe Währung von deinem Bankkonto auf deinen Barbestand ab. Nutze „all", um alles abzuheben.                                                                                                                    |
| `/economy msg_drop_msg enable`                                                             | Aktiviere Benachrichtigungen über Nachrichten-Drops für dich selbst.                                                                                                                                            |
| `/economy msg_drop_msg disable`                                                            | Deaktiviere Benachrichtigungen über Nachrichten-Drops für dich selbst (du erhältst weiterhin Drops, nur ohne Benachrichtigungen).                                                                               |
| `/economy add user:<User> amount:<Integer>`                                                | (Nur Administratoren) Füge dem Guthaben eines Nutzers Währung hinzu. Erfordert aktivierte Cheats.                                                                                                               |
| `/economy remove user:<User> amount:<Integer>`                                             | (Nur Administratoren) Ziehe Währung vom Guthaben eines Nutzers ab. Erfordert aktivierte Cheats.                                                                                                                 |
| `/economy set user:<User> balance:<Integer>`                                               | (Nur Administratoren) Setze das Guthaben eines Nutzers auf einen spezifischen Betrag. Erfordert aktivierte Cheats.                                                                                              |
| `/economy destroy [confirm:<Boolean>]`                                                     | (Nur Administratoren) Löscht alle Kontostände, Shop-Artikel, Cooldowns und Drop-Einstellungen. Läuft nur mit `confirm` auf true. Erfordert aktivierte Cheats.                                                   |
| `/shop add item-name:<Text> item-id:<Text> price:<Integer> role:<Role>`                    | (Nur Shop-Verwalter) Erstelle einen neuen Shop-Artikel mit einem Namen, einer ID, einem Preis und einer Rollen-Belohnung.                                                                                       |
| `/shop buy [item-name:<Text>] [item-id:<Text>]`                                            | Kaufe einen Artikel aus dem Shop nach Name oder ID. Die mit dem Artikel verknüpfte Rolle wird dir zugewiesen.                                                                                                   |
| `/shop list`                                                                               | Sieh dir alle verfügbaren Artikel im Shop an.                                                                                                                                                                   |
| `/shop delete [item-name:<Text>] [item-id:<Text>]`                                         | (Nur Shop-Verwalter) Lösche einen Shop-Artikel nach Name oder ID.                                                                                                                                               |
| `/shop edit item-id:<Text> [item-new-name:<Text>] [new-price:<Integer>] [new-role:<Role>]` | (Nur Shop-Verwalter) Bearbeite den Namen, den Preis oder die Rolle eines existierenden Shop-Artikels.                                                                                                           |
| `View Balance` (Nutzer-Kontextmenü)                                                        | Zeigt den Kontostand eines Mitglieds an. Funktioniert wie `/economy balance`.                                                                                                                                   |
| `Rob User` (Nutzer-Kontextmenü)                                                            | Raubt diesen Nutzer aus. Funktioniert wie `/economy rob`.                                                                                                                                                       |
| `Add Money` (Nutzer-Kontextmenü)                                                           | (Nur Admins) Fügt dem Kontostand eines Nutzers Geld hinzu. Öffnet ein Formular für den Betrag. Funktioniert wie `/economy add`. Erfordert, Wirtschafts-Administrator zu sein.                                   |
| `Remove Money` (Nutzer-Kontextmenü)                                                        | (Nur Admins) Entfernt Geld vom Kontostand eines Nutzers. Öffnet ein Formular für den Betrag. Funktioniert wie `/economy remove`. Erfordert, Wirtschafts-Administrator zu sein.                                  |
| `Set Balance` (Nutzer-Kontextmenü)                                                         | (Nur Admins) Legt den Kontostand eines Nutzers fest. Öffnet ein Formular für den Betrag. Funktioniert wie `/economy set`. Erfordert, Wirtschafts-Administrator zu sein.                                         |

Kontextmenü-Befehle sind standardmäßig ausgeschaltet. Siehe [Kontextmenü-Befehle einrichten](/de/docs/custom-bot/commands#context-menus), um sie zu aktivieren.

## Konfiguration {#configuration}

Dieses Modul verfügt über mehrere Konfigurationsdateien. Bitte überprüfe diese unten.

### Modul-Konfiguration {#configuration-config}

In dieser Konfigurationsdatei kannst du das Modul einrichten. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=economy-system%7Cconfigs%2Fconfig).

| Feld                                          | Beschreibung                                                                                                            |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Administratoren                               | Nutzer-IDs der Personen, die Admin-Aktionen ausführen dürfen. Bot-Operatoren haben diese Berechtigung immer.            |
| Cheats erlauben                               | Admins dürfen Kontostände erhöhen, verringern und setzen (Standard: aus). Für ein faires System nicht empfohlen.        |
| Eigenen Kontostand bearbeiten erlauben        | Admins dürfen auch den eigenen Kontostand ändern (Standard: aus). Nicht empfohlen.                                      |
| Shop-Verwaltung                               | Nutzer-IDs der Personen, die Shop-Artikel anlegen, bearbeiten und löschen dürfen. Bot-Operatoren dürfen das immer.      |
| Startgeld                                     | Damit beginnt ein neues Konto (Standard: 100). Der Betrag liegt auf der Bank.                                           |
| Währungsbezeichnung                           | Der Name deiner Währung.                                                                                                |
| Symbol der Währung                            | Symbol oder Emoji neben den Beträgen (Standard: 💰).                                                                    |
| Minimaler / Maximaler Arbeitslohn             | So viel bringt `/economy work` (Standard: 20 bis 100).                                                                  |
| Arbeits-Cooldown                              | Minuten zwischen zwei Arbeitseinsätzen (Standard: 20).                                                                  |
| Minimales / Maximales Verbrechensgeld         | So viel bringt ein geglücktes Verbrechen (Standard: 100 bis 1000).                                                      |
| Verbrechens-Cooldown                          | Minuten zwischen zwei Verbrechen (Standard: 30).                                                                        |
| Raub-Prozentsatz                              | Anteil am Barbestand der anderen Person, der geraubt wird (Standard: 10).                                               |
| Maximale Raubbeute                            | Obergrenze je Raub (Standard: 400).                                                                                     |
| Raub-Cooldown                                 | Minuten zwischen zwei Raubzügen (Standard: 60).                                                                         |
| Ranglisten-Kanal                              | Kanal für die sich selbst aktualisierende Bestenliste (Top 10 nach Barbestand plus Bank). Leer lassen zum Deaktivieren. |
| Shop-Kanal                                    | Kanal für die sich selbst aktualisierende Shop-Nachricht. Leer lassen zum Deaktivieren.                                 |
| Von Nachrichten-Drops ausgeschlossene Kanäle  | Kanäle ohne Message-Drops.                                                                                              |
| Nachrichten-Drop-Chance                       | Mit einer Chance von 1 zu diesem Wert bringt eine Nachricht einen Drop (Standard: 25). 0 schaltet Drops ab.             |
| Minimaler / Maximaler Nachrichten-Drop-Betrag | Höhe eines Drops (Standard: 5 bis 50).                                                                                  |
| Tägliche Belohnung                            | Betrag für `/economy daily` (Standard: 25).                                                                             |
| Wöchentliche Belohnung                        | Betrag für `/economy weekly` (Standard: 100).                                                                           |
| Öffentliche Befehlsantworten                  | Wenn aktiv, sehen alle die Antworten auf Befehle (Standard: aus).                                                       |

### Modul-Nachrichten {#configuration-strings}

In dieser Konfigurationsdatei kannst du die Nachrichten anpassen, die von diesem Modul gesendet werden. Öffne sie in deinem [Dashboard](https://scnx.app/de/glink?page=bot/configuration?file=economy-system%7Cconfigs%2Fstrings).

| Feld                                                                    | Beschreibung                                                                                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nicht gefunden Nachricht                                                | Die Nachricht, die angezeigt wird, wenn ein Shop-Artikel nicht gefunden werden kann.                                                                                                                                                                                                                                                                             |
| Nicht genug Geld                                                        | Die Nachricht, die angezeigt wird, wenn ein Nutzer nicht über genügend Guthaben verfügt, um einen Gegenstand zu kaufen.                                                                                                                                                                                                                                          |
| Shop-Nachricht                                                          | Das Embed, das im Shop-Kanal angezeigt wird und alle verfügbaren Artikel auflistet.                                                                                                                                                                                                                                                                              |
| Item Text                                                               | Das Format, das für die Darstellung der einzelnen Artikel in der Shop-Nachricht verwendet wird.                                                                                                                                                                                                                                                                  |
| Cooldown                                                                | Die Nachricht, die angezeigt wird, wenn ein Nutzer versucht, einen Befehl zu verwenden, während die Abklingzeit noch aktiv ist.                                                                                                                                                                                                                                  |
| Arbeit-Erfolgsnachrichten                                               | Eine Liste von Nachrichten, die zufällig angezeigt werden, wenn ein Nutzer erfolgreich die Arbeit abgeschlossen hat.                                                                                                                                                                                                                                             |
| Verbrechen-Erfolgsnachrichten                                           | Eine Liste von Nachrichten, die zufällig angezeigt werden, wenn ein Nutzer erfolgreich ein Verbrechen begangen hat.                                                                                                                                                                                                                                              |
| Verbrechen-Fehlschlagnachrichten                                        | Eine Liste von Nachrichten, die zufällig angezeigt werden, wenn ein Nutzer beim Begehen eines Verbrechens scheitert.                                                                                                                                                                                                                                             |
| Raub-Erfolgsnachricht                                                   | Die Nachricht, die angezeigt wird, wenn ein Nutzer erfolgreich einen anderen Nutzer ausraubt.                                                                                                                                                                                                                                                                    |
| Ranglisten-Embed                                                        | Passe das Erscheinungsbild des Leaderboard-Embeds an.                                                                                                                                                                                                                                                                                                            |
| Tägliche-Belohnung-Nachricht                                            | Die Nachricht, die angezeigt wird, wenn ein Nutzer erfolgreich seine tägliche Belohnung abgeholt hat.                                                                                                                                                                                                                                                            |
| Wöchentliche-Belohnung-Nachricht                                        | Die Nachricht, die angezeigt wird, wenn ein Nutzer erfolgreich seine wöchentliche Belohnung abgeholt hat.                                                                                                                                                                                                                                                        |
| Kontostand-Antwort                                                      | Das Embed, das angezeigt wird, wenn ein Nutzer sein aktuelles Guthaben abfragt.                                                                                                                                                                                                                                                                                  |
| Nutzer nicht gefunden                                                   | Die Nachricht, die angezeigt wird, wenn der angegebene Nutzer nicht gefunden werden konnte.                                                                                                                                                                                                                                                                      |
| Kaufnachricht                                                           | Die Nachricht, die angezeigt wird, wenn ein Nutzer erfolgreich einen Artikel im Shop gekauft hat.                                                                                                                                                                                                                                                                |
| Item-erstellt-Nachricht                                                 | Die Nachricht, die angezeigt wird, wenn ein neuer Shop-Artikel erfolgreich erstellt wurde.                                                                                                                                                                                                                                                                       |
| Item-gelöscht-Nachricht                                                 | Die Nachricht, die angezeigt wird, wenn ein Shop-Artikel erfolgreich gelöscht wurde.                                                                                                                                                                                                                                                                             |
| Item-bearbeitet-Nachricht                                               | Die Nachricht, die angezeigt wird, wenn ein Shop-Artikel erfolgreich bearbeitet wurde.                                                                                                                                                                                                                                                                           |
| Einzahlungsnachricht                                                    | Die Nachricht, die angezeigt wird, wenn ein Nutzer erfolgreich Währung auf sein Bankkonto einzahlt.                                                                                                                                                                                                                                                              |
| Abhebungsnachricht                                                      | Die Nachricht, die angezeigt wird, wenn ein Nutzer erfolgreich Geld von seinem Bankkonto abhebt.                                                                                                                                                                                                                                                                 |
| Nachrichten-Drop-Nachricht                                              | Ein Array benutzerdefinierter Nachrichten, die gesendet werden, wenn ein Nutzer einen Nachrichten-Drop erhält - für jeden Drop wird zufällig eine ausgewählt. Unterstützt vollständige Embed-Formatierung und den Platzhalter `%earned%` (der verdiente Betrag inklusive Währungssymbol). Leer lassen, um auf die integrierte Standardnachricht zurückzugreifen. |
| Erneutkaufen Nachricht                                                  | Die Nachricht, die angezeigt wird, wenn ein Nutzer versucht, einen Artikel zu kaufen, den er bereits in seinem Inventar besitzt.                                                                                                                                                                                                                                 |
| mehrere Treffer                                                         | Die Nachricht, die angezeigt wird, wenn eine Suchanfrage im Shop mehrere Treffer erzielt hat und der Nutzer eine genauere Auswahl treffen muss.                                                                                                                                                                                                                  |
| keine Treffer                                                           | Die Nachricht, die angezeigt wird, wenn kein Artikel im Shop mit dem eingegebenen Suchbegriff übereinstimmt.                                                                                                                                                                                                                                                     |
| Item Duplikat                                                           | Die Nachricht, die angezeigt wird, wenn versucht wird, einen Shop-Artikel mit einer ID oder einem Namen zu erstellen, die bereits im System existieren.                                                                                                                                                                                                          |
| Keine Zahl, Ungültiger Betrag, Nachrichten-Drop aktiviert / deaktiviert | Antworten bei falschen Beträgen und bei `/economy msg_drop_msg`.                                                                                                                                                                                                                                                                                                 |

## Fehlerbehebung {#troubleshooting}

<details>
  <summary>Alle Kontostände und der Shop sind weg. Lässt sich das wiederherstellen?</summary>

<code>/economy destroy</code> löscht alle Kontostände, Shop-Artikel, Cooldowns und Drop-Einstellungen. Weder Bot noch Dashboard können das rückgängig machen, und Server-Backups enthalten diese Daten nicht. Damit es nicht wieder passiert, schalte "Allow Cheats" aus oder halte die Liste der Economy-Administratoren kurz.

</details>

<details>
  <summary>Das Leaderboard- oder Shop-Embed wird nicht angezeigt</summary>
  <ul>
    <li>Stelle sicher, dass der konfigurierte Kanal existiert und der Bot über die Berechtigungen <code>Kanal anzeigen</code>, <code>Nachrichten senden</code>, <code>Links einbetten</code>, und <code>Nachrichten verwalten</code> verfügt.</li>
    <li>Vergewissere dich, dass die Kanal-ID korrekt konfiguriert ist.</li>
  </ul>
</details>

<details>
  <summary>Shop-Rollen werden nicht vergeben</summary>
  <ul>
    <li>Stelle sicher, dass der Bot über die Berechtigung <code>Rollen verwalten</code> verfügt.</li>
    <li>Stelle sicher, dass die Rolle des Bots in der Rollenhierarchie des Servers über den Rollen steht, die als Belohnung für Shop-Artikel konfiguriert sind.</li>
  </ul>
</details>

<details>
  <summary>Admin-Befehle sind nicht verfügbar</summary>

Admin-Befehle (add, remove, set, destroy) sind nur verfügbar, wenn „Cheats erlauben" in der Modulkonfiguration aktiviert ist. Aktiviere diese Einstellung, wenn Administratoren die Kontostände der Benutzer verwalten sollen.

</details>

## Warum können meine Admins kein Geld geben oder abziehen? {#no-admin-actions}

Beides muss zutreffen: "Cheats erlauben" ist an, und die Nutzer-ID steht bei "Administratoren". Eine Discord-Adminrolle allein reicht nicht. Um den eigenen Kontostand zu ändern, braucht es zusätzlich "Eigenen Kontostand bearbeiten erlauben".

## Warum ist mein Log-Kanal voller Economy-Meldungen? {#log-spam}

Jeder Nachrichten-Drop wird auch im Log-Kanal deines Bots vermerkt. Erhöhe die Zahl bei "Nachrichten-Drop-Chance", damit Drops seltener werden, oder setze sie auf `0`, um Drops abzuschalten.

## Gespeicherte Daten {#data-usage}

Folgende Daten werden gespeichert:

Für jeden Nutzer:

- Die Discord-Benutzer-ID
- Der aktuelle Kontostand und Bankbetrag
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Für jeden Cooldown:

- Die Discord-Benutzer-ID und der Befehlsname
- Der Zeitstempel der letzten Befehlsnutzung
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Für jeden Shop-Artikel:

- Die Artikel-ID, der Name, der Preis und die zugewiesene Rolle
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Für jede Abmeldung von Nachrichten-Drops:

- Die Discord-Benutzer-ID von Benutzern, die Drop-Benachrichtigungen deaktiviert haben
- Metadaten über den Eintrag (Erstellungsdatum und Datum der letzten Aktualisierung)

Um alle von diesem Modul gespeicherten Daten zu löschen, [setze die Modul-Datenbank zurück](/de/docs/custom-bot/additional-features/#reset-module-database).
