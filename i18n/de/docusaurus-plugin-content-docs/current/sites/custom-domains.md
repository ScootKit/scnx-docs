---
sidebar_position: 3
title: "Eigene Domains in SCNX Sites: DNS und Prüfung"
description: Verbinde deine eigene Domain mit deiner SCNX-Website - die zwei nötigen DNS-Einträge, wie du sie bei deinem Anbieter anlegst und wie die Prüfung abläuft.
sidebar_label: "Eigene Domains"
---

# Eigene Domains

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

Jede SCNX-Website hat eine kostenlose Adresse, die auf `scnx.site` endet, etwa `my-community.scnx.site`. Wenn du eine eigene Domain besitzt, kannst du sie verbinden, sodass deine Website auch unter deiner eigenen Adresse erreichbar ist, zum Beispiel `www.example.com`.

Diese Seite führt durch die ganze Einrichtung. Es ist der kniffligste Teil von Sites, also geh Schritt für Schritt vor, dann klappt es.

**Kurz gesagt:** Trag deine Domain auf der Seite **Domains** ein, lege bei deinem DNS-Anbieter einen CNAME- und einen TXT-Eintrag an, klick auf **Prüfen** und veröffentliche deine Website.

## Die Seite Domains {#domains-page}

![Die Seite Domains mit einer eigenen Domain, die auf ihre CNAME- und TXT-Einträge wartet](@site/docs/assets/sites/de/domains.png)

Öffne **Domains** im Sites-Menü im Dashboard deines Servers. Die Seite hat vier Teile:

