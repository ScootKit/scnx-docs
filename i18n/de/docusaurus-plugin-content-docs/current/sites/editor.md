---
sidebar_position: 2
title: "SCNX Sites Editor: Seiten, Blöcke und Design"
description: "Referenz zum Editor von SCNX Sites: Aufbau, Seiten, Navigation, Block-Katalog, Design, Per-Klick-Gestaltung, Autosave, Vorschau und Veröffentlichen. Zum Nachschlagen der Optionen."
sidebar_label: "Der Editor-Arbeitsbereich"
---

# Der Editor-Arbeitsbereich

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

Der Editor ist ein bildschirmfüllender Arbeitsbereich, in dem du die Inhalte deiner Seiten baust, deine Website gestaltest und sie veröffentlichst. Öffne ihn mit **Editor öffnen** in der Sites-Übersicht oder über **Editor** im Sites-Bereich der Seitenleiste deines Servers.

Ein paar Dinge liegen neben dem Editor, als eigene Einträge in der Seitenleiste: **Seiten** zum Verwalten deiner Seiten, **Navigation** für dein Menü, dazu Blog, Formulare, Domains, Einstellungen und Statistiken. Diese Seite beschreibt den Editor, den Bildschirm [Seiten](#pages) und den Bildschirm [Navigation](#navigation). Die komplette Liste findest du unter [Dein Sites-Bereich](/docs/sites/intro#workspace).

## Der Aufbau {#layout}

![Der Editor mit Strukturliste, Vorschau und den Optionen des ausgewählten Blocks](@site/docs/assets/sites/de/editor-workspace.png)

Der Arbeitsbereich hat mehrere Bereiche:

- **Obere Leiste** - der Button **Zurück zum Dashboard**, dein Website-Name, Abkürzungen zu **Seiten**, **Navigation** und **Einstellungen**, der [Seitenwechsler](#page-switcher), die Buttons für Rückgängig und Wiederherstellen, die **Ansichts**-Umschaltung, das **Autosave**-Statusabzeichen, ein **Vorschau**-Button und der **Veröffentlichen**-Button.
- **Linke Leiste** - wechselt zwischen der **Struktur**-Liste der Blöcke auf der aktuellen Seite und zwei websiteweiten Panels: **Design** und **Footer & Leiste**. Die Panels schieben sich über die Strukturliste und verdecken nie die Seite, sodass du jede Änderung siehst, während du sie machst.
- **Mittlere Leinwand** - eine Live-Vorschau deiner Seite, gezeigt mit deiner echten Navigationsleiste und deinem Fußbereich. Klick im Menü oder Fußbereich der Vorschau auf einen Link, um zu dieser Seite zu wechseln, genau wie ein Besucher es tun würde. Klick auf ein Icon, ein Bild, einen Button oder das Logo, um es [direkt zu gestalten](#click-to-style).
- **Rechtes Panel** - die Optionen des gerade ausgewählten Blocks. Die meisten Texte bearbeitest du nicht hier (siehe [Inline-Bearbeitung](#inline-editing) unten). Dieses Panel enthält die übrigen Einstellungen wie Bilder, Links, Schalter, Layout und Hintergründe.

Auf kleineren Bildschirmen öffnen sich die Strukturliste und die Block-Optionen als Schubladen, damit die Leinwand den meisten Platz behält.

## Der Seitenwechsler {#page-switcher}

Der Seitenwechsler in der oberen Leiste zeigt die Adresse deiner Website und die Seite, die du gerade bearbeitest. Klick darauf, um alle Seiten mit ihren Adressen zu sehen und zu einer anderen zu springen.

Um hier eine Seite hinzuzufügen, klick unten in der Liste auf **Neue Seite**, gib einen Titel und eine Adresse ein und klick auf **Seite erstellen**. Die Adresse besteht aus Kleinbuchstaben, Zahlen und Bindestrichen, und mit einem `/` verschachtelst du sie, zum Beispiel `staff/simon` (siehe [verschachtelte Adressen](#nested-addresses)). Die Adresse kannst du später in den Seiteneinstellungen auf dem Bildschirm [Seiten](#pages) ändern. Der erste Teil einer Adresse darf nicht `blog`, `search`, `embeds`, `api` oder `cdn-cgi` sein, weil deine Website diese selbst nutzt. `embeds` ist für [verbundene Embeds](/docs/sites/small-features#embed-links).

Sobald du einen veröffentlichten Blog-Beitrag hast oder dein Menü auf deinen Blog verlinkt, zeigt der Wechsler auch **Blog**. Dort siehst du, wie dein Blog mit deinem aktuellen Design aussieht. Bearbeiten kannst du dort nichts, Beiträge schreibst du auf dem Blog-Bildschirm. Siehe [Blog & Ankündigungen](/docs/sites/blog).

## Seiten {#pages}

Öffne **Seiten** in der Seitenleiste (oder über die obere Leiste des Editors), um alle Seiten deiner Website zu sehen. Jede Zeile zeigt den Seitentitel und die Adresse, das Layout und Abzeichen wie **Start** für deine Startseite und **Ohne Navigation** für eine Seite ohne Navigation und Fußbereich.

![Die Seite Seiten mit allen Seiten, ihren Adressen und Layouts](@site/docs/assets/sites/de/pages-list.png)

Hier kannst du:

- **Seite hinzufügen** - ein Fenster mit Titel und Adresse. Es hilft auch bei [verschachtelten Adressen](#nested-addresses).
- **Im Editor öffnen** - direkt im Editor auf dieser Seite landen.
- **Umbenennen** - den Seitentitel ändern. Die Adresse bleibt gleich.
- **Einstellungen** - die Seiteneinstellungen öffnen, um die **Adresse** der Seite zu ändern (siehe [Adresse ändern](#change-address)).
- **Seitenlayout** - die **Inhaltsbreite** auf **Standard** oder **Kompakt** (eine schmale, zentrierte Spalte) stellen und **Navigation und Footer ausblenden** einschalten, um Navigationsleiste, Fußbereich und Ankündigungsleiste nur auf dieser Seite zu entfernen. Beide Einstellungen sind unabhängig voneinander. So baust du eine [Link-in-Bio-Seite](/docs/sites/small-features#link-in-bio).
- **Seite löschen** - eine Seite samt Inhalt entfernen. Deine Startseite kann nicht gelöscht werden.

Deine Startseite ist immer die Seite unter `/`, also die Seite, die Besucher sehen, wenn sie die Adresse deiner Website öffnen. Du kannst keine andere Seite zur Startseite machen. Wenn Besucher woanders landen sollen, änderst du einfach den Inhalt dieser Seite.

Zieh eine Seite an ihrem Griff, um die Reihenfolge zu ändern, oder klick über der Liste auf **Sortieren**, dann hat jede Seite Buttons zum Verschieben (siehe [Sortiermodus](#reorder-mode)). Die Reihenfolge auf diesem Bildschirm ist die Reihenfolge deiner Seiten in der Sitemap. Dein Menü ändert sie nicht: das baust du auf dem Bildschirm [Navigation](#navigation).

Die Adresse einer Seite kannst du später ändern, siehe [Adresse ändern](#change-address) weiter unten.

Änderungen an Seiten, auch die Layout-Einstellungen, kommen mit deiner nächsten Veröffentlichung bei den Besuchern an.

### Adresse ändern {#change-address}

Öffne auf dem Bildschirm Seiten die **Einstellungen** einer Seite und klick auf **Adresse ändern**. Gib die neue Adresse ein und bestätige. Deine Startseite bleibt immer unter `/`, ihre Adresse lässt sich deshalb nicht ändern.

- **Weiterleitung.** Ist die Seite schon veröffentlicht, wirst du gefragt, ob du eine Weiterleitung von der alten Adresse hinzufügen willst, damit alte Links und Lesezeichen weiter funktionieren. Ohne Weiterleitung funktioniert die alte Adresse nach deiner nächsten Veröffentlichung nicht mehr.
- **Menü und Fußzeile.** Links auf die alte Adresse in deiner Navigation und Fußzeile werden für dich angepasst.
- **Links in deinen Inhalten.** Links in deinen Seiten und Beiträgen ändern wir nicht. Das Fenster listet die gefundenen auf, damit du sie öffnen und anpassen kannst.
- **Live gehen.** Die neue Adresse gilt, sobald du veröffentlichst.

### Verschachtelte Adressen {#nested-addresses}

Eine Seitenadresse kann ein `/` enthalten, um Seiten zu verschachteln, zum Beispiel `/staff/simon` oder `/partner/acme/docs`. Den ersten Schrägstrich kannst du beim Tippen weglassen. Jeder Teil besteht aus Kleinbuchstaben, Zahlen und Bindestrichen und beginnt und endet mit einem Buchstaben oder einer Zahl.

- **Keine übergeordnete Seite nötig.** `/staff/simon` funktioniert auch ohne eine Seite unter `/staff`. Diese Adresse gibt es nur, wenn du auch diese Seite erstellst.
- **Vorschläge.** Auf dem Bildschirm Seiten schlägt das Fenster **Seite hinzufügen** die Präfixe vor, die deine bestehenden Seiten schon nutzen, etwa `staff/`. Passt ein Ordner zum Präfix, schlägt es auch diesen Ordner vor. Ein Ordner sortiert deine Seiten nur auf diesem Bildschirm und Besucher sehen ihn nie, deshalb ändern Ordner nie eine Adresse. Das schnelle Formular **Neue Seite** im Editor hat keine Vorschläge.
- **Reservierte erste Teile.** Eine Adresse darf nicht mit `blog`, `search`, `embeds`, `api` oder `cdn-cgi` beginnen. Das gilt auch für verschachtelte wie `blog/news`.
- **Unterseiten sind eigene Seiten.** Wenn du die Adresse einer übergeordneten Seite änderst, ändern sich die Adressen der Seiten darunter nicht. Jede behält ihre eigene Adresse, bis du sie änderst.

### Seiten, die in deinem Menü fehlen {#orphan-pages}

Eine Seite, auf die kein Menüpunkt verweist, geht leicht verloren, weil Besucher sich nicht zu ihr durchklicken können. Der Bildschirm Seiten markiert solche Seiten mit einem kleinen Symbol für einen unterbrochenen Link ("Kein Navigationseintrag verweist auf diese Seite."). Wenn es welche gibt, zählt ein Hinweis über der Liste sie, mit einem Link **Zum Menü hinzufügen** zum Bildschirm Navigation.

Das ist nur ein Hinweis, nie ein Fehler. Er prüft nur dein Menü. Eine Seite, auf die du irgendwo anders über einen Button verlinkst, bekommt das Symbol trotzdem, und das ist in Ordnung, wenn es so gewollt ist.

## Navigation {#navigation}

Öffne **Navigation** in der Seitenleiste (oder über die obere Leiste des Editors), um das Menü oben auf deiner Website zu bauen. Für diesen Bildschirm brauchst du Bearbeitungsrechte.

![Der Navigations-Editor mit einer Gruppe Community, die drei Seiten enthält](@site/docs/assets/sites/de/navigation.png)

### Logo {#navigation-logo}

Unter **Logo** legst du fest, was links in deiner Navigationsleiste steht: **Logo-Text**, ein **Logo-Bild** aus der Bildbibliothek deines Servers oder beides. Sobald du ein Logo-Bild gesetzt hast, machst du es mit **Logo-Größe** **Klein**, **Mittel (Standard)** oder **Groß**. Die Größe änderst du auch, indem du in der Vorschau des Editors auf das Logo klickst.

Mit **Header-Farben** bekommt dein Header einen eigenen Hintergrund und eine eigene Textfarbe. Der Rest der Seite behält die Farben deines Designs. Eine Farbe auf **Standard** folgt dem Design.

### Menüpunkte {#navigation-items}

Unter **Menüpunkte** fügst du drei Arten von Einträgen hinzu:

- **Seiten-Link hinzufügen** - verlinkt auf eine deiner Seiten. Wähle die Seite aus der Liste. Unter **Eingebaute Seiten** findest du außerdem **Blog**, das auf deinen Blog verlinkt.
- **Externen Link hinzufügen** - verlinkt auf eine beliebige andere Website. Gib eine vollständige Webadresse wie `https://example.com` ein. Links mit `mailto:` und `tel:` funktionieren auch. Externe Links öffnen sich in einem neuen Tab.
- **Gruppe hinzufügen** - ein Container, der ein paar Seiten-Links oder externe Links zusammenfasst. Am Computer erscheint eine Gruppe als Dropdown-Menü, im Handy-Menü klappt sie an Ort und Stelle auf. Eine Gruppe verlinkt selbst nirgendwohin.

Jeder Menüpunkt braucht einen Menütext. Die Reihenfolge auf diesem Bildschirm ist die Reihenfolge, die Besucher sehen. Mit den Pfeilen verschiebst du einen Eintrag nach oben oder unten, mit den Einrück-Buttons verschiebst du ihn in die Gruppe darüber oder wieder heraus. Gruppen können keine anderen Gruppen enthalten, und es gibt eine Grenze, wie viele Einträge auf die oberste Ebene und in jede Gruppe passen. Der Bildschirm sagt dir, wenn du sie erreichst.

Wenn du eine Gruppe entfernst, entfernst du auch die Einträge darin. Deine Seiten werden nicht gelöscht, nur die Menüeinträge.

### Call-to-Action-Button {#navigation-cta}

**Call-to-Action** fügt am Ende deiner Navigation einen optionalen Button hinzu, zum Beispiel "Tritt unserem Discord bei". Er braucht sowohl einen **Schaltflächentext** als auch einen **Schaltflächen-Link**. Fehlt eins davon, wird er nicht gespeichert.

Gestalten kannst du ihn mit **Button-Stil** (**Primär**, **Sekundär** oder **Umriss**), einem Icon mit **Icon-Position** und **Icon-Farbe** sowie einer eigenen **Button-Farbe** und **Button-Schrift**. Deine Auswahl bleibt auch erhalten, solange der Button noch keinen Text oder Link hat. Mehr dazu unter [Buttons](#buttons).

### Speichern und live gehen {#navigation-save}

Klick auf **Navigation speichern**, um dein Menü zu speichern. Wenn vorher etwas behoben werden muss, sagt dir die Liste **Behebe das vor dem Speichern**, was es ist, zum Beispiel ein Eintrag ohne Menütext oder eine Gruppe über der Grenze. Die Liste **Ein Blick lohnt sich** zeigt Dinge, die das Speichern nicht verhindern, aber wahrscheinlich Fehler sind:

- eine Gruppe ohne Inhalt (sie erscheint nicht auf deiner Website),
- ein Eintrag, der auf eine Seite zeigt, die es nicht mehr gibt,
- ein externer Link, der mit einem Schrägstrich beginnt. Der zeigt auf deine eigene Website, nimm also lieber einen Seiten-Link,
- eine Link-Art, die deine Website nicht öffnen kann. Solche Einträge werden aus deinem Menü weggelassen.

Speichern aktualisiert deinen Entwurf. Besucher sehen das neue Menü nach deiner nächsten Veröffentlichung.

## Blöcke {#blocks}

Seiten werden aus **Blöcken** gebaut. Um einen hinzuzufügen, klick auf ein **+** in der Strukturliste (oder auf **Block hinzufügen** auf einer leeren Seite), oder fahr auf der Leinwand zwischen zwei Blöcke und klick auf die Leiste **Block einfügen**, die dort erscheint. Beides öffnet die Blockauswahl an dieser Stelle.

![Die Blockauswahl mit Suche, Kategorien und Blockvorschauen](@site/docs/assets/sites/de/block-picker.png)

Die Auswahl hat zwei Tabs:

- **Blöcke** - einzelne Blöcke, gruppiert in **Layout**, **Inhalt** und **Discord**. Blöcke, die du kürzlich genutzt hast, stehen unter **Zuletzt verwendet**. Das Suchfeld ist bereit, sobald die Auswahl aufgeht: tipp einen Teil eines Namens, blättere mit den Pfeiltasten und drück **Enter** zum Einfügen. **Esc** schließt die Auswahl.
- **Abschnitte** - fertige Kombinationen aus mehreren Blöcken, die in einem Rutsch eingefügt werden. Siehe [Abschnitte](#sections) unten.

Wähle einen Block auf der Leinwand oder in der Strukturliste aus, um seine Optionen im rechten Panel zu sehen. **Duplizieren** legt direkt darunter eine Kopie an, und **Block löschen** entfernt ihn, nachdem du es bestätigt hast.

Ein Block, dem Pflichtangaben fehlen, wird mit **Angaben fehlen** markiert, und ein Block, der leer ist und auf deiner Website nichts zeigen würde, wird in der Strukturliste gekennzeichnet.

### Abschnitte {#sections}

Abschnitte geben dir einen ganzen Teil einer Seite auf einmal. Jede Zeile, die ein Abschnitt einfügt, ist Platzhaltertext, also klick sie auf der Seite an, um sie neu zu schreiben. Abschnitte lassen sich nur auf der obersten Ebene einer Seite einfügen, nicht in Spalten.

| Abschnitt          | Was er einfügt                                                        |
| ------------------ | --------------------------------------------------------------------- |
| Willkommen         | Eine Hero-Begrüßung und drei Gründe zu bleiben.                       |
| Über uns & Team    | Deine Geschichte und die Menschen hinter dem Server.                  |
| FAQ & Kontakt      | Die häufigsten Fragen und ein Weg für alle anderen.                   |
| Regeln & Beitritt  | Nummerierte Regeln mit dem Beitreten-Button darunter.                 |
| Highlights         | Vier kurze Kacheln für das, was dein Server bietet.                   |
| Geschichte & Zitat | Zwei Spalten: deine Geschichte neben der Stimme eines Mitglieds.      |
| Erste Schritte     | Onboarding in drei Tabs statt in einer Textwand.                      |
| Abschluss-Aufruf   | So endet eine Seite: Trennlinie, eine klare Aufforderung, ein Button. |

### Der Block-Katalog {#block-catalog}

Die Spalte **Optionen** zeigt die Einstellungen, die du im rechten Panel findest, wenn der Block ausgewählt ist. Titel, Beschriftungen und andere Texte bearbeitest du direkt auf der Seite, deshalb stehen sie hier nicht. Die meisten Blöcke haben außerdem unten im Panel eine Gruppe **Bereichsstil**, siehe [Bereichsstil](#section-style).

**Layout**

| Block                 | Was er macht                                                                                           | Optionen                                                                                                                                                                                                                                                       |
| --------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero                  | Großes Banner mit Titel und Untertitel oben auf einer Seite.                                           | **Bannerbild**, **Server-Icon anzeigen** (das Icon deines Discord-Servers über dem Titel), **Ausrichtung** (links, zentriert, rechts), **Hintergrund**, optional **Buttons**                                                                                   |
| Abschnittsüberschrift | Eine Überschrift, um einen neuen Abschnitt einzuleiten.                                                | **Ausrichtung** (links, zentriert, rechts)                                                                                                                                                                                                                     |
| Spalten               | Platziere Blöcke nebeneinander in mehreren Spalten. Auf kleinen Bildschirmen stapeln sich die Spalten. | **Abstand** zwischen den Spalten: **Klein**, **Mittel** oder **Groß**                                                                                                                                                                                          |
| Abstand               | Füge vertikalen Leerraum zwischen Blöcken ein.                                                         | **Höhe (px)**, standardmäßig 32                                                                                                                                                                                                                                |
| Trennlinie            | Eine horizontale Linie, um Inhalte zu trennen.                                                         | **Stil** (**Durchgezogen**, **Gestrichelt**, **Gepunktet**) und **Farbe** (**Primär**, **Sekundär**, **Akzent**, **Rahmen**, **Gedämpft**)                                                                                                                     |
| Kartenraster          | Ein Raster aus Karten mit Bildern, Titeln und Links.                                                   | **Spalten**, und pro Karte ein **Bild**, eine **Link-URL**, eine **Kartenfarbe** und optional **Buttons**, siehe [Buttons](#buttons)                                                                                                                           |
| Tabs                  | Fasse Inhalte in umschaltbaren Tabs zusammen. Jeder Tab kann Blöcke enthalten.                         | **Blöcke in diesem Tab**, siehe [Blöcke in Tabs und Akkordeon-Einträgen](#blocks-in-tabs)                                                                                                                                                                      |
| Akkordeon             | Aufklappbare Abschnitte. Jeder Eintrag kann Blöcke enthalten.                                          | Mit **Mehrere gleichzeitig offen lassen** können mehrere Abschnitte gleichzeitig offen sein. Ist es aus, schließt das Öffnen eines Abschnitts die anderen. Dazu **Blöcke in diesem Eintrag**, siehe [Blöcke in Tabs und Akkordeon-Einträgen](#blocks-in-tabs). |

**Inhalt**

| Block                                    | Was er macht                                                 | Optionen                                                                                                                                            |
| ---------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Text                                     | Ein formatierter Textblock in Markdown.                      | **Hintergrund**                                                                                                                                     |
| Bild                                     | Ein einzelnes Bild mit optionaler Bildunterschrift und Link. | **Alternativtext** (beschreibt das Bild für Screenreader), **Link-URL**, **Breite** (Klein, Mittel, Groß, Volle Breite)                             |
| Bildergalerie                            | Zeige mehrere Bilder in einem Raster.                        | **Spalten**, und pro Bild das **Bild** und sein **Alternativtext**                                                                                  |
| [Video](#video)                          | Bette ein YouTube- oder Twitch-Video ein.                    | **URL**, siehe [Video](#video) unten                                                                                                                |
| Zitat                                    | Hebe ein Zitat mit optionalem Autor hervor.                  | **Avatar**, ein Bild neben dem Autor                                                                                                                |
| Aufruf mit Buttons                       | Ein Aufruf mit Buttons, der zum Handeln anregt.              | **Buttons**, jeweils mit **Link-URL**, **Stil** (**Primär**, **Sekundär**, **Umriss**) und eigenem Look, siehe [Buttons](#buttons), **Hintergrund** |
| Icon-Raster                              | Ein Raster aus Icons mit kurzen Beschriftungen.              | **Spalten**, und pro Eintrag ein **Icon** oder ein **Bild** (siehe [Icon-Auswahl](#icon-picker))                                                    |
| Countdown                                | Ein Live-Countdown bis zu einem Datum und einer Uhrzeit.     | **Zieldatum**, **Nachricht nach Ablauf** (erscheint, wenn der Countdown vorbei ist)                                                                 |
| [Formular](/docs/sites/forms)            | Ein Bewerbungs- oder Kontaktformular zum Ausfüllen.          | **Formular** (welches Formular gezeigt wird), **Danke-Nachricht**                                                                                   |
| [Neueste Beiträge](/docs/sites/blog)     | Karten, die zu deinen neuesten Blog-Beiträgen führen.        | **Wie viele Beiträge**, standardmäßig 3                                                                                                             |
| [Events](/docs/sites/events)             | Kommende Discord-Events von deinem Server.                   | **Wie viele Events**, standardmäßig 3, und **Countdown bis zum nächsten Event**                                                                     |
| [Inhaltsverzeichnis](#table-of-contents) | Eine Liste mit Links zu den Überschriften dieser Seite.      | **Titel**, **Aufgelistete Ebenen**, **Nummeriert**, **Regeln einbeziehen**                                                                          |

**Discord**

| Block                            | Was er macht                                             | Optionen                                                                                                                                                      |
| -------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Beitreten-Button](#join-button) | Ein Button, der Besucher auf deinen Discord einlädt.     | **Stil** und **Größe**, siehe [Beitreten-Button](#join-button) unten                                                                                          |
| Links                            | Eine Liste oder ein Raster aus Links.                    | **Layout** (**Liste** oder **Raster**), **Icons anzeigen**, und pro Link eine **Link-URL** und ein optionales **Icon**-Bild                                   |
| Über uns                         | Ein formatierter Textblock über deine Community.         | Keine, alles wird auf der Seite bearbeitet                                                                                                                    |
| Team                             | Stelle deine Teammitglieder vor, auf Wunsch mit Buttons. | **Layout** (**Standard** oder **Kompakt**, mit mehr Personen pro Reihe), dazu ein **Avatar** und optional **Buttons** pro Mitglied, siehe [Buttons](#buttons) |
| Regeln                           | Eine nummerierte oder einfache Liste von Regeln.         | **Nummeriert** und Unterregeln, siehe [Regeln mit Unterregeln](#sub-rules)                                                                                    |
| FAQ                              | Häufige Fragen und Antworten.                            | Keine. Deine Fragen und Antworten werden der Seite außerdem als FAQ-Daten hinzugefügt, die Suchmaschinen lesen können.                                        |

**Spalten** enthält andere Blöcke. Mit **Spalte hinzufügen** und dem Entfernen-Button änderst du die Anzahl der Spalten, mit **Block hinzufügen** in einer Spalte füllst du sie. Wenn du eine Spalte entfernst, in der noch Blöcke sind, wandern diese Blöcke in die Nachbarspalte, statt gelöscht zu werden. Ein Spalten-Block kann nicht in einem anderen Spalten-Block stecken.

:::note Bilder kommen aus der Bildbibliothek deines Servers
Bildfelder (Banner, Titelbilder, Galeriebilder, Avatare) nutzen die bestehende Bildbibliothek deines Servers, dieselbe, die auch dein Bot verwendet. Ein Bildlink von irgendwo anders wird beim Speichern abgelehnt, und der Editor warnt dich vorher. Wähle stattdessen ein Bild aus der Bibliothek.
:::

### Video {#video}

Der Block **Video** spielt ein YouTube- oder Twitch-Video direkt auf deiner Seite ab. Dafür braucht er den **Embed-Link** des Videos: eine besondere Adresse, die dir die Videoseite gibt, damit du ein Video auf einer anderen Website zeigen kannst. Der normale Link aus der Adressleiste deines Browsers funktioniert hier nicht.

Das Feld **URL** nimmt diese Formate an:

| Video von                                      | So sieht der Link aus                                |
| ---------------------------------------------- | ---------------------------------------------------- |
| YouTube                                        | `https://www.youtube.com/embed/dQw4w9WgXcQ`          |
| YouTube ohne Cookies (erweiterter Datenschutz) | `https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ` |
| Ein Twitch-Kanal                               | `https://player.twitch.tv/?channel=deinkanal`        |
| Ein Twitch-Video (ein vergangener Stream)      | `https://player.twitch.tv/?video=1234567890`         |

Ein YouTube-Embed-Link kann hinter der Video-ID auch YouTubes eigene Zusätze tragen, zum Beispiel `?start=30`, damit das Video bei Sekunde 30 startet.

Normale YouTube-Links wie `https://www.youtube.com/watch?v=dQw4w9WgXcQ` oder `https://youtu.be/dQw4w9WgXcQ` und normale Twitch-Links wie `https://www.twitch.tv/deinkanal` werden nicht angenommen. Fügst du so einen ein, zeigt der Editor eine Warnung unter dem Feld, und die Seite wird erst gespeichert, wenn du ihn ersetzt.

So bekommst du den Embed-Link:

- **YouTube** - öffne das Video, klick auf **Teilen** und dann auf **Einbetten**. Kopiere aus dem Code, der erscheint, nur die Adresse in `src="..."`. Du kannst ihn auch selbst bauen: Nimm die Video-ID (den Teil nach `watch?v=` oder nach `youtu.be/`) und setz sie hinter `https://www.youtube.com/embed/`.
- **Twitch** - für einen Kanal setzt du den Kanalnamen hinter `https://player.twitch.tv/?channel=`. Für ein vergangenes Video setzt du die Nummer aus der Adresse des Videos (`twitch.tv/videos/1234567890`) hinter `https://player.twitch.tv/?video=`.

Im Editor zeigt der Block einen Platzhalter statt des echten Videos. Das Video selbst läuft in der [Vorschau](#preview) und auf deiner Live-Website.

### Beitreten-Button {#join-button}

Der **Beitreten-Button** schickt Besucher direkt auf deinen Discord-Server. Du musst keinen Einladungslink einfügen: Wenn ein Besucher auf den Button klickt, erstellt der Bot deines Servers eine Einladung für ihn. Hast du einen Kanal für deinen [dcserver.link](/docs/scnx/guilds/dcserver-link#invites) festgelegt, führt die Einladung in diesen Kanal. Sonst wählt der Bot selbst einen Kanal. Einladungen, die so entstehen, laufen nach ein paar Stunden ab, und bei Bedarf wird eine neue erstellt. Der Button zeigt also nie auf eine alte Einladung.

Damit das klappt, muss dein Bot auf deinem Server sein und Einladungen erstellen dürfen. Der Button funktioniert nur auf deiner veröffentlichten Website. Im Editor passiert beim Klick nichts.

Den Button-Text bearbeitest du direkt auf der Seite. Lässt du ihn leer, sehen Besucher **Server beitreten** in der Sprache deiner Website. Im rechten Panel kannst du einstellen:

- **Stil** - **Primär**, **Sekundär** oder **Umriss**.
- **Größe** - **Klein**, **Mittel** oder **Groß**.

Kann keine Einladung erstellt werden, zum Beispiel weil der Bot offline ist, nicht auf deinem Server ist oder keine Einladungen erstellen darf, sehen Besucher unter dem Button den Hinweis, dass die Einladung nicht geladen werden konnte, mit der Bitte, es erneut zu versuchen. Der Rest der Seite ist davon nicht betroffen.

### Blöcke in Tabs und Akkordeon-Einträgen {#blocks-in-tabs}

Jeder Tab und jeder Akkordeon-Eintrag hat seinen Text und kann zusätzlich Blöcke enthalten, die unter dem Text stehen. Nutze **Block zu Tab ... hinzufügen** oder **Block zu Eintrag ... hinzufügen** in der Strukturliste, oder die Liste **Blöcke in diesem Tab** bzw. **Blöcke in diesem Eintrag** in den Optionen des Blocks. Du kannst Blöcke zwischen einer Spalte, einem Tab, einem Eintrag und der obersten Ebene der Seite verschieben, solange die Stelle sie annimmt. Spalten-, Tabs- und Akkordeon-Blöcke können nicht in einen Tab oder Eintrag. Wenn du den ersten Block in einen Eintrag legst, der schon Text hat, wird der Text zu einem Text-Block ganz oben in diesem Eintrag. Es geht also nichts verloren.

### Inhaltsverzeichnis {#table-of-contents}

Der Block **Inhaltsverzeichnis** listet die Überschriften der aktuellen Seite als Links auf, damit Besucher direkt zu einem Teil springen können. Er listet die Überschriften aus Text- und Über-uns-Blöcken (nimm dafür das Menü **Überschrift** in der Textleiste) und die Titel von Blöcken des Typs Abschnittsüberschrift und Aufruf mit Buttons. Der Titel des Heros steht nicht drin. Auch Überschriften in Tabs und Akkordeon-Einträgen werden gefunden, und ein Klick auf ihren Eintrag öffnet den Tab oder Eintrag. Das kannst du einstellen:

- **Titel** - ein optionaler Titel über der Liste.
- **Aufgelistete Ebenen** - **Nur oberste Ebene**, **Bis zur zweiten Ebene** oder **Alle Ebenen**.
- **Nummeriert** - die Einträge nummerieren.
- **Regeln einbeziehen** - zusätzlich die Regeln aller Regeln-Blöcke auf der Seite auflisten.

![Ein Inhaltsverzeichnis-Block auf einer Regelseite mit den Optionen für Titel, Ebenen, Nummerierung und Regeln.](@site/docs/assets/sites/de/table-of-contents.png)

Die Farbe seiner Links stellst du im [Design](#link-colors) ein.

### Regeln mit Unterregeln {#sub-rules}

Im Block **Regeln** kann eine Regel Unterregeln haben, nummeriert als 1, 1.1 und 1.1.1, wenn **Nummeriert** eingeschaltet ist. In der Regelliste änderst du die Ebene mit **Eine Ebene einrücken (als Unterregel)** und **Eine Ebene nach links**. Mit **Unterregel hinzufügen** legst du direkt unter einer Regel eine neue an. Die Unterregeln einer Regel kannst du beim Arbeiten ausblenden, und **Alle einklappen** und **Alle ausklappen** gelten für die ganze Liste.

### Icon-Auswahl {#icon-picker}

Jeder Eintrag in einem **Icon-Raster** kann ein Icon zeigen. Klick auf das Feld **Icon**, um die Auswahl zu öffnen, such ein Icon über seinen Namen und klick es an. **Keins** entfernt das Icon wieder. Wenn du beim selben Eintrag zusätzlich ein Bild setzt, wird statt des Icons das Bild angezeigt.

Icons gibt es nicht nur im Icon-Raster. Auch Buttons in den Blöcken Hero, Aufruf mit Buttons, Kartenraster und Team, Link-Zeilen und der Header-Button können ein Icon zeigen. Bei einem Button legst du außerdem fest, ob das Icon vor oder nach dem Text steht. Die Auswahl funktioniert genauso.

## Blöcke verschieben {#moving-blocks}

Es gibt mehrere Wege, die Reihenfolge deiner Blöcke zu ändern:

- Zieh einen Block in der **Struktur**-Liste.
- Fahr auf der Leinwand über einen Block und zieh ihn an seinem Griff, oder nutze seine Buttons **Block nach oben verschieben** und **Block nach unten verschieben**.
- Wähle einen Block aus und drück **Alt+Pfeil hoch** oder **Alt+Pfeil runter**.

Jede Verschiebung ist ein Schritt, den du [rückgängig machen](#undo-redo) kannst.

### Sortiermodus {#reorder-mode}

Ziehen ist nicht für jeden etwas. Klick über einer Liste auf **Sortieren**, um sie in den Sortiermodus zu schalten. Jede Zeile zeigt dann Buttons zum Verschieben nach oben und nach unten, und der Button heißt **Sortieren beenden**, bis du ihn wieder anklickst. In der Strukturliste verschieben die Buttons einen Block innerhalb seiner eigenen Liste. Willst du einen Block in eine andere Spalte, einen anderen Tab oder Eintrag legen, zieh ihn. Denselben Button **Sortieren** findest du über deinen Seiten im Bildschirm Seiten, bei deinen Fußzeilen-Links, bei den Nachrichten deiner Ankündigungsleiste und bei den Listen in den Optionen eines Blocks.

![Der Bildschirm Seiten im Sortiermodus, mit Buttons zum Verschieben nach oben und unten auf jeder Seitenkarte und dem Button Sortieren beenden.](@site/docs/assets/sites/de/reorder-mode.png)

Mit der Tastatur ziehst du so: Fokussier den Griff und drück die **Leertaste**. Mit den Pfeiltasten wählst du die Stelle, mit der **Leertaste** legst du ab, mit **Esc** brichst du ab. Ein Screenreader sagt dir an, wo der Block landet.

## Inline-Textbearbeitung {#inline-editing}

Du bearbeitest Text direkt auf der Seite, nicht in einem Seitenpanel. Klick in der Vorschau auf einen Titel, eine Beschriftung oder einen Absatz und tipp los. Drück **Enter** zum Übernehmen, **Esc** zum Abbrechen, oder klick daneben, um zu speichern.

Text mit Markdown (der Text-Block, Über uns, FAQ-Antworten, Tab- und Akkordeon-Inhalte) funktioniert beim Bearbeiten etwas anders: **Enter** beginnt eine neue Zeile, und mit **Strg+Enter** oder **Fertig** speicherst du. Dazu erscheint eine schwebende Werkzeugleiste mit diesen Werkzeugen:

- **Fett**, **Kursiv**, **Durchgestrichen**, **Inline-Code** und **Link**.
- Ein Menü **Überschrift** mit **Überschrift 1**, **Überschrift 2**, **Überschrift 3** und **Normaler Text**.
- **Aufzählung**, **Nummerierte Liste**, **Zitat** und **Trennlinie**.
- **Einzug vergrößern** und **Einzug verringern**.
- **Textfarbe**, **Größe** und **Schriftart**, dazu **Bild einfügen** und **Formatierung entfernen**.

Auch bei Titeln und anderen kurzen Texten gibt es Textfarbe, Größe und Schriftart.

Die Einzug-Buttons machen das, was an der Stelle deines Cursors passt. In einem Listenpunkt rücken sie den Punkt eine Ebene ein oder aus, so baust du verschachtelte Listen. In einem normalen Absatz rücken sie den ganzen Absatz ein, bis zu drei Stufen. In einem Zitat funktionieren sie nicht.

Enthält ein Text etwas, das der visuelle Editor noch nicht darstellen kann, etwa eine Tabelle, eigenes HTML oder eine Aufgabenliste, zeigt dir der Editor stattdessen den reinen Quelltext und sagt dir, warum. Mit **Quelltext bearbeiten** und **Visuell** in der Werkzeugleiste wechselst du zwischen beiden.

Manche Blöcke zeigen den Hinweis "Den Text dieses Blocks bearbeitest du direkt auf der Seite. Klick ihn in der Vorschau an." So sagt dir der Editor, wo du klicken musst. Ein paar Texte erscheinen nur in einem Zustand, den die Vorschau nie zeigt, etwa die Nachricht nach Ablauf eines Countdowns oder eine Bildunterschrift, bevor das Bild gesetzt ist. Die bleiben im rechten Panel.

## Per Klick gestalten {#click-to-style}

Für viele kleine Stil-Entscheidungen brauchst du das seitliche Panel nicht. Wähl einen Block aus und klick direkt auf der Seite auf das, was du ändern willst. Daneben öffnet sich ein kleines Stil-Fenster. Deine Änderung siehst du sofort auf der Seite, und ein kurzes **Gespeichert** bestätigt sie. Mit **Esc**, einem Klick daneben oder **Schließen** legst du das Fenster wieder weg. Es öffnet sich mit der ersten Option im Fokus, du kommst also auch mit der Tastatur zurecht.

Solange ein Block ausgewählt ist, haben die klickbaren Stellen einen blassen gestrichelten Rand, der beim Darüberfahren kräftiger wird. Das Logo, das Icon des Header-Buttons und der Fußbereich zeigen ihn immer. Karten, Zeilen und manche Buttons haben stattdessen einen kleinen runden Paletten-Button in einer Ecke. Bei Hero, Aufruf mit Buttons, Beitreten-Button und Formular-Buttons sitzt er an der Ecke des Buttons. Bei Karten- und Team-Buttons und beim Header-Button klickst du den Button selbst an.

![Das Stil-Fenster für einen Hero-Button mit Button-Stil, Button-Farbe und Button-Schrift.](@site/docs/assets/sites/de/style-popover.png)

| Worauf du klickst                                                                                                             | Was du ändern kannst                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Ein Button: Hero, Aufruf mit Buttons, Karten- und Team-Buttons, der Beitreten-Button, der Senden-Button und der Header-Button | **Button-Stil** (**Primär**, **Sekundär** oder **Umriss**), **Button-Farbe** und **Button-Schrift**.           |
| Ein Button-Icon (bei denselben Buttons)                                                                                       | **Icon-Position** (**Vor dem Text** oder **Nach dem Text**) und **Icon-Farbe**, dazu die Button-Optionen oben. |
| Ein Icon im Icon-Raster                                                                                                       | **Icon-Farbe**.                                                                                                |
| Das Bild eines Bild-Blocks                                                                                                    | **Form**: **Standard**, **Eckig**, **Abgerundet** oder **Kreis**.                                              |
| Ein Bild im Kartenraster oder in einer Bildergalerie                                                                          | **Stil**: **Standard**, **Mit Rand** oder **Kreis**. Gilt für alle Bilder im Block.                            |
| Der Avatar eines Zitats                                                                                                       | **Form**: **Standard**, **Eckig**, **Abgerundet** oder **Kreis**.                                              |
| Der Paletten-Button auf einer Karte im Kartenraster                                                                           | **Kartenfarbe** dieser einen Karte.                                                                            |
| Der Paletten-Button über einem Block Team, Regeln, Links, FAQ, Akkordeon oder Über uns                                        | **Farbe** und **Ecken** für alle Karten im Block. Siehe [Kartenstil](#card-style).                             |
| Der Paletten-Button an einer Zeile des Links-Blocks                                                                           | **Farbe** und **Schrift** dieser Zeile.                                                                        |
| Das Logo-Bild im Header                                                                                                       | **Logo-Größe**: **Klein**, **Mittel** oder **Groß**.                                                           |
| Eine freie Stelle im Fußbereich                                                                                               | **Footer-Farben**: Hintergrund und Text.                                                                       |
| Der Button **Bereich gestalten** in der Werkzeugleiste eines Blocks                                                           | **Hintergrundfarbe**, **Abstand**, **Breite** und **Ecken**. Siehe [Bereichsstil](#section-style).             |

Farben sind Hex-Farben wie `#1a2b3c`. Jede Farbe hat einen Zurücksetzen-Button wie **Farbe der Website verwenden**, **Farbe des Blocks verwenden** oder **Standard**. Er entfernt deine Auswahl, und die Stelle folgt wieder der Website oder dem Block. Solange du keine Farbe gewählt hast, zeigt das Feld blass die Farbe, der es folgt. Schriften funktionieren genauso, mit **Schrift der Website verwenden**.

Alles aus dem Fenster findest du auch im seitlichen Panel oder auf dem Bildschirm Navigation. Das Fenster ist nur der schnelle Weg. Das Header-Logo und der Header-Button werden mit deiner Navigation gespeichert. Muss in der Navigation erst ein Eintrag korrigiert werden, sagt dir das Fenster Bescheid und verlinkt auf **Navigation öffnen**.

Wählst du eine Icon-Farbe, die auf ihrem Untergrund schwer zu erkennen ist, bekommst du einen Hinweis wie "Diese Icon-Farbe ist auf dem Button schwer zu erkennen. Probiere eine hellere oder dunklere." Bei einem Icon im Icon-Raster steht dort "Hintergrund" statt "Button". Das ist nur ein Tipp. Die Farbe wird trotzdem gespeichert.

## Design {#design}

![Das Design-Panel mit den Theme-Vorlagen neben der Vorschau](@site/docs/assets/sites/de/design-panel.png)

Öffne **Design** in der linken Leiste, um das Aussehen deiner ganzen Website zu ändern. Wähle unter **Design** eines der fertigen Designs als Ausgangspunkt. Die Designs sind in Dunkel, Hell, Gaming, Kreativ und Premium gruppiert. Öffne dann **Dieses Design anpassen** für den Feinschliff:

- **Farben** - Seitenhintergrund, Flächen, Text, Primär-, Sekundär- und Akzentfarbe, Rahmen und Trennlinien. Hier sitzen auch zwei optionale Linkfarben: **Linkfarbe** und **Linkfarbe im Inhaltsverzeichnis**.
- **Typografie** - Schriften für Überschriften, Fließtext und Monospace.
- **Form & Wirkung** - Eckenradius, Abstandsdichte, Schattenstil und die drei Button-Einstellungen: **Button-Form**, **Button-Farbe** und **Button-Schrift**.

Jede Änderung färbt die Live-Leinwand sofort um, sodass du das Ergebnis direkt siehst. Mit **Auf Design-Standard zurücksetzen** verwirfst du deine Änderung an einem Wert, mit **Alle Anpassungen zurücksetzen** alle auf einmal. Das Panel speichert von selbst, und dein Design geht mit deiner nächsten Veröffentlichung live.

### Linkfarben {#link-colors}

Die **Linkfarbe** färbt den Text von Links in Navigation und Fußbereich, wenn du sie überfährst oder mit der Tabulatortaste erreichst. Auch Links im Inhaltsverzeichnis nutzen sie. Die **Linkfarbe im Inhaltsverzeichnis** gilt nur für die Links im Inhaltsverzeichnis. Wähl eine Farbe, die auf dem Hintergrund der Inhaltskarte gut lesbar ist. Beide sind aus, bis du eine Farbe wählst. Ohne **Linkfarbe** nehmen die Links deine Primärfarbe, mit **Primärfarbe verwenden** gehst du dorthin zurück. **Linkfarbe verwenden** entfernt die Farbe im Inhaltsverzeichnis, es folgt dann wieder der **Linkfarbe**.

![Das Design-Panel mit den Zeilen Linkfarbe und Linkfarbe im Inhaltsverzeichnis unter den übrigen Farben.](@site/docs/assets/sites/de/design-customize.png)

### Buttons {#buttons}

Buttons gibt es in drei Stilen: **Primär**, **Sekundär** und **Umriss**. Den Stil legst du pro Button fest: in den Optionen eines Blocks, beim Formular unter **Stil des Senden-Buttons**, beim Header-Button als **Button-Stil** auf dem Bildschirm Navigation oder indem du [den Button anklickst](#click-to-style). Hero, Aufruf mit Buttons, Karten und Team-Mitglieder haben jeweils eine Liste **Buttons**, und eine Karte oder ein Team-Mitglied kann mehrere davon haben.

Aussehen und Wirkung werden in Ebenen festgelegt, die genauere gewinnt:

1. **Websiteweit** im Design-Panel. Die **Button-Form** ist **Wie das Design**, **Eckig**, **Abgerundet** oder **Pillenform**. Die **Button-Farbe** gilt für alle Buttons, auch für den Umriss-Stil, nur sekundäre Buttons behalten ihre eigene Farbe. Die **Button-Schrift** gilt für die Beschriftung aller Buttons. Mit **Designfarbe verwenden** und **Design-Schrift verwenden** gehst du zum Design zurück.
2. **Pro Button.** Jeder Button kann eine eigene **Button-Farbe** und **Button-Schrift** haben. Solange du keine wählst, zeigt das Feld, was der Button übernimmt. **Farbe der Website verwenden** und **Schrift der Website verwenden** entfernen deine Auswahl. Bei einem gefüllten Button wechselt der Text von selbst auf Schwarz oder Weiß, damit er lesbar bleibt. Bei einem Umriss-Button wird die Farbe für Rahmen und Text genutzt.
3. **Pro Zeile** im Links-Block. Jede Zeile kann eine eigene **Link-Farbe** (mit **Farbe des Blocks verwenden** gehst du zurück) und **Link-Schrift** haben. Die Farbe ist die Füllung dieser Zeile.

![Das Design-Panel mit den Zeilen Button-Form, Button-Farbe und Button-Schrift unter Form & Wirkung.](@site/docs/assets/sites/de/design-buttons.png)

### Hintergründe {#backgrounds}

Die Blöcke Hero, Text und Aufruf mit Buttons haben oben im rechten Panel eine Option **Hintergrund**. Die meisten anderen Blöcke haben dieselbe Option in ihrer Gruppe [Bereichsstil](#section-style). Du kannst wählen:

- **Kein** - der Block nutzt dein Design.
- **Einfarbig** - eine Farbe.
- **Verlauf** - zwei oder mehr Farben, linear oder radial, in der Richtung, die du wählst.
- **Bild** - ein Bild aus deiner Bibliothek, mit einer Anpassung (ausfüllen, einpassen oder kacheln), optionalem Parallax-Scrollen, einer Overlay-Farbe und Unschärfe.
- **Muster** - Punkte, Raster, Wellen oder Diagonalen in einer Farbe deiner Wahl.
- **Animiert** - ein sich langsam bewegender Verlauf aus den Farben, die du wählst.

### Kartenstil {#card-style}

Sechs Blöcke zeigen ihre Einträge als Karten: **Team**, **Regeln**, **Links**, **FAQ**, **Akkordeon** und **Über uns**. Jeder hat im rechten Panel drei Optionen, die für alle Karten des Blocks gelten:

- **Farbe von Karten** - der Kartenhintergrund. Der Text wird von selbst schwarz oder weiß, damit er darauf lesbar bleibt.
- **Eckenradius** - **Wie im Theme**, **Keiner**, **Klein**, **Mittel** oder **Groß**. Im Links-Block folgt **Wie im Theme** deiner Button-Form.
- **Kartenrahmen** - schalte ihn aus, dann haben die Karten keinen Rahmen.

Klick auf den Paletten-Button über dem Block, um Farbe und Ecken direkt auf der Seite zu ändern. Den Schalter für den Rahmen gibt es nur im Panel. Das **Kartenraster** funktioniert etwas anders: Jede Karte hat einen eigenen Farb-Button, und der Block hat eigene Optionen für Rahmen und Ecken.

### Bereichsstil {#section-style}

Der Bereichsstil ändert den Raum um den Inhalt eines Blocks. Wähl einen Block aus und klick in seiner Werkzeugleiste auf **Bereich gestalten** (das kleine Regler-Symbol neben den Buttons zum Verschieben). Es öffnet sich ein Fenster mit:

- **Hintergrundfarbe** - eine einfarbige Fläche. Einen Verlauf, ein Bild oder ein Muster stellst du im seitlichen Panel ein. Ist so einer gesetzt, steht im Fenster **Eigener Hintergrund**, und er bleibt unangetastet.
- **Abstand** - **Standard**, **Ohne**, **Klein**, **Mittel** oder **Groß**.
- **Breite** - **Standard**, **Schmal**, **Breit** oder **Volle Breite**.
- **Ecken** - **Eckig**, **Klein**, **Mittel** oder **Groß**. Abgerundete Ecken machen den Bereich zu einer abgesetzten Fläche mit Rand an den Seiten.

![Das Fenster Bereich gestalten an einem Über-uns-Block mit Hintergrundfarbe, Abstand, Breite und Ecken.](@site/docs/assets/sites/de/section-style.png)

Im seitlichen Panel stehen dieselben Optionen unten in der Gruppe **Bereichsstil**, als **Hintergrund**, **Vertikaler Abstand**, **Inhaltsbreite** und **Ecken des Bereichs**. **Standard** behält Abstand und Breite des Blocks bei. Eine Seite mit kompakter Breite begrenzt die Breite des Inhalts trotzdem.

Die Textfarbe passt sich nur bei wenigen Blöcken an eine einfarbige Fläche an (Überschriften, Zitate und der Beitreten-Button). Prüf also, ob dein Text lesbar bleibt. Abstand, Trennlinie, Bild und Inhaltsverzeichnis haben keinen Bereichsstil. Blöcke in Spalten, Tabs oder Akkordeon-Einträgen zeigen die Gruppe im Panel ebenfalls nicht.

## Footer & Leiste {#footer-and-bar}

Öffne **Footer & Leiste** in der linken Leiste für die Teile, die alle Seiten gemeinsam haben:

- **Fußzeile** - **Social-Links** (Plattform wählen und Adresse einfügen) und zusätzliche **Fußzeilen-Links**, unten auf jeder Seite. Du kannst die Plattformen **Discord**, **Twitter**, **YouTube**, **Twitch**, **Instagram**, **TikTok**, **GitHub** und **Website** wählen, und jede erscheint als ihr Icon. Nur Links, die mit `https://` oder `http://` beginnen, erscheinen auf deiner Website. Änderungen an der Fußzeile gehen mit deiner nächsten Veröffentlichung live.
- **Footer-Farben** - gib dem Footer einen eigenen **Hintergrund** und eine eigene Farbe für den **Text**. Der Rest der Seite behält die Farben deines Designs, **Standard** folgt dem Design. Sind zwei Farben zusammen schwer zu lesen, zeigt dir ein Hinweis den Kontrast und empfiehlt mindestens 4,5:1. Speichern kannst du trotzdem. Du kannst die Farben auch ändern, indem du in der Vorschau auf eine freie Stelle im Fußbereich klickst.
- **Ankündigungsleiste** - ein Streifen über deiner Navigation für eine kurze Nachricht. Anders als fast alles andere geht sie von selbst live, ohne dass du deine Website neu veröffentlichst. Siehe [Ankündigungsleiste](/docs/sites/small-features#announcement-bar).

Unter deinem Footer zeigt jede Website außerdem eine kleine SCNX-Leiste mit ein paar festen Links. Siehe [Branding](/docs/sites/intro#branding).

Der Website-Name, Suche & Teilen, die rechtlichen Angaben und die übrigen Website-Einstellungen findest du auf dem Bildschirm **Einstellungen**.

## Ansichtsvorschau {#viewport}

Mit der Ansichts-Umschaltung in der oberen Leiste siehst du deine Seite in den Breiten **Desktop**, **Tablet** und **Handy**. Alle Blöcke sind Mobile-First gebaut, und Spalten werden auf kleinen Bildschirmen zu einer einzigen Spalte.

:::note Wenn die visuelle Vorschau nicht lädt
Wenn die Live-Vorschau nicht verfügbar ist, wechselt der Editor in einen Ersatzmodus. Du wählst einen Block aus der Liste und bearbeitest alles, auch seinen Text, im Einstellungspanel. Speichern und Veröffentlichen funktionieren die ganze Zeit weiter.
:::

## Autosave {#autosave}

Es gibt keinen Speichern-Button. Der Editor speichert die aktuelle Seite von selbst, ein paar Sekunden nachdem du aufgehört hast zu tippen. Das Abzeichen in der oberen Leiste zeigt dir den Stand:

- **Gespeichert** - alles ist gespeichert.
- **Speichert...** - gerade wird gespeichert.
- **Bitte prüfen** - ein Speichervorgang hat nicht geklappt. Klick auf das Abzeichen, um zu sehen, warum.
- **Konflikt** - die Seite wurde woanders geändert. Siehe [Woanders geändert](#save-conflict).

"Bitte prüfen" erscheint, wenn einem Block Pflichtangaben fehlen, wenn dein Text unsere automatische Inhaltsprüfung nicht bestanden hat oder wenn wir den Server nicht erreichen konnten. Autosave pausiert für diese Seite, bis das geklärt ist, aber deine Änderungen bleiben in der Zwischenzeit sicher im Editor. Ergänze, was fehlt, oder korrigiere den markierten Text, dann geht das Speichern von selbst weiter. Wenn der Server nicht erreichbar war, versucht es der Editor von selbst erneut, oder du klickst auf **Jetzt noch einmal versuchen**.

Wenn du die Seite wechselst oder den Editor verlässt, während eine Seite nicht gespeichert werden konnte, fragt dich der Editor, bevor er diese Änderungen verwirft.

### Woanders geändert {#save-conflict}

Speichert jemand dieselbe Seite, nachdem du sie geöffnet hast, zum Beispiel ein Teammitglied oder du selbst in einem anderen Tab, hält Autosave an, damit seine Version nicht verloren geht. Deine Änderungen bleiben sicher im Editor, das Abzeichen zeigt **Konflikt**, und ein Fenster **Speicher-Konflikt** fragt, wie es weitergehen soll:

- **Neueste Version laden** - verwirft deine Änderungen an dieser Seite und lädt die Version, die woanders gespeichert wurde.
- **Mit meiner Version überschreiben** - ersetzt die woanders gemachten Änderungen durch deine Version.

![Das Fenster Speicher-Konflikt mit den Buttons Neueste Version laden und Mit meiner Version überschreiben.](@site/docs/assets/sites/de/save-conflict.png)

Schließt du das Fenster ohne Auswahl, bleibt das Speichern pausiert. Klick auf das Abzeichen und dann auf **Auswählen, wie es weitergeht**, um die Frage noch einmal zu bekommen. Auch das [Veröffentlichen-Popover](#publish) bittet dich vor dem Veröffentlichen, eine Version zu wählen. Für Blog-Beiträge gilt derselbe Schutz.

## Rückgängig und Wiederherstellen {#undo-redo}

Nutze die Buttons für Rückgängig und Wiederherstellen in der oberen Leiste, oder drück **Strg+Z** zum Rückgängigmachen und **Strg+Umschalt+Z** (oder **Strg+Y**) zum Wiederherstellen. Der Verlauf umfasst die Blöcke und Texte der aktuellen Seite und wird geleert, wenn du die Seite wechselst. Änderungen an Design und Fußzeile gehören nicht dazu. Er betrifft immer nur deinen Entwurf, nie deine Live-Website.

## Vorschau {#preview}

Klick auf **Vorschau**, um deinen aktuellen Entwurf in einem neuen Tab zu öffnen. Alles, was noch nicht gespeichert ist, wird vorher gespeichert, sodass die Vorschau genau das zeigt, was auf deinem Bildschirm ist. So kannst du eine Seite prüfen, bevor irgendetwas veröffentlicht wird.

Um den Entwurf mit jemandem aus deinem Team zu teilen, nutze **Vorschau-Link kopieren** im [Veröffentlichen-Popover](#publish). Jeder mit diesem Link kann deinen Entwurf sehen. **Link zurücksetzen** erstellt einen neuen Link und macht alle Links ungültig, die du vorher geteilt hast. Zum Zurücksetzen brauchst du Admin-Rechte.

## Veröffentlichen und Versionsverlauf {#publish}

Wenn dein Entwurf fertig ist, klick auf **Veröffentlichen**. Beim Öffnen wird zuerst alles gespeichert, was noch aussteht. Dann siehst du genau, was live geht: eine Liste der Seiten, die sich seit deiner letzten Veröffentlichung geändert haben (markiert als **Neu**, **Geändert** oder **Entfernt**), und ob sich deine Website-Einstellungen geändert haben. Eine Seite kann auch nach einem Design- oder Plattform-Update oder nach dem Umsortieren von Seiten als geändert erscheinen, eine lange Liste ist also normal. Klick im Popover auf **Veröffentlichen**, um live zu gehen.

![Das Veröffentlichen-Popover mit den geänderten Seiten und Einstellungen](@site/docs/assets/sites/de/publish-popover.png)

Ein paar Dinge, die du wissen solltest:

- Wenn Blöcken noch Angaben fehlen, sagt dir das Popover Bescheid, und das Veröffentlichen wartet, bis du sie ergänzt hast.
- Wenn deine Website über ein Formular Daten sammelt, aber keine Datenschutzerklärung verlinkt ist, weist dich das Popover darauf hin. Es hält dich nicht vom Veröffentlichen ab.
- Wenn sich nichts geändert hat, steht auf dem Button **Veröffentlicht**, und es gibt nichts zu tun. Sobald deine Website live ist, bringt dich **Live-Website öffnen** im Popover dorthin.

Im selben Popover findest du deinen **Versionsverlauf**. Jede Veröffentlichung wird als Version aufbewahrt (die letzten zehn), und die Version, die Besucher sehen, ist mit **Live** markiert. Mit Admin-Rechten kannst du mit **Zurücksetzen** zu einer früheren Version zurückkehren und deine Live-Website damit ersetzen. Unter [Veröffentlichen & Live gehen](/docs/sites/publishing) findest du das ganze Bild zu Entwürfen und dazu, was wann live geht.

## Nur-Ansehen-Modus {#view-only}

Wenn du für die Website nur Leserechte hast, öffnet sich der Editor im Modus **Nur ansehen**. Du kannst dir jede Seite ansehen und jedes Panel öffnen, aber Bearbeiten ist abgeschaltet, und statt des Veröffentlichen-Buttons gibt es **Versionsverlauf**, damit du trotzdem siehst, was wann veröffentlicht wurde. Um etwas zu ändern, brauchst du Bearbeitungsrechte für die Website. Siehe [Wer eine Website bearbeiten kann](/docs/sites/intro#permissions).

Der Editor ist außerdem für alle schreibgeschützt, solange SCNX eine Website vom Netz genommen hat. Ein Hinweis oben erklärt, was passiert ist.
