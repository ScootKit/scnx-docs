---
sidebar_position: 7
title: "SCNX Sites: Ankündigungsleiste, Weiterleitungen"
description: Die Ankündigungsleiste, Weiterleitungen und das kompakte Link-in-Bio-Layout in SCNX Sites.
sidebar_label: "Ankündigungsleiste, Weiterleitungen & Link-in-Bio"
---

# Ankündigungsleiste, Weiterleitungen & Link-in-Bio

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

Diese Seite behandelt ein paar kleinere Funktionen deiner Website: die Ankündigungsleiste, Weiterleitungen und das kompakte Link-in-Bio-Layout. Die Seiten **Einstellungen** und **Statistiken** aus dem Sites-Menü haben hier eigene Seiten: [Einstellungen](/docs/sites/settings) und [Statistiken](/docs/sites/analytics).

## Ankündigungsleiste {#announcement-bar}

Die Ankündigungsleiste ist ein schmaler Streifen über deiner Navigation für eine kurze Nachricht, auf jeder Seite. Perfekt für ein zeitlich begrenztes Event, einen Hinweis oder einen Link zu etwas Neuem.

Du bearbeitest sie im Editor. Öffne über die Symbolleiste links das Panel **Footer & Leiste** und klapp **Ankündigungsleiste** auf:

- Schalte **Ankündigungsleiste anzeigen** ein.
- Schreib deine **Ankündigung** (reiner Text, bis zu 300 Zeichen, kein Markdown). Ohne Text bleibt die Leiste versteckt.
- Trag optional unter **Link (optional)** eine vollständige `https://`-Adresse ein, damit die ganze Leiste anklickbar ist.
- Wähle einen **Stil**: **Dezent** oder **Akzentfarbe**.

Einen Speichern-Button gibt es nicht. Deine Änderungen speichern sich beim Tippen von selbst, und du siehst die Leiste sofort auf der Arbeitsfläche.

Besucher können die Leiste wegklicken, und sie bleibt für sie weggeklickt, bis du den Text änderst. Dann erscheint die neue Ankündigung wieder.