- **Deine scnx.site-Adresse** ganz oben, mit Buttons zum Kopieren und Öffnen.
- **Eigene Domains**, wo du deine eigenen Domains verbindest.
- **Weiterleitungen** unter deinen Domains. Siehe [Weiterleitungen](/docs/sites/small-features#redirects).
- **Embeds** ganz unten. Siehe [Embeds](#embeds).

Alle mit Zugriff auf die Website können diese Seite sehen. Zum Hinzufügen, Prüfen und Entfernen eigener Domains brauchst du die Berechtigung **Domains, Zurücksetzen & Löschen** (oder **Administrator der Website**). Mit **Website bearbeiten & veröffentlichen** siehst du deine Domains und ihre DNS-Einträge trotzdem. Siehe [Wer eine Website bearbeiten kann](/de/docs/sites/intro#permissions).

## Deine kostenlose Adresse vs. eine eigene Domain {#free-vs-custom}

- **Deine scnx.site-Adresse** funktioniert, sobald du deine Website veröffentlichst. Es gibt nichts einzurichten. Bieten wir mehr als eine Endung an, kannst du deine unter **Adress-Endung** wählen. Die Änderung wirkt sofort, ohne Veröffentlichung, und Links mit einer anderen unserer Endungen leiten Besucher auf die gewählte weiter.
- **Eine eigene Domain** ist eine Domain, die dir schon gehört, gekauft bei einem Anbieter wie Cloudflare, Namecheap, GoDaddy, IONOS und so weiter. Um sie zu nutzen, legst du zwei DNS-Einträge bei diesem Anbieter an, damit deine Domain auf unsere Server zeigt.

Du kannst mehr als eine eigene Domain mit einer Website verbinden, bis zu einer Grenze, auf die dich das Dashboard hinweist, sobald du sie erreichst. Deine kostenlose Adresse funktioniert daneben weiter.

## Die zwei Einträge, die du brauchst {#the-two-records}

Um eine Domain zu verbinden, brauchst du **beide** DNS-Einträge. Einer allein reicht nicht.

| Eintrag             | Zweck                                                                                                                                                       |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **CNAME** (Routing) | Zeigt deine Domain auf unsere Server, damit wir deine Website ausliefern und ein HTTPS-Zertifikat dafür holen können. Sein Wert ist immer `sites.scnx.app`. |
| **TXT** (Eigentum)  | Belegt, dass die Domain wirklich dir gehört. Sein Name beginnt mit `_scnx-verify.` und sein Wert enthält einen Code, der nur für deine Domain gilt.         |

Für `www.example.com` sehen die zwei Einträge so aus:

| Typ   | Name                           | Wert                                  |
| ----- | ------------------------------ | ------------------------------------- |
| CNAME | `www.example.com`              | `sites.scnx.app`                      |
| TXT   | `_scnx-verify.www.example.com` | `scnx-site-verification=` + dein Code |

Das Dashboard zeigt dir für beide Einträge den genauen **Name** und **Wert**, jeweils mit einem Kopier-Button. Kopiere sie immer aus deinem eigenen Dashboard: Der TXT-Code gilt nur für deine Domain.

:::warning Beide Einträge sind erforderlich
Eine Domain wird erst aktiv, wenn **beide** Einträge, CNAME und TXT, vorhanden sind und sich über DNS verteilt haben. Legst du nur einen an, schlägt die Prüfung weiter fehl und sagt dir, welcher Eintrag noch fehlt.
:::

:::tip Nutze eine Subdomain wie www
Verbinde eine Subdomain wie `www.example.com` oder `join.example.com`. Das funktioniert bei jedem DNS-Anbieter. Eine Hauptdomain wie `example.com` funktioniert nur, wenn dein DNS bei Cloudflare gehostet wird. Siehe [Hauptdomains](#root-domains).
:::

## Hauptdomains (wie example.com) {#root-domains}

Eine Hauptdomain, auch Root- oder Apex-Domain genannt, ist das schlichte `example.com` ohne Zusatz davor. Dort erlaubt DNS keinen normalen CNAME-Eintrag, daher geht es nur bei DNS-Anbietern mit **CNAME-Flattening**. Aktuell unterstützen wir Hauptdomains **nur, wenn dein DNS bei Cloudflare gehostet wird**.

- **Dein DNS liegt bei Cloudflare.** Bei einer Root-Domain nennt das Dashboard den Routing-Eintrag **ALIAS**. Füge `example.com` wie gewohnt im Dashboard hinzu. Lege bei Cloudflare einen **CNAME**-Eintrag mit **Name** `@` und **Ziel** `sites.scnx.app` an, stelle ihn auf **Nur DNS** (graue Wolke) und füge den TXT-Eintrag wie bei jeder anderen Domain hinzu. Cloudflare flacht den CNAME automatisch ab.
- **Dein DNS liegt woanders.** Wenn du eine Hauptdomain hinzufügst, sagt dir das Dashboard, dass sie sich nicht direkt verbinden lässt, und bietet an, stattdessen `www.example.com` zu verbinden. Mach das und leite die Hauptdomain wie unten beschrieben darauf weiter. Du kannst auch dein DNS zu Cloudflare umziehen (kostenlos) und die Hauptdomain danach hinzufügen.

### example.com auf www weiterleiten {#redirect-to-www}

Sobald `www.example.com` verbunden ist, sorge dafür, dass Besucher, die `example.com` eintippen, dort landen. Das richtest du bei dem Anbieter ein, bei dem du die Domain verwaltest, nicht in SCNX. Suche nach **Weiterleitung**, **Redirect** oder **Domain-Weiterleitung** und stelle es so ein:

- **Ziel:** `https://www.example.com`
- **Art:** dauerhaft (301)
- **Maskierung:** aus. Nutze nicht „Weiterleitung mit Maskierung", sie macht deine Website kaputt.

Wo du es findest:

- **GoDaddy:** öffne die DNS-Seite der Domain und nutze **Forwarding**.
- **Namecheap:** öffne **Domain List → Manage** und dann **Redirect Domain**.
- **IONOS und andere:** such in den Einstellungen der Domain nach einer Weiterleitungs-Option.

Teste danach `http://example.com` und `https://example.com`. Manche Anbieter leiten die HTTPS-Version nur weiter, wenn du es aktivierst oder dafür zahlst.

## Schritt für Schritt {#steps}

1. Öffne **Domains** im Sites-Menü.
2. Gib unter **Eigene Domains** deine Domain ein (zum Beispiel `www.example.com`) und klick auf **Hinzufügen**. Sie erscheint mit dem Abzeichen **DNS ausstehend** und zeigt die zwei anzulegenden Einträge.
3. Lass diese Seite offen und melde dich in einem zweiten Tab bei deinem **Domain-Anbieter** an (dort, wo du die Domain gekauft hast oder wo dein DNS verwaltet wird).
4. Lege den **CNAME**-Eintrag und den **TXT**-Eintrag mit den Werten aus deinem Dashboard an. Siehe die Anbieter-Beispiele unten.
5. Gib DNS etwas Zeit zum Aktualisieren, komm dann zurück ins Dashboard und klick auf **Prüfen**.
6. Werden beide Einträge gefunden, wechselt die Domain auf **Aktiv** und deine Website wird darüber ausgeliefert. HTTPS wird automatisch eingerichtet, sobald deine Website veröffentlicht ist. Du musst kein Zertifikat kaufen oder installieren.

Deine Website muss veröffentlicht sein, damit eine eigene Domain sie zeigt. Hast du noch nicht veröffentlicht, kannst du die Domain trotzdem schon hinzufügen und prüfen. Besucher sehen deine Website dort, sobald du [veröffentlichst](/docs/sites/publishing). Bis dahin hat die Domain kein HTTPS-Zertifikat, dein Browser meldet also einen Verbindungs- oder Zertifikatsfehler.

Wenn wir erkennen können, wo dein DNS gehostet wird, sagt dir das Dashboard das über den Einträgen und zeigt einen Button, der die DNS-Einstellungen dieses Anbieters öffnet. Bei manchen Anbietern steht außerdem ein kurzer Tipp dabei, zum Beispiel den Proxy bei Cloudflare auf **Nur DNS** zu stellen. Diese Hilfe ist optional. Erkennen wir den Anbieter nicht, siehst du einfach die zwei Einträge.

### Die Einträge bei deinem Anbieter anlegen {#provider-examples}

Die Idee ist überall gleich: Lege einen CNAME-Eintrag und einen TXT-Eintrag mit dem Namen und dem Wert aus deinem Dashboard an. Nur die Beschriftung der Felder ist anders.

:::note Voller oder kurzer Name?
Dein Dashboard zeigt die **vollen** Eintragsnamen, etwa `www.example.com` und `_scnx-verify.www.example.com`. Die meisten Anbieter wollen nur den Teil vor deiner Domain und ergänzen den Rest selbst: `www` für den CNAME und `_scnx-verify.www` für den TXT-Eintrag. Tippst du in so ein Feld den vollen Namen, entsteht `www.example.com.example.com`, und die Prüfung schlägt fehl. Im Zweifel nimm den kurzen Namen.
:::

Hier sind drei gängige Anbieter als Beispiel, für die Domain `www.example.com`.

**Cloudflare**

1. Wähle deine Domain und öffne **DNS → Records**.
2. **Add record → CNAME.** Setze **Name** auf `www` und **Target** auf `sites.scnx.app`.
3. Setze den **Proxy status** auf **DNS only** (graue Wolke, nicht die orange). Das ist wichtig: Mit dem orangen Proxy kann unsere Prüfung deinen CNAME-Eintrag nicht sehen und schlägt fehl.
4. **Add record → TXT.** Setze **Name** auf `_scnx-verify.www` und **Content** auf den TXT-Wert aus deinem Dashboard.
5. Speichere beide, geh zurück zu SCNX und klick auf **Prüfen**.

**Namecheap**

1. Öffne **Domain List → Manage → Advanced DNS**.
2. **Add New Record → CNAME Record.** Trag `www` in **Host** und `sites.scnx.app` in **Value** ein.
3. **Add New Record → TXT Record.** Trag `_scnx-verify.www` in **Host** und den TXT-Wert in **Value** ein.
4. Lass TTL auf **Automatic**, speichere beide und klick in SCNX auf **Prüfen**.

**GoDaddy**

1. Öffne **My Products → Domain → DNS / Manage DNS**.
2. **Add → CNAME.** Trag `www` in **Name** und `sites.scnx.app` in **Value** ein.
3. **Add → TXT.** Trag `_scnx-verify.www` in **Name** und den TXT-Wert in **Value** ein.
4. Speichere beide und klick in SCNX auf **Prüfen**.

Jeder andere Anbieter (IONOS, Squarespace, OVH, Porkbun und so weiter) funktioniert genauso: Finde, wo du DNS-Einträge verwaltest, und lege einen CNAME und einen TXT mit den Werten aus deinem Dashboard an.

### Häufige DNS-Fehler {#dns-mistakes}

| Fehler                                                                                                                  | Lösung                                                                                    |
| ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Der volle Name steht in einem Feld, das deine Domain selbst ergänzt, es entsteht `www.example.com.example.com`          | Nur `www` und `_scnx-verify.www` eintragen                                                |
| Bei Cloudflare hat der CNAME die orange Proxy-Wolke                                                                     | Auf **DNS only** (graue Wolke) stellen                                                    |
| Es gibt schon einen A- oder anderen Eintrag mit demselben Namen, der CNAME lässt sich nicht speichern oder greift nicht | Den alten Eintrag für diesen Namen entfernen, wenn ihn nichts anderes braucht             |
| Der TXT-Wert ist gekürzt oder hat Zusatzzeichen                                                                         | Den ganzen Wert mit dem Kopier-Button übernehmen, beginnend mit `scnx-site-verification=` |
| Root-Domain `example.com` bei einem anderen Anbieter als Cloudflare                                                     | `www.example.com` verbinden und die [Root-Domain weiterleiten](#redirect-to-www)          |

## Wie prüfe ich meine Domain? {#verify}

Nachdem du beide Einträge angelegt hast, klick neben deiner Domain auf **Prüfen**.

- Werden beide Einträge gefunden, siehst du **Deine Domain ist verifiziert und aktiv!** und das Abzeichen wechselt auf **Aktiv**.
- Fehlt ein Eintrag, sagt dir die Prüfung, welcher, und jeder Eintrag in der Liste ist als **Gefunden** oder **Nicht gefunden** markiert. CNAME und TXT haben unterschiedliche Lösungen, prüf also den genannten Eintrag und versuch es erneut.

DNS-Änderungen sind nicht sofort da. Meist wirken sie innerhalb weniger Minuten, können aber je nach Anbieter und TTL des Eintrags länger dauern, im langsamsten Fall etwa einen Tag. Geht ein erstes **Prüfen** nicht durch, warte kurz und versuch es erneut, statt die Einträge zu ändern. Solange die Werte mit dem übereinstimmen, was dein Dashboard zeigt, werden sie gefunden, sobald DNS aufgeholt hat.

## Was bedeuten die Domain-Status? {#status}

Jede Domain zeigt eines von drei Abzeichen:

| Abzeichen                   | Was es bedeutet                                                                                                                                         |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **DNS ausstehend**          | Die Domain ist hinzugefügt, aber noch nicht verifiziert. Deine Website wird darüber nicht ausgeliefert. Darunter stehen die zwei anzulegenden Einträge. |
| **Aktiv**                   | Beide Einträge wurden gefunden. Deine Website ist über diese Domain live, und das Dashboard zeigt, seit wann.                                           |
| **Prüfungen schlagen fehl** | Die Domain ist aktiv, aber unsere letzte regelmäßige Prüfung konnte ihre Einträge nicht bestätigen. Vorerst liefert sie deine Website weiter aus.       |

Bei einer aktiven Domain klickst du auf **DNS-Einträge anzeigen**, um die zwei Einträge wieder zu sehen.

### Meldungen nach Prüfen oder Hinzufügen {#messages}

**„Wir konnten bisher keinen der beiden DNS-Einträge finden. Neue Einträge brauchen manchmal etwas Zeit. Überprüfe unten beide und versuche es erneut."**
Ursache: Noch ist keiner sichtbar.
Lösung: Beide prüfen, warten, erneut versuchen.

**„Wir haben deinen TXT-Eintrag gefunden, aber nicht den CNAME-Eintrag. Überprüfe unten den CNAME-Eintrag und versuche es erneut."**
Ursache: Der Routing-Eintrag fehlt oder stimmt nicht.
Lösung: CNAME auf `sites.scnx.app` setzen, bei Cloudflare **DNS only**.

**„Deine Domain zeigt auf uns, aber wir konnten den TXT-Eintrag nicht finden, der belegt, dass sie dir gehört. Überprüfe unten den TXT-Eintrag und versuche es erneut."**
Ursache: Der TXT-Eintrag fehlt oder stimmt nicht.
Lösung: Name beginnt mit `_scnx-verify.`, Wert vollständig.

**„Wir haben deinen TXT-Eintrag gefunden, aber deine Domain zeigt noch nicht auf uns. Prüfe den ALIAS-Eintrag unten und versuche es erneut."**
Ursache: Root-Domain ohne Routing-Eintrag.
Lösung: Eintrag auf `sites.scnx.app` anlegen.

**„Diese Prüfung war nicht erfolgreich, deine Domain bleibt aber aktiv."**
Ursache: Eine Prüfung ist einmal fehlgeschlagen.
Lösung: Einträge kontrollieren, erneut prüfen.

**„Das sieht nicht nach einer gültigen Domain aus. Bitte überprüfe sie und versuche es erneut."**
Ursache: Tippfehler, `https://` oder ein Pfad im Feld.
Lösung: Nur die Domain eingeben, etwa `www.example.com`.

**„Diese Domain wird bereits verwendet."**
Ursache: Sie ist schon mit einer Website verbunden.
Lösung: Dort zuerst entfernen.

**„Diese Domain ist reserviert und kann nicht verwendet werden."**
Ursache: Eine Domain, die wir selbst nutzen.
Lösung: Deine eigene Domain verwenden.

**Die Domain lässt sich nicht direkt verbinden**
Ursache: Root-Domain außerhalb von Cloudflare.
Lösung: Das angebotene www verbinden und die Root-Domain weiterleiten.

## Wenn sie aktiv ist {#after}

Sobald eine Domain aktiv ist, prüfen wir ihre Einträge alle paar Stunden erneut.

- **Lass beide Einträge stehen.** Wird der CNAME- oder TXT-Eintrag später bei deinem Anbieter entfernt oder geändert, zeigt die Domain **Prüfungen schlagen fehl**. Eine fehlgeschlagene Prüfung kann ein kurzes Problem sein. Schlagen zwei Prüfungen hintereinander fehl, liefert die Domain deine Website nicht mehr aus und steht wieder auf **DNS ausstehend**. Deine Website ist weiterhin unter ihrer `scnx.site`-Adresse erreichbar, und die Domain wird von selbst wieder aktiv, sobald die Einträge zurück sind, bei der nächsten Prüfung oder wenn du auf **Prüfen** klickst. Das schützt deine Domain davor, von jemand anderem übernommen zu werden, falls sie einmal nicht mehr auf uns zeigt.
- **Eine nicht verifizierte Domain wird nach 14 Tagen freigegeben.** Fügst du eine Domain hinzu, schließt aber die DNS-Einrichtung nie ab, entfernen wir sie nach zwei Wochen, damit sie nicht halb verbunden herumliegt. Das Dashboard zählt die verbleibenden Tage herunter. Du kannst sie jederzeit wieder hinzufügen.

### Eine Adresse zum Teilen wählen {#one-address}

Sobald eine eigene Domain aktiv ist, ist deine Website unter mehr als einer Adresse erreichbar: unter deiner `scnx.site`-Adresse und unter jeder deiner eigenen Domains. Besucher bleiben auf der Adresse, über die sie kommen. Sie werden nicht auf eine andere weitergeleitet.

Jede Adresse gibt sich gegenüber Suchmaschinen und Link-Vorschauen auch als Hauptversion deiner Website aus. Die Links in deiner Sitemap, die Adresse in Link-Vorschauen auf Discord und anderswo und der Hinweis "das ist die Originalseite" für Suchmaschinen nutzen immer die Adresse, über die der Besucher oder die Suchmaschine gekommen ist. Deine Adressen werden nicht zu einer zusammengeführt.

Wähle also eine Adresse, meist deine eigene Domain, und nutze sie überall, wo du deine Website teilst: auf deinem Discord-Server, in sozialen Netzwerken und in deiner Bio. So sehen Suchmaschinen und Besucher eine einheitliche Adresse.

## Eine Domain entfernen {#remove}

Um eine Domain zu trennen, klick neben ihr auf das Papierkorb-Symbol (**Domain entfernen**) und bestätige. Besucher erreichen deine Website dann nicht mehr über diese Adresse. Die DNS-Einträge bei deinem Anbieter kannst du danach löschen.

Eine Domain zu entfernen geht auch, wenn dein Server den Sites-Zugang verloren hat (siehe [Wenn dein Server den Zugang verliert](/de/docs/sites/intro#access-lost)). Domains hinzuzufügen und zu prüfen geht dann nicht mehr.

## Embeds {#embeds}

Über die Karte **Embeds** unten auf der Seite Domains zeigst du deine eigenen Link-Vorschauen auf deiner Website, unter Adressen, die mit `/embeds/` beginnen. Dafür brauchst du die Berechtigung **Website bearbeiten & veröffentlichen**. Wie das funktioniert und was Besucher und Discord sehen, steht unter [Deine Embeds auf deiner Website zeigen](/docs/sites/small-features#embed-links).

![Die Karte Embeds auf der Seite Domains mit einem verbundenen Embed und dem Button Embed verbinden.](@site/docs/assets/sites/de/embeds-card.png)

## Fehlerbehebung {#troubleshooting}

- **Prüfen schlägt immer wieder fehl.** Prüf, dass beide Einträge existieren und ihre Werte genau mit deinem Dashboard übereinstimmen. Achte darauf, dass du nicht den vollen Namen in ein Feld getippt hast, das deine Domain selbst ergänzt. Bei Cloudflare achte darauf, dass der CNAME auf **DNS only** steht (graue Wolke). Warte dann ein paar Minuten und versuch es erneut.
- **Nur der CNAME oder nur der TXT wird gefunden.** Leg den fehlenden an. Beide sind erforderlich.
- **Ich möchte meine Root-Domain nutzen.** Root-Domains wie `example.com` funktionieren, wenn dein DNS bei Cloudflare gehostet wird. Sonst verbinde `www.example.com` und leite die Root-Domain darauf weiter. Siehe [Hauptdomains](#root-domains).
- **Die Domain ist aktiv, aber die Website erscheint nicht, oder der Browser meldet ein Zertifikatsproblem.** Veröffentliche deine Website. Das Zertifikat gibt es erst für eine veröffentlichte Website.
- **Es hat funktioniert, dann war die Website über die eigene Domain offline.** Wahrscheinlich wurde ein Eintrag bei deinem Anbieter entfernt oder geändert. Leg beide Einträge wieder an, dann wird die Domain von selbst wieder aktiv. Deine `scnx.site`-Adresse funktioniert die ganze Zeit weiter.
- **"Diese Domain wird bereits verwendet."** Die Domain ist schon mit einer Website verbunden. Jede Domain kann immer nur mit einer Website verbunden sein.
- **Die Buttons fehlen bei mir.** Eigene Domains hinzuzufügen, zu prüfen und zu entfernen braucht die Berechtigung **Domains, Zurücksetzen & Löschen** (oder **Administrator der Website**). Frag den Server-Eigentümer oder einen Co-Owner.
