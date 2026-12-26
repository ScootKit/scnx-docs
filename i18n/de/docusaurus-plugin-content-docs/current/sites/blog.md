---
sidebar_position: 5
title: Blog & Ankündigungen
description: Schreibe Beiträge für deine SCNX-Website - der Beitragseditor, Entwürfe und Planung, Autoren, Kategorien und Tags, die /blog-Seite, RSS, der Block Neueste Beiträge und Discord-Ankündigungen.
---

# Blog & Ankündigungen

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

Gib deiner Community einen Ort, um deine Neuigkeiten zu lesen. Der Blog ist eine Sammlung von Beiträgen mit eigener Seite auf deiner Website, einem RSS-Feed, einem Block, den du auf jede Seite setzen kannst, und optionalen Ankündigungen auf deinem Discord-Server.

## Was kannst du mit dem Blog machen? {#what-you-can-do}

| Du möchtest                                 | Lies das                                                      |
| ------------------------------------------- | ------------------------------------------------------------- |
| Einen Beitrag schreiben und veröffentlichen | [Beitrag schreiben](#write), [Veröffentlichen](#drafts)       |
| Einen Beitrag für später planen             | [Veröffentlichen und planen](#drafts)                         |
| Viele Beiträge auf einmal ändern            | [Mehrfachaktionen](#bulk)                                     |
| Autoren, Kategorien und Tags einrichten     | [Autoren](#authors), [Kategorien](#categories), [Tags](#tags) |
| Das Aussehen des Blogs wählen               | [Layouts](#layouts), [Die Beitragsseite](#post-page)          |
| Beiträge in Discord ankündigen              | [Discord-Ankündigungen](#announcements)                       |
| Ein Problem lösen                           | [Probleme lösen](#troubleshooting)                            |

Beiträge haben keine Kommentarfunktion. Wenn Leser darüber reden sollen, verlinke einen Discord-Kanal.

## Der Blog-Bereich {#blog-screen}

![Der Blog-Bereich mit einem Entwurf, einem geplanten und drei veröffentlichten Beiträgen](@site/docs/assets/sites/de/blog-list.png)

Öffne **Blog** im Sites-Menü deines Dashboards. Der Bereich hat fünf Tabs:

- **Beiträge** - alle deine Beiträge, mit Suche, Filtern und Sammelaktionen. Siehe [Der Tab Beiträge](#posts-tab).
- **Autoren** - Profile für die Menschen, die für deinen Blog schreiben. Siehe [Autoren](#authors).
- **Kategorien & Tags** - deine Kategorien und Werkzeuge zum Aufräumen von Tags. Siehe [Kategorien](#categories) und [Tags](#tags).
- **Darstellung** - **Blog-Layout** und **Zusätze auf der Beitragsseite**. Siehe [Layouts](#layouts) und [Die Beitragsseite](#post-page).
- **Ankündigungen** - **Neue Beiträge auf Discord ankündigen**. Siehe [Discord-Ankündigungen](#announcements).

:::note Nur Blog-Zugriff
Wer auf deinem Server die Berechtigung **Blogbeiträge schreiben** hat, kann Beiträge, Autoren, Kategorien und Tags bearbeiten. Die Tabs **Darstellung** und **Ankündigungen** sind für Leute, die die Einstellungen der Website ändern dürfen.
:::

### Der Tab Beiträge {#posts-tab}

Oben zeigt eine Zahlenreihe **Alle Beiträge**, **Live**, **Geplant**, **Entwürfe** und **Blog-Aufrufe, 30 Tage**. Darunter findest du Beiträge mit:

- **Beiträge durchsuchen** - sucht in Titeln, Teasern und Tags.
- Den Filtern **Status**, **Autor**, **Kategorie** und **Tag**. Bei Kategorien kannst du auch **Keine Kategorie** wählen. **Filter zurücksetzen** setzt sie zurück.
- **Sortieren nach** - **Neueste zuerst**, **Älteste zuerst**, **Titel A-Z** oder **Meiste Aufrufe**.
- Dem Umschalter **Ansicht** - **Karten** oder **Kompakte Liste**. Deine Wahl merken wir uns in deinem Browser.

Jeder Beitrag zeigt Titelbild, Titel, ein Status-Abzeichen (**Live**, **Geplant** mit der Zeit, zu der er live geht, oder **Entwurf**), das Datum, die Avatare seiner Autoren, Kategorie und Tags, die Aufrufe der letzten 30 Tage und einen Hinweis, wenn er auf Discord angekündigt wurde. **Unveröffentlichte Änderungen** erscheint bei einem Live-Beitrag, bei dem Änderungen warten. Mit **Bearbeiten** öffnest du den Beitragseditor. Das Menü **⋯** eines Beitrags hat **Live ansehen**, **Jetzt veröffentlichen**, **Zu Entwürfen verschieben** und **Löschen**. **Jetzt veröffentlichen** postet nichts auf Discord. Hat die Website einen Ankündigungs-Webhook und wurde der Beitrag noch nicht angekündigt, gibt es im Menü zusätzlich **Veröffentlichen und auf Discord ankündigen**.

Wenn du einen einzelnen Beitrag über dieses Menü veröffentlichst, wird er nie auf Discord angekündigt. Um einen Beitrag anzukündigen, nutze das Veröffentlichen-Fenster im Beitragseditor, siehe [Veröffentlichen und planen](#drafts).

#### Sammelaktionen {#bulk}

Setz ein Häkchen bei einem Beitrag oder wähl **Alle auf dieser Seite auswählen**, dann erscheint eine Leiste mit den Aktionen für deine Auswahl. Du kannst bis zu 50 Beiträge auf einmal auswählen.

- **Veröffentlichen** - schaltet die ausgewählten Beiträge sofort live. Setz ein Häkchen bei **Auf Discord ankündigen**, um sie anzukündigen. Das ist standardmäßig aus, damit das Veröffentlichen von 30 Beiträgen nie deinen Kanal flutet. Das Kästchen ist deaktiviert, bis du [Ankündigungen eingerichtet](#announcements) hast.
- **Zu Entwürfen verschieben** - macht die ausgewählten Beiträge wieder zu Entwürfen.
- **Kategorie setzen** - wähl eine Kategorie und klick auf **Kategorie setzen**.
- **Löschen** - entfernt die ausgewählten Beiträge endgültig, nachdem du bestätigt hast.

Wenn einzelne Beiträge fehlschlagen, zum Beispiel weil einer von unserer Inhaltsprüfung markiert wurde, laufen die anderen trotzdem durch. Du siehst, wie viele geklappt haben, und zu jedem fehlgeschlagenen Beitrag einen Grund. Die fehlgeschlagenen Beiträge bleiben ausgewählt, damit du es noch einmal versuchen kannst.

Mit **Neuer Beitrag** beginnst du einen neuen Beitrag.

## Wie schreibe ich einen Beitrag? {#write}

![Der Beitragseditor mit Titel, Formatierungsleiste und Text, rechts die geöffneten Beitragseinstellungen](@site/docs/assets/sites/de/post-editor.png)

Der Beitragseditor ist eine Schreibseite im Vollbild, ohne Ablenkung. Von oben nach unten:

1. **Titelbild** - optional. Wähl ein Bild aus der Bildbibliothek deines Servers. Du kannst es später ersetzen oder entfernen.
2. **Beitragstitel** - die Überschrift deines Beitrags.
3. **Die Formatierungsleiste** - **Fett**, **Kursiv**, Überschriften, **Link**, **Bild einfügen**, Listen, Einzug, **Zitat** und mehr. Die Leiste bleibt beim Scrollen oben am Bildschirm.
4. **Dein Text** - du schreibst ihn so, wie er später aussieht, ganz ohne Code. Das Feld wächst beim Schreiben mit.

Tastenkürzel: **Strg+B** (fett), **Strg+I** (kursiv) und **Strg+K** (Link). Auf dem Mac nutzt du **Cmd** statt **Strg**.

Ein paar Dinge zum Text:

- **Formatierung** - neben den Grundlagen kannst du Durchgestrichenes, Inline-Code, Codeblöcke, Trennlinien und Tabellen einfügen. Außerdem änderst du die **Textfarbe**, die **Schriftgröße** und die **Schriftart** jedes Textes und nimmst alles mit **Formatierung entfernen** wieder weg.
- **Überschriften** - das Überschriften-Menü bietet **Überschrift 1**, **Überschrift 2** und **Überschrift 3**. Dein Beitragstitel ist die Hauptüberschrift der Seite, das sind also Abschnittsüberschriften darunter.
- **Listen** - **Aufzählung** und **Nummerierte Liste** lassen sich verschachteln. Mit **Listeneinzug vergrößern** und **Listeneinzug verringern** schiebst du einen Punkt hinein oder heraus. Bei einem normalen Absatz rücken dieselben Einzug-Knöpfe den ganzen Absatz ein.
- **Bilder** kommen aus der Bildbibliothek deines Servers. Nutze **Bild einfügen**, um eins auszuwählen, und schreib eine **Bildbeschreibung** für Screenreader dazu. Bilder von anderen Websites werden aus dem Beitrag entfernt.
- **Links** müssen mit `https://`, `http://` oder `mailto:` beginnen. Auf deiner Website öffnen sie sich in einem neuen Tab.
- Wird ein Beitrag sehr lang, erscheint unter dem Text ein Zähler. Er wird rot, sobald du über dem Limit bist.

### Quelltext-Ansicht {#source-view}

Enthält ein Beitrag etwas, das der visuelle Editor noch nicht anzeigen kann, etwa eine eingefügte Tabelle oder eigenes HTML, öffnet der Editor stattdessen den reinen Markdown-Text und sagt dir, warum. Mit **Quelltext bearbeiten** und **Visuell** wechselst du selbst zwischen beiden Ansichten. In der Quelltext-Ansicht fügst du mit **Strg+K** einen Link ein, und mit **Tab** und **Umschalt+Tab** rückst du Listenpunkte ein oder aus.

Lässt sich eine Formatierung nicht genau so speichern, wie sie aussieht, zeigen wir dir den Quelltext, damit du ihn zuerst prüfen kannst. Hinter deinem Rücken wird nichts umgeschrieben.

### Farben und Gestaltung in Titel und Auszug {#title-styling}

Titel und Auszug haben eine eigene kleine Formatierungsleiste. Klick ins Feld, dann kannst du **Textfarbe**, **Schriftgröße** und **Schriftart** ändern oder **Formatierung entfernen**. Der Zähler unter dem Feld zählt die Formatierung mit, ein stark gestalteter Titel hat also weniger Platz.

Deine Gestaltung erscheint auf der Beitragsseite, auf den Blog-Karten und in den Links zum vorherigen und nächsten Beitrag. In deinem RSS-Feed, in Discord-Ankündigungen, im Browser-Tab und in Link-Vorschauen stehen Titel und Auszug als einfacher Text.

### Gespeichert wird von selbst {#autosave}

Du musst nicht speichern. Der Editor speichert kurz nachdem du aufhörst zu tippen, und die obere Leiste zeigt dir, ob es geklappt hat:

| Obere Leiste zeigt                                  | Was das heißt                                                                                                        |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Wird gespeichert...** / **Gespeichert**           | Deine Änderungen werden gerade gespeichert oder sind gespeichert.                                                    |
| **Zum Speichern Titel hinzufügen**                  | Ein neuer Beitrag wird erst angelegt, wenn er einen Titel hat.                                                       |
| **Nicht gespeichert: markierte Felder korrigieren** | Etwas ist ungültig. Korrigiere das markierte Feld, dann wird wieder gespeichert.                                     |
| **Nicht gespeichert** mit **Erneut versuchen**      | Speichern hat nicht geklappt. Klick auf **Erneut versuchen**. Willst du die Seite verlassen, warnen wir dich vorher. |
| **Nicht gespeichert: Konflikt** mit **Lösen**       | Der Beitrag wurde woanders geändert. Siehe [Speicher-Konflikte](#conflicts).                                         |

Speichern bringt nie etwas auf deine Website. Das machen nur **Veröffentlichen** und **Aktualisieren**.

Beim Speichern prüfen wir Beiträge außerdem auf unsichere Inhalte. Wird etwas blockiert, siehst du eine Nachricht, was du ändern musst.

### Speicher-Konflikte {#conflicts}

Speichert jemand anderes denselben Beitrag, während du ihn bearbeitest, zum Beispiel ein Teammitglied oder du selbst in einem anderen Tab, hören wir auf zu speichern, damit nichts von dessen Arbeit überschrieben wird. Die obere Leiste zeigt **Nicht gespeichert: Konflikt**, und ein Fenster **Speicher-Konflikt** fragt, wie du weitermachen willst:

- **Neueste Version laden** - verwirft deine Änderungen an diesem Beitrag und lädt die Version, die woanders gespeichert wurde.
- **Mit meiner Version überschreiben** - ersetzt die anderen Änderungen durch deine.

Bis du dich entscheidest, bleiben deine Änderungen sicher im Editor, und du kannst nicht veröffentlichen. Mit **Lösen** in der oberen Leiste öffnest du das Fenster wieder. Seiten im Website-Editor sind genauso geschützt, siehe [Wenn eine Seite woanders geändert wurde](/docs/sites/publishing#conflicts).

### Beitragseinstellungen {#post-settings}

Alles außer Titelbild, Titel und Text findest du unter **Beitragseinstellungen** in der oberen Leiste. Sie öffnen sich als Leiste auf der rechten Seite. Schließen kannst du sie mit **Esc** oder mit einem Klick daneben.

- **URL-Name** - die Webadresse deines Beitrags. Die volle Adresse steht darunter. Bei einem neuen Beitrag folgt sie dem Titel, bis du sie selbst änderst, und **Auf Titel zurücksetzen** baut sie wieder aus dem Titel. Sie nutzt Kleinbuchstaben, Zahlen und Bindestriche. Jeder Beitrag braucht seinen eigenen URL-Namen.
- **Auszug** - ein kurzer Anrisstext. Er erscheint unter dem Titel auf deiner Blog-Seite und im Block Neueste Beiträge, in deinem RSS-Feed und in Discord-Ankündigungen. Er hat dieselbe Formatierungsleiste wie der Titel. Optional. Lässt du ihn leer, nutzen Discord-Ankündigungen stattdessen den Anfang deines Beitragstextes.
- **Tags** - kurze Schlagwörter, angezeigt am Beitrag, auf seiner Karte und in deinem RSS-Feed. Drück nach jedem Tag die **Eingabetaste**. Tags, die du schon bei anderen Beiträgen genutzt hast, werden beim Tippen vorgeschlagen.
- **Autoren** - wähl mit **Autor hinzufügen** einen oder mehrere deiner [Autorenprofile](#authors). Der erste ist der **Hauptautor**, mit den Pfeilen änderst du die Reihenfolge. Ein Beitrag kann bis zu 5 Autoren haben. Lass das Feld leer, wenn keine Autorenzeile erscheinen soll. **Autoren verwalten** führt dich in den Tab Autoren.
- **Kategorie** - wähl eine deiner [Kategorien](#categories) oder **Keine Kategorie**. **Kategorien verwalten** führt dich in den Tab Kategorien & Tags.
- **Inhaltsverzeichnis anzeigen** - siehe [Inhaltsverzeichnis](#toc).
- **Suche & Teilen** - **Titel beim Teilen**, **Beschreibung beim Teilen** und **Bild beim Teilen** werden genutzt, wenn jemand den Beitrag teilt. Leer gelassen gelten stattdessen Beitragstitel, Auszug und Titelbild.
- **Beitrag löschen** - entfernt den Beitrag endgültig, nachdem du bestätigt hast.

### Inhaltsverzeichnis {#toc}

Lange Beiträge lesen sich leichter, wenn man darin springen kann. Schalte in den Beitragseinstellungen **Inhaltsverzeichnis anzeigen** ein, dann bekommt der Beitrag oben ein **Inhaltsverzeichnis** mit einem Link zu jeder seiner Überschriften. Es ist standardmäßig aus und erscheint nur, wenn der Beitrag mindestens zwei Überschriften hat.

Auf den normalen Seiten deiner Website übernimmt das der Block **Inhaltsverzeichnis**. Du findest ihn in der Blockauswahl unter **Inhalt**. Siehe [den Blockkatalog](/docs/sites/editor#block-catalog).

### Vorschau {#preview}

Wechsle in der oberen Leiste von **Schreiben** zu **Vorschau**, um deinen Beitrag so zu sehen, wie er auf deiner Website aussehen wird, mit deinem Theme, Menü und Fußbereich. Die Vorschau zeigt genau das, was gerade im Editor steht, auch Änderungen, die noch gespeichert werden. Mit den Knöpfen für Desktop und Mobil prüfst du beide Größen.

In der Vorschau fehlen die Links zum vorherigen/nächsten Beitrag, und beim Datum steht, wann der Beitrag geplant ist oder dass er noch nicht veröffentlicht ist. Links in der Vorschau führen nirgendwohin. Wechselst du zurück zu **Schreiben**, bist du genau da, wo du aufgehört hast.

## Wie veröffentliche oder plane ich einen Beitrag? {#drafts}

Ein Beitrag ist in einem von drei Zuständen:

- **Entwurf** - nur für dich im Dashboard sichtbar.
- **Geplant** - geht zur gewählten Zeit von selbst online.
- **Veröffentlicht** - auf deinem Blog für alle lesbar.

Zum Veröffentlichen klickst du in der oberen Leiste auf **Veröffentlichen**. Es öffnet sich ein kleines Fenster:

- **Wann** - **Jetzt** oder **Planen für** ein Datum und eine Uhrzeit. Zeiten gelten in deiner eigenen Zeitzone, und wir zeigen dir, welche das ist.
- **In Discord ankündigen** - setz den Haken, um den Beitrag auf deinem Server anzukündigen. Die Option erscheint nur, wenn Ankündigungen eingerichtet sind, siehe [Discord-Ankündigungen](#announcements).
- Eine kurze Checkliste erinnert dich, wenn der Beitrag **Kein Titelbild** oder keinen Auszug hat. Sie hält dich nie vom Veröffentlichen ab.

Bestätige mit **Jetzt veröffentlichen** oder **Planen**. Ein geplanter Beitrag geht zur gewählten Zeit von selbst online. Du musst dafür nicht online sein.

Um die Zeit eines geplanten Beitrags zu ändern, klick in der oberen Leiste auf **Geplant**. Du kannst eine neue Zeit wählen oder ihn sofort veröffentlichen.

Das **⋯**-Menü neben dem Knopf hat den Rest:

- **Zurückziehen** - macht einen veröffentlichten oder geplanten Beitrag wieder zum Entwurf und nimmt ihn von deiner Website.
- **Änderungen verwerfen** - siehe unten.
- **Auf der Website öffnen** - öffnet den veröffentlichten Beitrag in einem neuen Tab.

### Einen veröffentlichten Beitrag bearbeiten {#editing-live}

Du kannst an einem Beitrag weiterarbeiten, nachdem er veröffentlicht ist. Deine Änderungen werden beim Tippen gespeichert, aber deine Besucher sehen weiter die veröffentlichte Fassung, bis du auf **Aktualisieren** klickst. Solange etwas wartet, zeigt die obere Leiste **Veröffentlicht · unveröffentlichte Änderungen**.

- **Aktualisieren** bringt deine Änderungen auf deine Website.
- **Änderungen verwerfen** im **⋯**-Menü wirft deine Änderungen weg und kehrt zur veröffentlichten Fassung zurück.
- **Zurückziehen** behält deine neuesten Änderungen, damit nichts verloren geht. Der Beitrag wird einfach wieder ein Entwurf.

Geplante Beiträge funktionieren genauso. Deine Änderungen warten, bis du auf **Aktualisieren** klickst, damit eine halbfertige Änderung nicht von selbst mit online geht, wenn die geplante Zeit kommt.

## Deine Blog-Seite {#blog-page}

Veröffentlichte Beiträge erscheinen unter **`/blog`** auf deiner Website, die neuesten zuerst. Bei vielen Beiträgen wird die Seite aufgeteilt, und Knöpfe führen zu neueren und älteren Beiträgen. Außerdem gibt es einen sichtbaren Link zu deinem [RSS-Feed](#rss). Ist die [Suche](/docs/sites/search) für deine Website eingeschaltet, erscheint oben auf der Blog-Seite ein Suchfeld.

Jeder Beitrag hat seine eigene Seite unter `/blog/<slug>`.

Der Blog nutzt das Theme, das Menü und den Fußbereich deiner Website, damit er sich wie der Rest deiner Website anfühlt. Um ihn aus deinem Menü zu verlinken, füge im Bereich Navigation den eingebauten Eintrag **Blog** hinzu. Deine Blog-Seite und jeder Beitrag stehen außerdem in der Sitemap deiner Website für Suchmaschinen.

### Layouts {#layouts}

Unter **Blog-Layout** im Tab **Darstellung** wählst du, wie Beiträge angeordnet werden. Klick danach auf **Speichern**.

| Layout            | So sieht es aus                                                                                              | Gut für                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| **Liste**         | Übersichtliche Zeilen mit dem Datum neben jedem Beitrag. Dein neuester Beitrag bekommt einen größeren Titel. | Die meisten Blogs, vor allem ohne Titelbilder |
| **Hervorgehoben** | Dein neuester Beitrag bekommt oben ein großes, gestaltetes Panel. Die übrigen stehen darunter.               | Blogs mit jeweils einer großen Geschichte     |
| **Raster**        | Ein Raster aus Karten mit Titelbildern. Beiträge ohne Titelbild bekommen eine schlichte Textkarte.           | Beiträge, die alle ein Titelbild haben        |

Das Layout ändert sich auf deiner Website sofort, ohne dass du deine Website neu veröffentlichen musst.

### Die Beitragsseite {#post-page}

Jede Beitragsseite beginnt mit einem Kopfbereich in den Farben deines Themes:

- ein Link zurück zu allen Beiträgen,
- Datum, Autoren und Lesezeit. Jeder Autor wird genannt und verlinkt auf seine Autorenseite,
- die Kategorie als kleines Label, das auf die Kategorieseite verlinkt,
- der Titel,
- die Tags.

Direkt nach dem Kopfbereich kommt das Titelbild. Hast du das [Inhaltsverzeichnis](#toc) eingeschaltet, folgt es als Nächstes, danach dein Text. Nach dem Text folgen:

- Eine Karte **Über den Autor** pro Autor, mit Bild, Name, Bio und Links.
- **Ähnliche Beiträge**, bis zu 3. Beiträge aus derselben Kategorie kommen zuerst, danach Beiträge mit einem gemeinsamen Tag. Passt nichts, entfällt der Block.
- Links zum vorherigen und nächsten Beitrag.

Unter **Zusätze auf der Beitragsseite** im Tab **Darstellung** kannst du **Geschätzte Lesezeit anzeigen** und **Links zum vorherigen/nächsten Beitrag anzeigen** ausschalten. Beides ist standardmäßig an, und Änderungen erscheinen auf deiner Website, sobald du auf **Speichern** klickst.

Teilt jemand einen Beitrag, nutzt die Link-Vorschau die Einstellungen unter **Suche & Teilen** des Beitrags, sonst seinen Titel, Auszug und sein Titelbild.

## Autoren {#authors}

Autoren sind Profile, die du einmal anlegst und beliebig vielen Beiträgen zuordnest. Sie sind keine Discord-Mitglieder, daher wird nichts über dein Team angezeigt. Öffne den Tab **Autoren** und klick auf **Neuer Autor**:

- **Name** - bis zu 60 Zeichen, etwa "Das Mod-Team".
- **Link** - die Adresse der Autorenseite. Lass das Feld leer, dann erstellen wir sie aus dem Namen. Wenn du den Namen später änderst, bleibt der Link gleich.
- **Bio** - ein kurzer Text, bis zu 500 Zeichen.
- **Bild** - ein Bild aus der Bildbibliothek deines Servers.
- **Links** - bis zu 5 Links, jeweils mit Bezeichnung und einer Adresse, die mit `https://` beginnt.

Du kannst bis zu 50 Autoren pro Website haben, und ein Beitrag kann bis zu 5 haben, wobei der erste der Hauptautor ist.

Jeder Autor bekommt eine Seite unter **`/blog/author/<slug>`** mit Bild, Bio, Links und allen seinen veröffentlichten Beiträgen. Die Liste aller Autoren findest du unter **`/blog/authors`**. Ein Autor erscheint dort, und seine Seite existiert, erst wenn mindestens ein veröffentlichter Beitrag ihn nennt. Ein Profil, das du vorab anlegst, bleibt bis dahin privat. Weil die Adresse `/blog/authors` von dieser Liste belegt ist, kann ein neuer Beitrag `authors` oder `tags` nicht als URL-Namen nutzen. Bestehende Beiträge mit diesen URL-Namen funktionieren weiter.

Beiträge, die du vor den Autorenprofilen geschrieben hast, behielten ihre frei eingegebenen Autorennamen. Wir haben sie automatisch in Autorenprofile umgewandelt, sodass jede bestehende Autorenseite ihre Adresse behält.

Wenn du einen Autor löschst, wird er aus seinen Beiträgen entfernt. Die Beiträge bleiben.

## Kategorien {#categories}

Eine Kategorie gruppiert Beiträge nach Thema, etwa "Patchnotes" oder "Events". Jeder Beitrag ist in höchstens einer Kategorie. Öffne den Tab **Kategorien & Tags** und klick auf **Neue Kategorie**, um einen **Namen** (bis zu 40 Zeichen), einen **Link** und optional eine **Beschreibung** (bis zu 300 Zeichen) festzulegen, die auf der Kategorieseite erscheint. Du kannst bis zu 30 Kategorien haben.

Jede Kategorie bekommt eine Seite unter **`/blog/category/<slug>`** mit ihrer Beschreibung und allen veröffentlichten Beiträgen, sobald sie mindestens einen hat. Deine `/blog`-Seite zeigt eine Zeile **Nach Kategorie durchsuchen**. Die Kategorie eines Beitrags erscheint als Label auf seiner Karte und auf der Beitragsseite.

Wenn du eine Kategorie löschst, bleiben ihre Beiträge erhalten. Sie haben danach nur keine Kategorie mehr.

## Tags {#tags}

Tags sind frei eingegebener Text, den du in den Einstellungen jedes Beitrags vergibst. Jeder Tag verlinkt auf **`/blog/tag/<tag>`**, eine Seite mit allen veröffentlichten Beiträgen mit diesem Tag, neueste zuerst. Alle deine Tags findest du unter **`/blog/tags`**, und deine `/blog`-Seite zeigt eine Zeile **Nach Tag durchsuchen** mit deinen am häufigsten genutzten.

Die Adresse nutzt eine vereinfachte Form des Namens: Kleinbuchstaben, Leerzeichen und Satzzeichen werden zu Bindestrichen ("Patch Notes!" wird zu `/blog/tag/patch-notes`). Schreibvarianten wie "News", "news" und "News!" zählen als ein Tag und teilen sich eine Seite, die Überschrift nutzt die Schreibweise, die du am häufigsten verwendest. Namen, die zur selben Adresse vereinfacht werden, werden zusammengeführt, sodass "C", "C++" und "C#" alle unter `/blog/tag/c` zu finden sind. Ein Tag, den kein veröffentlichter Beitrag nutzt, zeigt eine "Nicht gefunden"-Seite. Nur eine Seite hinter der letzten Seite einer Liste wird vor Suchmaschinen versteckt. Listen mit Beiträgen kommen automatisch in die Sitemap deiner Website.

### Tag-Werkzeuge {#tag-tools}

Die Liste **Tags** im Tab **Kategorien & Tags** zeigt jeden Tag mit der Anzahl der Beiträge, die ihn nutzen (Entwürfe eingeschlossen), und den Schreibvarianten, die er abdeckt. Damit räumst du auf:

- **Umbenennen** - gibt den Tag in jedem Beitrag einen neuen Namen.
- **Zusammenführen** - wähl zwei oder mehr Tags aus, gib den Tag ein, zu dem sie werden sollen, und klick auf **Zusammenführen**.
- **Löschen** - entfernt den Tag aus jedem Beitrag, nachdem du bestätigt hast. Die Beiträge bleiben.

Diese Werkzeuge ändern alle Beiträge auf einmal, Entwürfe eingeschlossen, und die Änderungen sind sofort live. Steckt ein Tag in zu vielen Beiträgen, um ihn auf einmal zu ändern, wird nichts geändert.

## RSS-Feed {#rss}

Dein Blog hat einen RSS-Feed unter **`/blog/rss.xml`**. Er listet deine neuesten Beiträge mit Titel, Auszug, Tags, allen Autoren und einem Link zum ganzen Beitrag. Leser können ihn in einem RSS-Reader abonnieren, und du kannst ihn nutzen, um deine Beiträge in andere Tools einzuspeisen, die RSS lesen.

## Der Block Neueste Beiträge {#latest-posts}

Um deine neuesten Beiträge auch anderswo zu zeigen, zum Beispiel auf deiner Startseite, füge den Block **Neueste Beiträge** auf einer beliebigen Seite hinzu. Er zeigt Karten, die zu deinen neuesten Beiträgen führen. Wie viele Karten er zeigt, legst du in den Optionen des Blocks mit **Wie viele Beiträge** fest. Standardmäßig sind es 3. Im Editor zeigt er Beispielkarten. Auf deiner Website zeigt er immer deine aktuellen veröffentlichten Beiträge.

## Dein Blog im Editor {#editor-preview}

Du kannst dir deinen Blog auch im Website-Editor ansehen. Öffne oben im Editor die Seitenauswahl und wähl unter deinen Seiten **Blog**. Der Eintrag erscheint, sobald du einen veröffentlichten Beitrag hast oder dein Menü auf den Blog verlinkt.

Der Editor zeigt dann deine echte Blog-Seite mit deinem Design. Klick auf einen Beitrag, um ihn anzusehen, und blättere mit den Seitenknöpfen. Diese Ansicht ist nur zum Anschauen. Die Leiste links hat **Blog öffnen** und **Blog-Layout-Einstellungen**, die dich in den Blog-Bereich bringen. Die Bereiche **Design** und **Footer & Leiste** funktionieren weiter, so kannst du dein Theme anpassen, während du deinen Blog ansiehst.

## Wie kündige ich Beiträge in Discord an? {#announcements}

Dein Blog kann eine Nachricht in einem Discord-Kanal posten, sobald ein Beitrag online geht. Richte das unter **Neue Beiträge auf Discord ankündigen** im Tab **Ankündigungen** ein:

1. Öffne in Discord die Einstellungen des Kanals, in dem gepostet werden soll. Leg unter **Integrationen** einen Webhook an und kopier seine URL.
2. Füg sie in **Discord-Webhook-URL** ein.
3. Optional: Um eine Rolle zu pingen, trag ihre ID in **Rolle pingen (optional)** ein. Eine Rollen-ID kannst du kopieren, wenn der Entwicklermodus in Discord an ist.
4. Wähl unter **Titelbild**, wie das Titelbild des Beitrags in der Nachricht erscheint: **Großes Bild** oder **Kleines Bild neben dem Text**.
5. Klick auf **Speichern**.
6. Klick auf **Vorschau senden**, um zu sehen, wie eine Ankündigung aussieht. Siehe [Vorschau senden](#announcement-preview).

![Der Tab Ankündigungen im Blog-Bereich mit Discord-Webhook-URL, Rolle pingen und Titelbild](@site/docs/assets/sites/de/blog-announcements.png)

Um Ankündigungen abzuschalten, leere die Webhook-URL und speichere.

### So sieht die Ankündigung aus {#announcement-card}

Jede Ankündigung ist eine Karte auf deinem Server, in der Akzentfarbe deines Website-Themes. Sie zeigt:

- den Namen deiner Website,
- das Titelbild, groß oder klein, so wie du es gewählt hast. Beiträge ohne Titelbild zeigen kein Bild,
- den Titel des Beitrags und seinen Auszug. Ist der Auszug leer, nehmen wir stattdessen den Anfang des Beitragstextes,
- **In diesem Beitrag** mit den ersten Überschriften, wenn der Beitrag mindestens zwei hat,
- die Autoren, die Kategorie, die Lesezeit (wenn du sie auf deinen Beitragsseiten anzeigst) und das Datum,
- die Tags,
- einen Knopf **Beitrag lesen**, der den Beitrag öffnet.

Die Wörter rund um deinen Inhalt, etwa **In diesem Beitrag** und **Beitrag lesen**, richten sich nach der Sprache deiner Website. Sie erscheinen auf Deutsch oder Englisch, bei jeder anderen Sprache auf Englisch. Alles, was du selbst geschrieben hast, bleibt genau so, wie du es geschrieben hast.

Nur die gewählte Rolle kann gepingt werden. Nichts, was in einem Beitrag steht, kann jemanden pingen. Kann Discord die Karte aus irgendeinem Grund nicht zeigen, schicken wir stattdessen eine einfachere Nachricht.

### Vorschau senden {#announcement-preview}

**Vorschau senden** postet deinen neuesten veröffentlichten Beitrag in den Kanal, damit du die Karte mit echtem Inhalt prüfen kannst. Hast du noch keinen Beitrag veröffentlicht, siehst du eine Beispielkarte. Eine kurze Zeile darüber sagt, dass es eine Vorschau ist.

Eine Vorschau pingt nie jemanden, auch nicht deine Rolle. Sie zählt außerdem nicht als echte Ankündigung, der Beitrag wird also trotzdem angekündigt, wenn er online geht. Sie nutzt nur, was du gespeichert hast. Klick also zuerst auf **Speichern**, wenn du etwas geändert hast.

### So verhalten sich Ankündigungen {#announcement-rules}

- **Jeder Beitrag wird genau einmal angekündigt.** Bearbeiten, Aktualisieren oder Zurückziehen und erneutes Veröffentlichen schickt ihn nicht noch einmal.
- **Geplante Beiträge** werden angekündigt, wenn sie online gehen, meist innerhalb einer Minute.
- **Du kannst sie auslassen.** Nimm beim Veröffentlichen den Haken bei **In Discord ankündigen** raus, dann wird dieser Beitrag nie angekündigt. Das Veröffentlichen im Tab Beiträge kündigt nur an, wenn du bei einer Sammelveröffentlichung **Auf Discord ankündigen** anhakst.
- **Deine bisherigen Beiträge werden nicht angekündigt.** Wenn du Ankündigungen einrichtest, landen deine älteren Beiträge nicht in Discord. Nur ein Beitrag, der etwa in der letzten Stunde online gegangen ist, kann noch angekündigt werden, sobald du den Webhook speicherst.
- **Deine Website muss live sein.** Solange deine Website nicht veröffentlicht ist oder im Wartungsmodus steckt, werden keine Ankündigungen verschickt.
- Ist Discord in dem Moment nicht erreichbar, fällt die Ankündigung aus und wird nicht wiederholt.

Sind Ankündigungen eingerichtet, zeigt das Veröffentlichen-Fenster **In Discord ankündigen**. Sind sie es nicht, steht dort ein Hinweis mit dem Link **Einrichten**. Wurde ein Beitrag schon angekündigt, siehst du dort das Datum der Ankündigung.

## Was sofort live ist und was du veröffentlichen musst {#live}

Beiträge warten nicht darauf, dass du deine ganze Website veröffentlichst. Wenn du einen Beitrag veröffentlichst oder aktualisierst, erscheint er sofort auf deinem Blog. Das gilt auch für das Blog-Layout, die Zusätze auf der Beitragsseite und den Block Neueste Beiträge, der immer deine aktuellen Beiträge zeigt.

Autoren, Kategorien und Tags sind live, sobald du sie speicherst, weil ihre Seiten sofort öffentlich sind. Beim Speichern werden sie von unserer Inhaltsprüfung geprüft. Wenn du die Autoren oder die Kategorie eines bereits veröffentlichten Beitrags änderst, läuft das wie jede andere Änderung: Sie wartet im Entwurf, bis du auf **Aktualisieren** klickst.

Zwei Dinge solltest du wissen:

- Dein Blog ist nur sichtbar, solange deine Website selbst veröffentlicht ist und nicht im Wartungsmodus steckt.
- Theme, Menü und Fußbereich rund um deinen Blog kommen aus der zuletzt veröffentlichten Fassung deiner Website. Änderst du dein Design, veröffentliche deine Website, damit es auch auf dem Blog erscheint. Siehe [Veröffentlichen](/docs/sites/publishing).

## Probleme lösen {#troubleshooting}

**Mein neuer Beitrag ist nicht auf der Website.**
Er ist noch ein Entwurf oder für später geplant, oder deine Website ist nicht veröffentlicht bzw. im Wartungsmodus.

**Meine Änderung an einem veröffentlichten Beitrag erscheint nicht.**
Klick auf **Aktualisieren**. Bis dahin zeigt die obere Leiste, dass es unveröffentlichte Änderungen gibt.

**Ein neuer Beitrag wird nicht gespeichert.**
Er braucht zuerst einen Titel (**Zum Speichern Titel hinzufügen**). Andere Meldungen stehen unter [Speichern](#autosave).

**Es kam keine Discord-Ankündigung.**
Jeder Beitrag wird nur einmal angekündigt, und nur, wenn du das Häkchen zum Ankündigen setzt. Prüfe den Webhook im Tab für Ankündigungen, ob deine Website veröffentlicht und nicht im Wartungsmodus ist, und nutze die Vorschau-Nachricht.

**Der Blog zeigt mein neues Design nicht.**
Design, Menü und Footer kommen aus deiner letzten Veröffentlichung. Veröffentliche deine Website.
