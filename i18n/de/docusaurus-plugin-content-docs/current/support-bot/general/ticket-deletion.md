---
sidebar_position: 5.7
title: "Tickets löschen: einzeln oder automatisch"
sidebar_label: "Tickets löschen"
description: Lösche geschlossene Support-Tickets samt Anhängen im Dashboard, entferne alte Tickets automatisch und lösche archivierte Ticket-Themen.
---

# Tickets löschen

Du kannst geschlossene Tickets auf der Seite [Tickets](https://scnx.app/glink?page=support-system/tickets) in deinem Dashboard löschen oder sie nach einer bestimmten Zeit automatisch von deinem Bot löschen lassen. Das funktioniert für Modmail, das Ticket-System, Forum-Support und Voice-Support. Offene Tickets werden nie gelöscht.

## Festlegen, was gelöscht wird {#modes}

| Option              | Was gelöscht wird                                                                                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nur Inhalte löschen | Nachrichten, Anhänge, Transkripte, Formularantworten, KI-Zusammenfassungen und schriftliches Feedback. Die Tickets bleiben in der Ticketliste und in deinen [Statistiken](/de/docs/support-bot/general/analytics) erhalten. |
| Alles löschen       | Die Tickets mit allen Inhalten und Bewertungen. Sie werden auch aus deinen Statistiken entfernt.                                                                                                                            |

:::caution
Das Löschen kann nicht rückgängig gemacht werden. Tickets, deren Inhalt gelöscht wurde, können nicht wieder geöffnet werden.
:::

## Nur die Daten auf modmail.net löschen {#delete-modmail-net-data}

Willst du entfernen, was dein Support-Bot auf [modmail.net](/docs/support-bot/general/modmail-net) hochgeladen hat (etwa Logs und Zugriffslinks), ohne den Bot oder deine Tickets zu löschen: Öffne das Dashboard des Support-Bots, klicke im Status-Bereich auf "Mehr Optionen" und nutze **modmail.net-Daten löschen**. Das ist nur für Server-Owner und Co-Owner sichtbar. Vorhandene Links funktionieren dann nicht mehr, die modmail.net-Funktionen werden abgeschaltet und der Bot startet neu. Der Bot sollte dabei online sein.

## Einzelne Tickets löschen {#delete-tickets}

1. Öffne die Seite [Tickets](https://scnx.app/glink?page=support-system/tickets) und wechsle zum Tab **Geschlossen**.
2. Wähle die Tickets aus, die du löschen möchtest. Du kannst bis zu 100 Tickets auf einmal auswählen.
3. Klicke auf **Löschen...** und [lege fest, was gelöscht wird](#modes).
4. Bestätige, dass das Löschen nicht rückgängig gemacht werden kann, und klicke auf den roten Button.

![Zwei ausgewählte Tickets auf der Seite Tickets](@site/docs/assets/support-bot/tickets-selection-de.png)

Du kannst das Fenster schließen, während dein Bot die Tickets löscht. Wurde ein Ticket vor weniger als 5 Minuten geschlossen, warte noch einen Moment, bevor du es löschst.

![Dialog zur Auswahl, was gelöscht werden soll](@site/docs/assets/support-bot/tickets-delete-dialog-de.png)

## Alle Tickets eines Nutzers löschen {#delete-by-user}

Öffne das Menü neben einem Ticket, klicke auf **Alle Tickets dieses Nutzers löschen...** und wähle die Support-Systeme aus. Bevor etwas gelöscht wird, siehst du, wie viele geschlossene Tickets der Nutzer hat.

Es werden nur Tickets gelöscht, die der Nutzer selbst geöffnet hat. Offene Tickets werden übersprungen, und Nachrichten des Nutzers in Tickets anderer Mitglieder bleiben erhalten. Wenn du **Alles löschen** wählst, werden auch die Bewertungen des Nutzers gelöscht.

## Automatisches Löschen {#automatic-deletion}

Dein Bot kann alte Tickets automatisch löschen. Standardmäßig ist das ausgeschaltet.

1. Öffne die Seite [Tickets](https://scnx.app/glink?page=support-system/tickets) und klicke oben auf **Automatisches Löschen**.
2. Schalte es für jedes Support-System ein, in dem alte Tickets gelöscht werden sollen.
3. Gib ein, nach wie vielen Tagen Tickets gelöscht werden, gezählt ab dem Tag, an dem sie geschlossen wurden. Du kannst 7 bis 3650 Tage eingeben.
4. [Lege fest, was gelöscht wird](#modes). Die Seite zeigt dir, wie viele Tickets das aktuell betrifft.
5. Klicke auf **Speichern**. Wenn dich die Seite dazu auffordert, lade deinen Bot neu, um die Einstellungen zu übernehmen.

![Einstellungen zum automatischen Löschen für jedes Support-System](@site/docs/assets/support-bot/tickets-retention-de.png)

Dein Bot löscht alte Tickets jede Nacht und etwa 10 Minuten nach dem Start. Dabei löscht er jeweils bis zu 2000 Tickets pro Support-System. Bei sehr vielen alten Tickets kann es daher mehrere Tage dauern.

Das automatische Löschen gilt auch für gleich alte Bewertungen, einschließlich anonymer Bewertungen.

## Was nicht gelöscht wird {#not-deleted}

- **Nachrichten auf Discord:** Ticket-Kanäle, Forenbeiträge, Log-Nachrichten und Direktnachrichten bleiben erhalten. Links zu gelöschten Transkripten funktionieren nicht mehr.
- **Dateien, die an anderer Stelle verwendet werden:** Anhänge werden auch aus dem [Dateispeicher](/de/docs/scnx/guilds/files/) deines Servers gelöscht. Ältere Anhänge und Dateien, die noch an anderer Stelle verwendet werden, bleiben möglicherweise erhalten.
- **Anonymes Feedback:** Es kann keinem Ticket und keinem Nutzer zugeordnet werden. Deshalb wird es nur durch das automatische Löschen entfernt.

## Ticket-Themen löschen {#delete-topics}

In Modmail und im Ticket-System kannst du Themen löschen, sobald sie archiviert sind.

1. Archiviere das Thema auf der Themen-Seite und speichere deine Änderungen.
2. Öffne **Archivierte Themen** und klicke neben dem Thema auf **Löschen**.
3. Prüfe, welche Einstellungen das Thema verwenden, und klicke auf **Thema löschen**.

![Dialog zum Löschen eines Ticket-Themas mit den Einstellungen, die es verwenden](@site/docs/assets/support-bot/topic-delete-dialog-de.png)

Der Bot entfernt das Thema aus anderen Einstellungen, zum Beispiel aus deinen Statistik-Kanälen. Kalendereinträge, die nur für dieses Thema gelten, musst du selbst anpassen. Der Dialog listet sie auf. Tickets aus dem Thema bleiben erhalten, als Thema wird dort "Gelöschtes Thema" angezeigt.

Wenn du ein Thema nur vor deinen Mitgliedern verbergen möchtest, archiviere es. Archivierte Themen erscheinen im Themenfilter der Seite Tickets nur, wenn du **Archivierte Themen anzeigen** auswählst.

## Berechtigungen {#permissions}

[Trusted Admins](/de/docs/scnx/guilds/trusted-admins) brauchen die Berechtigung **Support-Bot-Tickets löschen**, um Tickets zu löschen, und **Support-Bot-Tickets anzeigen**, um sie im Dashboard zu finden.
