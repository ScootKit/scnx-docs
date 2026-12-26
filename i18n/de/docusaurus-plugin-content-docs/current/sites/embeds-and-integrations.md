---
sidebar_position: 2.7
title: Videos, Karten und andere Dienste auf deiner Website
description: "YouTube, Twitch, Spotify, Google Maps, Kalender und Formulare auf deiner SCNX-Website einbetten, Trustpilot oder Plausible nutzen und eigenes HTML zeigen."
---

# Videos, Karten und andere Dienste auf deiner Website

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

Deine Website kann Inhalte anderer Dienste zeigen. Dafür gibt es drei Wege:

| Weg                                                       | Wofür                                                           | Wo                                               |
| --------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------ |
| [Einbettung](#embed-block)                                | Video, Karte, Kalender, Formular, Newsletter und mehr           | Auf einer Seite, im Editor                       |
| [Integrationen für die ganze Website](#site-integrations) | Bewertungen, Besucherstatistiken, Bestätigung bei Suchmaschinen | Editor > **Footer & Leiste** > **Integrationen** |
| [Eigenes HTML](#custom-html)                              | Eine fertige HTML-Seite ohne Scripts                            | Auf einer Seite, im Editor                       |

## Wie bette ich ein Video, eine Karte oder einen Kalender ein? {#embed-block}

1. Öffne den [Editor](/docs/sites/editor) und füge einen Block hinzu.
2. Wähle in der Blockauswahl den Filter **Integrationen** und einen Dienst, oder nimm den Block **Einbettung** unter **Inhalt**.
3. Füge unter **URL** den Teilen-Link oder den iframe-Code des Dienstes ein.
4. Gib bei Bedarf einen **Titel** an (für Screenreader und Platzhalter) und wähle das **Seitenverhältnis**: **Standard**, 16:9, 4:3, 1:1 oder **Feste Höhe** mit **Höhe (px)**.
5. [Veröffentliche](/docs/sites/publishing) deine Website.

Im Editor siehst du einen Platzhalter. Den Inhalt selbst siehst du in der Vorschau und auf der Live-Website. Pro Seite gibt es eine Höchstzahl an Einbettungen.

## Welche Dienste kann ich einbetten? {#providers}

| Dienst                                 | Was du einfügst                                                                                                          |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| YouTube                                | Normaler Videolink, `youtu.be`, Shorts, Live- oder Embed-Link. Abgespielt wird über den cookiefreien Player von YouTube. |
| Twitch                                 | Kanal-Link (`twitch.tv/deinkanal`) oder Video-Link (`twitch.tv/videos/...`).                                             |
| Vimeo, Spotify, SoundCloud             | Ein normaler Teilen-Link.                                                                                                |
| Bandcamp                               | Bei Bandcamp **Share / Embed** wählen und aus dem Code den Link in `src="..."` kopieren.                                 |
| Google Kalender                        | In den Kalendereinstellungen unter **Kalender integrieren** den Embed-Code kopieren.                                     |
| Calendly, Cal.com                      | Der Link zu deiner Buchungsseite.                                                                                        |
| Google Maps                            | Teilen > **Karte einbetten**, dann den Code einfügen.                                                                    |
| OpenStreetMap                          | Teilen > **HTML**, dann den Link in `src="..."` kopieren.                                                                |
| Brevo, Mailchimp, Buttondown, Substack | Dein Anmelde- oder Publikationslink. Kurze `mailchi.mp`-Links gehen nicht.                                               |
| Tally, Typeform                        | Dein Formular-Link. Bei Typeform ein `form.typeform.com/to/...`-Link, keiner auf deiner eigenen Konto-Subdomain.         |
| Google Formulare                       | Senden > Link-Tab, **URL kürzen** abwählen. Der Link endet auf `/viewform`.                                              |
| Discord-Server-Widget                  | `discord.com/widget?id=...`. Schalte das Widget vorher in den Servereinstellungen ein.                                   |
| Ko-fi                                  | Der Link zu deiner Seite.                                                                                                |

Was nicht in dieser Liste steht, lässt sich nicht einbetten. Der Editor bietet dann **Anbieter vorschlagen** an. Gibt dir der Dienst fertiges HTML ohne Scripts, passt vielleicht der Block [Eigenes HTML](#custom-html).

## Müssen Besucher zustimmen, bevor Inhalte laden? {#consent}

Eingebettete Inhalte kommen von den Servern der anderen Firma. Beim Laden verbinden sich deine Besucher also mit ihr. Unter **Integrationen** kannst du **Besucher vor dem Laden von Drittanbieter-Inhalten fragen** einschalten. Dann gilt:

- Einbettungen, das Trustpilot-Widget und Blöcke mit eigenem HTML, die Bilder von anderen Websites laden, zeigen einen Platzhalter mit **Inhalt laden**.
- Deine Fußzeile bekommt den Link **Einwilligung verwalten**, über den Besucher widerrufen können.
- Analyse-Skripte (Plausible, Umami) laden weiterhin sofort. Sie warten nicht auf einen Klick.

Was du davon für deine Besucher brauchst, hängt davon ab, wo du und sie sind. Diese Seite beschreibt nur, was die Software tut. Die Regeln findest du bei offiziellen Quellen wie dem [Text der DSGVO](https://eur-lex.europa.eu/eli/reg/2016/679/oj). Nenne die genutzten Dienste in deiner [Datenschutzerklärung](/docs/sites/content-and-legal).

## Wie füge ich Trustpilot, Plausible oder Umami hinzu? {#site-integrations}

Öffne den Editor, dann **Footer & Leiste** > **Integrationen**. Diese Einstellungen gelten für die ganze Website.

| Integration               | Was du einträgst                                                                                                                                       |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Trustpilot**            | **Business-Unit-ID** und **Template-ID** aus deinem TrustBox-Code, Sprache des Widgets, Design, Höhe und Breite. Das Widget erscheint auf jeder Seite. |
| **Plausible**             | **Domain**, genau wie in Plausible angelegt                                                                                                            |
| **Umami**                 | **Website-ID** aus den Website-Einstellungen von Umami                                                                                                 |
| **Website-Verifizierung** | Nur den Wert des Bestätigungs-Tags von Google Search Console, Bing Webmaster Tools oder Pinterest, nicht das ganze Tag                                 |

- Ändern dürfen das nur Website-Admins, siehe [Wer eine Website bearbeiten kann](/docs/sites/intro#permissions). Alle anderen sehen eine Zusammenfassung zum Lesen.
- Bevor der erste externe Dienst gespeichert wird, liest du einen Hinweis und setzt den Haken **Ich habe das gelesen und weiß, dass es in meiner Verantwortung liegt.**
- Die Änderungen gehören zum Entwurf. **Veröffentliche**, damit sie live gehen.
- Dein KI-Assistent kann diese Einstellungen nicht ändern. Das geht im Dashboard.

Andere Tracking-Scripts oder eigenen Code kannst du nicht einbauen.

## Wie zeige ich eine fertige HTML-Seite? {#custom-html}

Füge den Block **Eigenes HTML** ein, zum Beispiel für ein Newsletter-Archiv, und füge das HTML ein. Du kannst **Titel**, **Höhe (px)** und **Hintergrundfarbe** setzen.

- Scripts und Passwortfelder werden abgelehnt, iframes entfernt, Formulare funktionieren nicht.
- Bilder und Schriften laden von ihrem ursprünglichen Server. Besucher verbinden sich beim Laden mit ihm.
- Länge, Anzahl der Links und Anzahl dieser Blöcke pro Seite sind begrenzt.

## Probleme lösen {#troubleshooting}

**„Scripts können nicht eingebettet werden. Füge stattdessen den Teilen-Link oder den iframe-Code ein."**
Du hast einen Script-Schnipsel eingefügt. Nimm den Teilen-Link oder iframe-Code des Dienstes. Bietet der Dienst nur ein Script, geht es nicht.

**„Wir konnten diesen Code nicht lesen. Füge stattdessen ein einzelnes iframe oder den Teilen-Link ein."**
Füge nur ein einzelnes iframe ohne Code drumherum ein, oder nur den Link.

**„Dieser Anbieter wird noch nicht unterstützt."**
Der Link gehört zu keinem [unterstützten Dienst](#providers). Prüfe, ob du die Form aus der Tabelle kopiert hast, bei Typeform etwa den `form.typeform.com`-Link.

**Die Einbettung ist auf meiner Live-Website leer.**
Prüfe, ob du veröffentlicht hast, ob der Inhalt beim Dienst öffentlich ist und beim Discord-Widget, ob es eingeschaltet ist. Werden Besucher vorher gefragt, müssen sie auf **Inhalt laden** klicken.

**„Formulare funktionieren in diesem Block nicht."**
Der Block Eigenes HTML kann keine Formulare absenden. Nimm eine [Einbettung](#embed-block) eines Formulardienstes oder ein [Sites-Formular](/docs/sites/forms).

**„Scripts sind in diesem Block nicht erlaubt." / „Passwortfelder sind in diesem Block nicht erlaubt."**
Entferne sie aus deinem HTML.

**Ich kann die Integrationen nicht ändern.**
Du brauchst Admin-Zugriff auf die Website. Frag den Admin der Website.

## Verwandte Seiten {#related}

- [Der Editor](/docs/sites/editor)
- [Inhaltsregeln & Rechtliches](/docs/sites/content-and-legal)
- [Statistiken](/docs/sites/analytics) - die eingebauten Besucherzahlen ohne externen Dienst
