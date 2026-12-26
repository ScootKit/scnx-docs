---
sidebar_position: 8
title: "SCNX Sites Einstellungen: Karten und Felder"
description: "Alle Karten der Einstellungen von SCNX Sites: Allgemein, Suche & Teilen, Rechtliche Angaben, Bot-Schutz, Wartungsmodus, Branding und Gefahrenzone."
sidebar_label: "Einstellungen"
---

# Einstellungen {#settings}

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

**Einstellungen** findest du im Sites-Menü im Dashboard deines Servers, neben **Übersicht**, **Seiten**, **Editor**, **Navigation**, **Blog**, **Formulare** und **Domains**.

In den **Einstellungen** steckt alles zu deiner Website, was keine Seite und kein Design ist. Die Seite ist in Karten aufgeteilt, in dieser Reihenfolge: **Allgemein**, **Suche & Teilen**, **Rechtliche Angaben**, **Bot-Schutz**, **Benutzerdefinierte Bot-Abläufe** (nur auf Servern, auf denen das verfügbar ist), **Wartungsmodus**, **Branding** und **Gefahrenzone**.

![Die Karte Allgemein auf der Seite Einstellungen](@site/docs/assets/sites/de/settings.png)

Jede Karte hat ihren eigenen **Speichern**-Button, es ändert sich also nichts, bis du die jeweilige Karte speicherst. Alle mit Zugriff auf die Website können diese Seite öffnen. Zum Ändern einer Karte brauchst du die Berechtigung **Website bearbeiten & veröffentlichen**, zum Löschen der Website **Domains, Zurücksetzen & Löschen** (oder **Administrator der Website**). Siehe [Wer eine Website bearbeiten kann](/de/docs/sites/intro#permissions). Hat dein Server den Sites-Zugang verloren, funktionieren nur noch **Rechtliche Angaben** und die **Gefahrenzone**. Siehe [Wenn dein Server den Zugang verliert](/de/docs/sites/intro#access-lost).

:::note Manche Einstellungen brauchen eine Veröffentlichung
**Allgemein** und **Suche & Teilen** gehören zum Entwurf deiner Website. Nach dem Speichern erreichen deine Änderungen Besucher mit deiner nächsten [Veröffentlichung](/docs/sites/publishing#publish). Alles andere auf dieser Seite, auch der Schalter für das Vorschaubild, wirkt sofort nach dem Speichern. Die vollständige Liste findest du unter [Was eine Veröffentlichung braucht und was live ist](/docs/sites/publishing#snapshot).
:::

## Allgemein {#general}

- **Website-Name**: der Name deiner Website, angezeigt im Browser-Tab und in Link-Vorschauen.
- **Beschreibung**: eine kurze Zusammenfassung deiner Community, genutzt für Suchmaschinen und Link-Vorschauen.
- **Sprache**: die Sprache der vorgegebenen Texte deiner Website, etwa Buttons und Beschriftungen. Du kannst **English** oder **Deutsch** wählen. Deine eigenen Inhalte bleiben genau so, wie du sie geschrieben hast.
- **Favicon**: das kleine Symbol im Browser-Tab. Wähle ein Bild aus der Bildbibliothek deines Servers. Legst du keins fest, nutzt deine Website das Icon deines Discord-Servers.

## Suche & Teilen {#sharing}

Diese Karte legt fest, wie deine Website in Suchergebnissen aussieht und wenn jemand einen Link zu ihr teilt, zum Beispiel auf Discord oder Twitter/X.

- **Titel beim Teilen**: der Titel in Link-Vorschauen. Setzt du einen, gilt er für jede Seite. Lässt du ihn leer, nutzt jede Seite ihren eigenen Seitentitel. Blog-Beiträge nutzen immer ihren eigenen Titel.
- **Beschreibung beim Teilen**: der Text unter dem Titel. Lässt du sie leer, wird die **Beschreibung** deiner Website genutzt.
- **Bild beim Teilen**: das Vorschaubild. Wähle eins aus der Bildbibliothek deines Servers.
- **Websuche aktivieren**: fügt deiner Navigation und deinem Blog ein Suchfeld und eine Seite `/search` hinzu, damit Besucher deine veröffentlichten Seiten und Beiträge durchsuchen können. Sie ist bei neuen Websites an und bei bereits bestehenden aus. Sie lässt sich nicht aktivieren, solange eine Seite oder Weiterleitung `/search` nutzt. Siehe [Websuche](/docs/sites/search).

Unter diesen Feldern liegt ein Schalter für das **erzeugte Vorschaubild**. Ist er an und hast du kein **Bild beim Teilen** festgelegt, erstellen wir ein Vorschaubild für dich: eine breite Karte mit deinem Website-Namen, deiner Beschreibung und deinem Server-Icon, in den Farben und der Überschriften-Schrift deines Themes. Sie aktualisiert sich von selbst, wenn sich davon etwas ändert, du musst sie also nie neu erstellen.

Schaltest du ihn aus, zeigen geteilte Links dein **Bild beim Teilen**, falls du eins festgelegt hast, und sonst das Icon deines Servers. Dieser Schalter ist live und braucht keine Veröffentlichung.

### Von Suchmaschinen gefunden werden {#search-engines}

Für Suchmaschinen wie Google musst du nichts einrichten. Sobald deine Website veröffentlicht ist, hat sie automatisch:

- eine **Sitemap** unter `/sitemap.xml`: eine Liste all deiner Seiten und veröffentlichten Blog-Beiträge, die Suchmaschinen lesen, um sie zu finden. Deine Seiten stehen darin in der Reihenfolge, die du auf dem Bildschirm [Seiten](/docs/sites/pages-and-navigation#pages) festlegst.
- eine **robots.txt** unter `/robots.txt`: eine kurze Datei, die Suchmaschinen sagt, was sie sich ansehen dürfen. Sie erlaubt deine ganze veröffentlichte Website.

Deine Entwürfe bleiben aus den Suchergebnissen draußen. [Vorschau-Links](/docs/sites/publishing#preview) sind so markiert, dass Suchmaschinen sie nicht aufnehmen, und eine Website, die noch nicht veröffentlicht ist oder im Wartungsmodus läuft, bittet Suchmaschinen, fernzubleiben.

## Rechtliche Angaben und Bot-Schutz {#legal}

Unter **Rechtliche Angaben** verlinkst du deine Datenschutzerklärung, dein Impressum und einen Kontakt für Datenfragen. Unter **Bot-Schutz** wählst du die Spam-Prüfung deiner Formulare: **Einfache Prüfung im Browser**, **Unsichtbare Prüfung** oder **Sichtbares Rätsel**, siehe [Vergleich](/docs/sites/forms#captcha). Beides ist vor allem wichtig, sobald deine Website ein Formular hat, deshalb erklären wir es auf der Seite [Formulare](/docs/sites/forms). Beides wirkt sofort.

Das Feld **Impressum** ist für einen Link zu deinem Impressum, also einer Seite, die sagt, wer die Website betreibt und wie man diese Person erreicht. Es muss ein vollständiger Link mit `https://` sein und erscheint im Footer deiner Website neben der Datenschutzerklärung. Wir schreiben es nicht für dich. Offizielle Anlaufstellen findest du unter [Inhaltsregeln & Rechtliches](/docs/sites/content-and-legal#imprint-and-privacy).

## Darf mein Bot meine Website nutzen? {#bot-flows}

Mit der Karte **Benutzerdefinierte Bot-Abläufe** dürfen Abläufe aus dem Editor deines eigenen Bots mit deiner Website arbeiten, zum Beispiel auf Formularantworten reagieren, Beiträge schreiben oder Formulare öffnen und schließen. **Benutzerdefinierte Bot-Abläufe erlauben** schaltet alles ein. Unter **Erweitert** stellst du jedes Teil einzeln ein:

| Schalter                                   | Was ein Flow darf                                                                                                                                                                                                        |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Website-Details lesen**                  | Formulare auflisten und reagieren, wenn ein Beitrag live geht oder ein Formular schließt                                                                                                                                 |
| **Formular-Antworten lesen**               | Auf abgesendete Formulare reagieren und lesen, was Besucher geschrieben haben. Antworten können personenbezogene Daten enthalten, und Kopien, die ein Flow anlegt, bleiben über deine Aufbewahrungszeit hinaus erhalten. |
| **Beiträge schreiben und veröffentlichen** | Blogbeiträge erstellen, ändern und zurückziehen, auch zeitgesteuert. Veröffentlichte Beiträge sieht jeder.                                                                                                               |
| **Formulare öffnen und schließen**         | Deine Formulare öffnen und schließen                                                                                                                                                                                     |

Siehe [Custom-Commands-Flows für deine Website](/docs/custom-commands/scnx-sites).

## Wartungsmodus und Gefahrenzone {#maintenance-and-delete}

Der **Wartungsmodus** ersetzt deine ganze Website vorübergehend durch einen kurzen Hinweis. In der **Gefahrenzone** löschst du deine Website. Beides erklären wir unter [Veröffentlichen & Live gehen](/docs/sites/publishing).

## Branding {#branding}

Die Karte **Branding** zeigt dir, ob dein Footer die kleine SCNX-Zeile zeigt, also das SCNX-Logo mit den Worten "Diese Website läuft auf SCNX". Dort steht **SCNX-Zeile sichtbar** oder **SCNX-Zeile ausgeblendet**. Hier gibt es nichts einzustellen: Das richtet sich automatisch nach dem Tarif deines Servers. Unser Professional-Tarif und unser Enterprise-Tarif blenden die Zeile aus. Ein Tarifwechsel erreicht deine Website innerhalb weniger Minuten, ohne Veröffentlichung.

Der Button **Missbrauch melden** bleibt in jedem Tarif in deinem Footer. Siehe [Branding](/docs/sites/intro#branding).

## Probleme lösen {#troubleshooting}

**Ich habe Website-Namen oder Vorschaubild geändert, Besucher sehen aber das alte.**
**Allgemein** und **Suche & Teilen** gehören zum Entwurf. Veröffentliche deine Website. Dienste wie Discord zeigen eine alte Link-Vorschau unter Umständen noch eine Weile.

**Ich kann eine Karte nicht speichern.**
Du brauchst die Berechtigung **Website bearbeiten & veröffentlichen**. Hat SCNX deine Website offline genommen oder fehlt der Sites-Zugang, sind die meisten Karten gesperrt.

**„Websuche aktivieren" lässt sich nicht einschalten.**
Eine Seite oder Weiterleitung nutzt `/search`. Ändere oder entferne sie zuerst.

**Die Karte „Benutzerdefinierte Bot-Abläufe" fehlt.**
Sie erscheint nur auf Servern, auf denen Bot-Abläufe für Websites verfügbar sind.
