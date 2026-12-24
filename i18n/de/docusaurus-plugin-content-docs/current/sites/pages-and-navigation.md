---
sidebar_position: 2.5
title: Seiten und Navigationsmenü
description: "Seiten in SCNX Sites anlegen, umbenennen, sortieren und löschen, die Adresse einer Seite mit Weiterleitung ändern, Ordner nutzen und das Menü deiner Website bauen."
---

# Seiten und Navigationsmenü

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

Hier geht es um zwei Ansichten deines Website-Baukastens. Beide findest du im Bereich **Sites** in der Seitenleiste deines Servers:

- **Seiten** - Seiten anlegen, öffnen, sortieren, ordnen und löschen.
- **Navigation** - das Menü bauen, das deine Besucher sehen.

Für beides brauchst du Bearbeitungszugriff auf die Website, siehe [Wer darf eine Website bearbeiten?](/docs/sites/intro#permissions). Änderungen landen in deinem Entwurf und sind für Besucher erst nach deiner nächsten [Veröffentlichung](/docs/sites/publishing) sichtbar.

## Wo verwalte ich meine Seiten? {#pages}

Öffne **Seiten** in der Seitenleiste oder über die obere Leiste des Editors. Jede Seite deiner Website zeigt Titel, Adresse, Layout und Tags, dazu Markierungen wie **Start** für die Startseite und **Ohne Navigation** für Seiten ohne Menü und Fußzeile.

![Die Seite Seiten mit allen Seiten, ihren Adressen und Layouts](@site/docs/assets/sites/de/pages-list.png)

| Du möchtest                          | So geht's                                                                                |
| ------------------------------------ | ---------------------------------------------------------------------------------------- |
| Eine Seite anlegen                   | **Neue Seite**, siehe [Seite anlegen](#add-page)                                         |
| Den Inhalt bearbeiten                | **Im Editor öffnen**                                                                     |
| Titel, Adresse oder Layout ändern    | **Einstellungen** im Menü der Seite, oder klick auf ihren Titel                          |
| Eine Seite löschen                   | **Seite löschen** im Menü der Seite. Die Startseite lässt sich nicht löschen.            |
| Die Reihenfolge ändern               | Seite am Griff ziehen oder **Umsortieren** für Buttons zum Verschieben                    |
| Eine Seite finden                    | Nach Titel, Adresse oder Tag suchen oder nach Tag filtern                                |
| Viele Seiten auf einmal ändern       | Seiten anhaken, siehe [Mehrere Seiten auf einmal ändern](#bulk)                          |

Du kannst zwischen **Karten** und **Liste** wechseln und nach **Manuelle Reihenfolge**, **Name** oder **Zuletzt bearbeitet** sortieren. Umsortieren geht nur in der manuellen Reihenfolge ohne Suche und ohne Tag-Filter. Diese Reihenfolge ist auch die deiner Seiten in der Sitemap. Dein Menü ändert sich dadurch nicht.

Deine Startseite ist immer die Seite unter `/`, also das, was Besucher beim Öffnen deiner Adresse sehen. Eine andere Seite kann nicht zur Startseite werden. Wenn Besucher woanders landen sollen, ändere den Inhalt der Startseite.

## Wie lege ich eine neue Seite an? {#add-page}

1. Öffne **Seiten** und klick auf **Neue Seite**.
2. Gib einen Titel ein. Die Adresse wird für dich ausgefüllt, du kannst sie ändern.
3. Wähle bei Bedarf einen Ordner und erstelle die Seite.

Du kannst Seiten auch über den [Seitenwechsler](/docs/sites/editor#page-switcher) im Editor anlegen. Adressen bestehen aus Kleinbuchstaben, Zahlen und Bindestrichen, mit `/` legst du eine Seite unter eine andere Adresse, siehe [Verschachtelte Adressen](#nested-addresses). Der erste Teil darf nicht `blog`, `search`, `embeds`, `api` oder `cdn-cgi` sein, weil deine Website diese selbst nutzt.

## Kann ich die Adresse einer Seite ändern? {#change-address}

Ja, außer bei der Startseite, die immer unter `/` liegt. Öffne die **Einstellungen** der Seite, klick auf **Adresse ändern**, gib die neue Adresse ein und bestätige.

- **Weiterleitung.** Ist die Seite schon veröffentlicht, wirst du gefragt, ob du eine Weiterleitung von der alten Adresse anlegen willst, damit alte Links und Lesezeichen weiter funktionieren. Ohne Weiterleitung funktioniert die alte Adresse nach deiner nächsten Veröffentlichung nicht mehr. Ist deine [Liste an Weiterleitungen](/docs/sites/small-features#redirects) voll, musst du zuerst eine entfernen.
- **Menü und Fußzeile.** Links zur alten Adresse in Navigation und Fußzeile werden für dich angepasst.
- **Links im Inhalt.** Links in Seiten und Beiträgen bleiben unverändert. Der Dialog listet die gefundenen auf, damit du sie korrigieren kannst.
- **Live gehen.** Die neue Adresse gilt ab der Veröffentlichung.

### Verschachtelte Adressen {#nested-addresses}

Eine Adresse kann `/` enthalten, zum Beispiel `/team/simon` oder `/partner/acme/docs`. Den ersten Schrägstrich kannst du beim Tippen weglassen. Jeder Teil beginnt und endet mit einem Buchstaben oder einer Zahl.

- **Keine übergeordnete Seite nötig.** `/team/simon` funktioniert auch ohne Seite unter `/team`. Diese Adresse gibt es erst, wenn du die Seite anlegst.
- **Reservierte Anfänge.** Eine Adresse darf nicht mit `blog`, `search`, `embeds`, `api` oder `cdn-cgi` beginnen, auch nicht verschachtelt wie `blog/news`.
- **Unterseiten sind eigene Seiten.** Änderst du die Adresse einer übergeordneten Seite, bleiben die Adressen darunter gleich.

## Wie sortiere ich Seiten in Ordner? {#folders}

Ordner helfen nur dir, die Ansicht **Seiten** übersichtlich zu halten. Besucher sehen sie nie, und Adressen ändern sich dadurch nicht.

- Klick auf **Neuer Ordner**, gib ihm einen Namen und zieh Seiten darauf. Den Ordner kannst du auch in den Seiteneinstellungen wählen.
- Wähle einen Ordner aus, um ihn umzubenennen, zu verschieben oder zu löschen. Beim Löschen bleiben die Seiten erhalten und landen unter **Ohne Ordner**.
- Die Startseite kann nicht in einen Ordner.
- **Automatisch sortieren** schlägt Ordner für Seiten vor, deren Adressen gleich beginnen, zum Beispiel `team/`. Erst nach deiner Bestätigung ändert sich etwas, und du kannst es rückgängig machen.

## Wofür sind die Seiten-Tags? {#tags}

Tags sind deine eigenen Etiketten, um Seiten in der Ansicht **Seiten** zu finden, zum Beispiel `bewerbung`. Du setzt sie auf der Seitenkarte oder in den Seiteneinstellungen und kannst danach suchen oder filtern. Besucher sehen sie nie.

## Wie ändere ich mehrere Seiten auf einmal? {#bulk}

Hake die Seiten an und nutze die Leiste, die erscheint: **In Ordner verschieben**, **Tags hinzufügen**, **Tags entfernen**, **Layout**, **Navigation** (Menü und Fußzeile ein- oder ausblenden) oder **Löschen**. Die Startseite wird übersprungen, wo eine Aktion bei ihr nicht geht. Löschen entfernt Seiten aus deinem Entwurf, prüf also deine Auswahl. [Zurücksetzen](/docs/sites/publishing#versions) ändert, was Besucher sehen, bringt gelöschte Seiten aber nicht in deinen Entwurf zurück.

## Kann eine Seite schmaler sein oder ohne Menü? {#layout}

Ja, in den **Einstellungen** der Seite unter **Layout**:

- **Inhaltsbreite** - **Standard** oder **Kompakt**, eine schmale, zentrierte Spalte.
- **Navigation und Fußzeile ausblenden** - entfernt Menü, Fußzeile und Ankündigungsleiste nur auf dieser Seite.

Beides ist unabhängig voneinander. Zusammen ergibt das eine [Link-in-Bio-Seite](/docs/sites/small-features#link-in-bio).

## Warum hat eine Seite ein Symbol mit kaputtem Link? {#orphan-pages}

Kein Menüpunkt verweist auf sie („Kein Navigationseintrag verweist auf diese Seite.“), Besucher kommen also nicht über dein Menü dorthin. Ein Hinweis über der Liste zählt solche Seiten und bietet **Zum Menü hinzufügen** an. Das ist nur ein Tipp. Eine Seite, die du über einen Button verlinkst, bekommt das Symbol trotzdem, was in Ordnung ist, wenn du das so willst.

## Wie baue ich das Menü meiner Website? {#navigation}

Öffne **Navigation** in der Seitenleiste oder über die obere Leiste des Editors, füge Menüpunkte hinzu und klick auf **Navigation speichern**.

![Der Navigations-Editor mit einer Gruppe Community, die drei Seiten enthält](@site/docs/assets/sites/de/navigation.png)

### Kann das Menü an der Seite stehen? {#navigation-layout}

Ja. Unter **Layout** wählst du **Obere Leiste** (eine Leiste oben auf jeder Seite) oder **Seitenleiste** (eine Spalte links, Gruppen klappen direkt dort auf). Das gilt am Computer. Auf dem Handy ist das Menü immer ein Button oben.

### Logo {#navigation-logo}

Unter **Logo** legst du fest, was am Anfang deines Menüs steht: **Logo-Text**, ein **Logo-Bild** aus der Bildbibliothek deines Servers oder beides. Mit Logo-Bild wählst du die **Logo-Größe**: **Klein**, **Mittel (Standard)** oder **Groß**. Du kannst auch das Logo in der Editor-Vorschau anklicken.

Mit den **Header-Farben** bekommt dein Header eigene Hintergrund- und Textfarben. Was auf **Standard** bleibt, folgt deinem Design.

### Menüpunkte {#navigation-items}

| Button                       | Was er hinzufügt                                                                                                                                                         |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Seiten-Link hinzufügen**   | Einen Link zu einer deiner Seiten. **Blog** findest du unter **Eingebaute Seiten**. Du kannst auch auf einen Abschnitt zeigen, siehe [Auf einen Abschnitt verlinken](/docs/sites/editor#section-links). |
| **Externen Link hinzufügen** | Einen Link zu einer anderen Website, etwa `https://example.com`. `mailto:` und `tel:` funktionieren auch. Externe Links öffnen in einem neuen Tab.                        |
| **Gruppe hinzufügen**        | Einen Behälter für mehrere Links. Am Computer ein Dropdown (in der Seitenleiste klappt er auf). Eine Gruppe verlinkt selbst nirgendwohin.                                |

Jeder Menüpunkt braucht einen Menütext. Die Reihenfolge hier ist die, die Besucher sehen. Mit den Pfeilen verschiebst du Einträge, mit den Einrück-Buttons in die Gruppe darüber oder wieder heraus. Gruppen können keine Gruppen enthalten, und die Ansicht sagt dir, wenn die oberste Ebene oder eine Gruppe voll ist. Entfernst du eine Gruppe, verschwinden ihre Menüpunkte, deine Seiten bleiben.

### Call-to-Action-Button {#navigation-cta}

Unter **Call-to-Action** fügst du optional einen Button zum Menü hinzu, zum Beispiel „Tritt unserem Discord bei“. Er braucht **Schaltflächentext** und **Schaltflächen-Link**, sonst wird er nicht angezeigt. Du kannst **Button-Stil** (**Primär**, **Sekundär** oder **Umriss**), ein Icon mit **Icon-Position** und **Icon-Farbe** sowie eigene **Button-Farbe** und **Button-Schrift** wählen. Siehe [Buttons](/docs/sites/editor#buttons).

### Speichern und veröffentlichen {#navigation-save}

Klick auf **Navigation speichern**. Unter **Vor dem Speichern beheben** steht, was das Speichern verhindert, zum Beispiel ein Punkt ohne Menütext. Unter **Bitte prüfen** steht, was gespeichert wird, aber wahrscheinlich ein Versehen ist:

- eine leere Gruppe (sie erscheint nicht auf deiner Website),
- ein Punkt, der auf eine Seite oder einen Abschnitt zeigt, die es nicht mehr gibt,
- ein externer Link, der mit einem Schrägstrich beginnt (nimm stattdessen einen Seiten-Link),
- ein Linktyp, den deine Website nicht öffnen kann (der Punkt fehlt dann im Menü).

Besucher sehen das neue Menü nach deiner nächsten Veröffentlichung.

## Probleme lösen {#troubleshooting}

**Meine neue Seite oder mein Menüpunkt fehlt auf der Live-Website.**
Seiten, Seitenlayout und Menü gehören zum Entwurf. Klick im Editor auf **Veröffentlichen**, siehe [Veröffentlichen & live gehen](/docs/sites/publishing).

**Die neue Seite gibt es, aber Besucher finden sie nicht.**
Eine neue Seite steht nicht automatisch im Menü. Füge sie unter **Navigation** mit **Seiten-Link hinzufügen** ein.

**„Eine Seite mit dieser Adresse existiert bereits.“ oder „Eine andere Seite nutzt diese Adresse schon.“**
Wähle eine andere Adresse oder ändere zuerst die Adresse der anderen Seite.

**„Adressen, die mit ... beginnen, sind für die eigenen Seiten deiner Website reserviert.“**
Der erste Teil der Adresse ist `blog`, `search`, `embeds`, `api` oder `cdn-cgi`. Nimm einen anderen, zum Beispiel `news` statt `blog`.

**Ich kann Seiten nicht in eine neue Reihenfolge ziehen.**
Stell die Sortierung auf **Manuelle Reihenfolge** und entferne Suche und Tag-Filter.

**Ein alter Link auf meine Seite funktioniert nicht mehr.**
Du hast die Adresse ohne Weiterleitung geändert. Lege sie unter [Weiterleitungen](/docs/sites/small-features#redirects) selbst an.

## Verwandte Seiten {#related}

- [Der Editor](/docs/sites/editor)
- [Ankündigungsleiste, Weiterleitungen & Link-in-Bio](/docs/sites/small-features)
- [Veröffentlichen & live gehen](/docs/sites/publishing)