:::tip Die Leiste ist live
Die Ankündigungsleiste geht von selbst live. Du musst deine Website **nicht** erneut veröffentlichen, um sie zu ändern oder zu entfernen. Wenn du den Text löschst, verschwindet die Leiste komplett. Solange der [Wartungsmodus](/docs/sites/publishing#maintenance) aktiv ist, sehen Besucher nur deinen Wartungshinweis, die Leiste wird dort also nicht angezeigt. Auf Seiten, die Navigation und Footer ausblenden (siehe [Link-in-Bio](#link-in-bio)), erscheint sie ebenfalls nicht.
:::

## Weiterleitungen {#redirects}

Weiterleitungen schicken eine alte Adresse deiner Website auf eine neue. Sie sind praktisch, wenn du eine Seite ersetzt, oder wenn du einen kurzen, einprägsamen Pfad wie `/discord` möchtest, der woandershin springt.

Weiterleitungen findest du auf der Seite **Domains**, unter deinen Domains. Zum Verwalten brauchst du Bearbeitungszugriff.

- Klick auf **Weiterleitung hinzufügen**.
- Trag bei **Von (Pfad auf deiner Website)** etwas wie `/alte-regeln` oder `/discord` ein. Erlaubt sind Kleinbuchstaben, Zahlen, Bindestriche und Punkte.
- Trag bei **Nach** eine vollständige `https://`-Adresse ein oder einen anderen Pfad deiner Website wie `/regeln`.
- Klick auf **Erstellen**.

Du kannst eine Weiterleitung jederzeit bearbeiten oder löschen. Eine Website kann bis zu 50 Weiterleitungen haben. Jede zählt die Aufrufe, die sie weiterleitet, so siehst du, wie oft ein kurzer Link genutzt wird.

:::note "Inaktive" Weiterleitungen
Liegt eine deiner Seiten unter derselben Adresse wie eine Weiterleitung, gewinnt die Seite und die Weiterleitung wird als **Inaktiv** markiert: Sie läuft nie. Lösche diese Seite, damit die Weiterleitung wieder greift. Ein paar Adressen gehören zu deiner Website selbst und können nicht weitergeleitet werden: deine Startseite, `/blog` und `/embeds` (und alles darunter), `/sitemap.xml` und `/robots.txt`.
:::

### Deine Embeds auf deiner Website zeigen {#embed-links}

Du kannst deine eigenen Embeds auf **deiner eigenen Domain** zeigen. Wenn du den Link in Discord einfügst, erscheint deine individuelle Embed-Vorschau, und Besucher, die ihn öffnen, bleiben auf deiner Website.

Verbundene Embeds findest du im Bereich **Embeds** auf der Seite **Domains**, unter den Weiterleitungen.

- Klick auf **Embed verbinden** und wähle eines deiner eigenen Embeds. Du kannst nur Embeds verbinden, die du selbst erstellt hast. Hast du noch keines, erstelle zuerst eines auf deiner Embed-Seite im Benutzerbereich.
- Wie viele Embeds eine Website verbinden kann, ist nicht begrenzt. Der Bereich lädt sie seitenweise und hat ein Suchfeld, um ein Embed über seinen Titel zu finden.
- Das Verbinden wirkt sofort. Du musst deine Website dafür **nicht** neu veröffentlichen.
- Mit **Trennen** entfernst du ein Embed wieder von deiner Website.

Du kannst ein Embed auch direkt beim Bearbeiten verbinden. Verwaltest du eine Website mit bestätigter eigener Domain, zeigt der Embed-Editor den Bereich **Dieses Embed auf deiner eigenen Domain zeigen**. Schalte bei der gewünschten Website **Verbinden** ein, und der Editor zeigt dir die Adresse auf deiner Domain mit einem Kopieren-Button. Speichere ein neues Embed zuerst, denn nur gespeicherte Embeds lassen sich verbinden. Websites ohne bestätigte eigene Domain erscheinen dort nicht, du kannst sie aber weiterhin auf der Seite **Domains** verbinden.

Jedes verbundene Embed bekommt eine eigene Adresse, `https://deine-website.example/embeds/<Embed-ID>`. Sie funktioniert auf deiner scnx.site-Adresse und auf deiner eigenen Domain. Der Bereich zeigt die Adresse mit einem Kopieren-Button.

- Discord zeigt deine Embed-Vorschau unter deiner eigenen Domain. Es gibt keine Weiterleitung auf eine andere Website.
- Besucher sehen das Embed als Karte im Design deiner Website, mit deiner normalen Navigation und deinem Footer. Wie jede SCNX-Website-Seite hat der Footer den Button **Missbrauch melden**, damit jeder Inhalte melden kann, die seiner Meinung nach gegen die Regeln verstoßen.
- Diese Seiten werden nicht von Suchmaschinen indexiert.
- Bilder erscheinen auf deiner Website nur, wenn sie bei SCNX hochgeladen sind. Bilder von anderen Webadressen werden auf der Website-Seite weggelassen.
- Wird ein Embed später gelöscht oder entfernt, zeigt es im Bereich Embeds **Nicht verfügbar**, und seine Adresse antwortet auf deiner Website mit "Seite nicht gefunden". Trenne es oder verbinde ein anderes.

:::note `/embeds` ist reserviert
Du kannst keine Seite namens `embeds` und keine Weiterleitung von `/embeds` oder `/embeds/...` erstellen. Hat deine Website bereits eine solche Seite oder Weiterleitung, funktioniert sie weiter, bis du dein erstes Embed verbindest. Bis du sie löschst, wird das Verbinden abgelehnt.
:::

Weiterleitungen wirken sofort. Du musst deine Website dafür **nicht** neu veröffentlichen. Solange der [Wartungsmodus](/docs/sites/publishing#maintenance) aktiv ist, laufen sie nicht.

## Link-in-Bio (kompaktes Layout) {#link-in-bio}

Für eine "Link in Bio"-Seite im Creator-Stil kann jede Seite auf ein **kompaktes** Layout wechseln: eine schmale, zentrierte Spalte, so eine Seite, die du in einer Social-Media-Bio verlinken würdest.

Öffne **Seiten** im Sites-Menü, such die Seite und klick auf ihren Button **Seitenlayout** (das Regler-Symbol). Im Abschnitt **Layout**:

- Setz die **Inhaltsbreite** auf **Kompakt** für die schmale, zentrierte Spalte.
- Schalte optional **Navigation und Footer ausblenden** ein, um die Navigationsleiste, den Footer, die Ankündigungsleiste und den Link "Zum Inhalt springen" nur auf dieser Seite wegzulassen.

Beide Einstellungen sind unabhängig: Eine kompakte Seite kann ihre Navigation behalten, und eine Standardseite kann sie weglassen. Die Startvorlage **Link in Bio** nutzt dieses Layout direkt, mit einem kurzen Intro, deinen Links und dem, was du machst.

Layout-Einstellungen gehören zur Seite. Anders als die Ankündigungsleiste und Weiterleitungen erreichen sie Besucher also mit deiner nächsten [Veröffentlichung](/docs/sites/publishing).
