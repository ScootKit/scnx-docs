---
sidebar_position: 1
title: "SCNX Sites: Vorlagen, Bereiche und Rechte"
description: Bau deiner Discord-Community eine eigene Website - eine öffentliche Startseite mit deiner eigenen Adresse auf scnx.site, ganz ohne Code.
sidebar_label: "SCNX Sites"
---

# SCNX Sites

<EarlyAccessBanner
    feature="SCNX Sites"
    description="SCNX Sites ist eine Early-Access-Vorschau - verfügbar für Server, deren Besitzer oder ein Trusted Admin das Early-Access-Perk der ScootKit Membership besitzt. Die Funktion wird anhand von Feedback weiterentwickelt, und die Membership schaltet sie frei. Dein SCNX-Tarif ist davon unabhängig und bleibt unverändert." />

:::caution Diese Dokumentation ändert sich während der Beta
SCNX Sites befindet sich in der aktiven Beta-Phase, und wir ändern dabei laufend eine Menge. Sobald der aktuelle Beta-Zyklus abgeschlossen ist, überarbeiten wir diese Dokumentation - bis dahin können einzelne Details auf dieser Seite veraltet sein.
:::

SCNX Sites macht aus deiner Discord-Community eine echte Website. Du bekommst eine öffentliche Startseite mit deiner eigenen Adresse, gebaut aus fertigen Blöcken in einem visuellen Editor. Du musst nichts programmieren und nichts selbst hosten.

Eine Website ist eine tolle Landingpage für neue Mitglieder und ein Zuhause für die, die schon da sind. Füge einen Beitritts-Button hinzu, stelle dein Team vor, liste deine Regeln auf, sammle Bewerbungen über ein Formular und poste Neuigkeiten.

## Was du bauen kannst {#what-you-can-build}

![Eine veröffentlichte Demo-Website mit Ankündigungsleiste und geöffnetem Dropdown-Menü](@site/docs/assets/sites/de/public-site.png)

- Eine **Landingpage**, die neue Mitglieder begrüßt und direkt zu deinem Discord verlinkt.
- Eine **Regelseite**, eine **Über-uns-Seite** und eine **Team-Seite**, alle mit gemeinsamem Menü und Fußbereich.
- **Formulare** für Team-Bewerbungen, Event-Anmeldungen oder Kontaktanfragen, deren Antworten in deinem Dashboard landen.
- Einen **Blog** für Ankündigungen und Updates, mit eigener `/blog`-Seite und einem RSS-Feed.
- Eine kompakte **Link-in-Bio**-Seite für Creator.

## So funktioniert es {#how-it-works}

Deine Seiten baust du im **Editor**, einem bildschirmfüllenden Arbeitsbereich im SCNX-Dashboard. Seiten bestehen aus Blöcken, ein Design gestaltet die ganze Website, und du klickst auf **Veröffentlichen**, wenn du live gehen willst. Bis du veröffentlichst, bleiben deine Änderungen ein privater Entwurf.

Jede Website hat eine kostenlose Adresse, die auf `scnx.site` endet, zum Beispiel `my-community.scnx.site`. Du kannst später auch [deine eigene Domain verbinden](/docs/sites/custom-domains).

Du kannst selbst an deiner Website arbeiten oder deinem KI-Assistenten sagen, was du dir wünschst, und ihn die Änderungen als Entwurf vorbereiten lassen. Siehe [Sites im MCP Connector](/de/docs/custom-commands/mcp#sites).

## Was kann Sites nicht? {#limitations}

Was viele erwarten, Sites aber derzeit nicht bietet:

- **Kein eigener Code.** Du kannst weder Scripts noch CSS einbauen. Fertiges HTML ohne Scripts geht im Block [Eigenes HTML](/docs/sites/embeds-and-integrations#custom-html).
- **Keine Besucherkonten.** Besucher können sich nicht anmelden, und es gibt keine Seiten nur für Mitglieder.
- **Keine E-Mail bei neuen Formularantworten.** Lies sie im Dashboard oder schick sie an einen [Discord-Webhook](/docs/sites/forms).
- **Keine Datei-Uploads** durch Besucher in Formularen.
- **Keine Kommentare** unter Blogbeiträgen.
- **Kein Shop und keine Zahlungen.** Auf der Website selbst kannst du nichts verkaufen. Verlinke stattdessen einen externen Shop.
- **Kein Video-Hosting.** [Bette Videos](/docs/sites/embeds-and-integrations#embed-block) von einer Videoseite ein.
- **Vorgefertigte Texte nur auf Englisch oder Deutsch.** Deine eigenen Inhalte können jede Sprache haben.
- **Eine Website pro Server**, und die Startseite ist immer die Seite unter `/`.
- **Planen geht nur bei Blogbeiträgen**, nicht bei Seiten.

## Wer Sites nutzen kann {#access}

Sites gehört zu Early Access, den es mit unserer [Mitgliedschaft](https://membership.scootkit.com/de) gibt. Ein Server hat Sites, wenn sein Eigentümer oder einer seiner Trusted Admins Early Access hat. Server, die Sites schon in der Beta bekommen haben, behalten es.

Der Eintrag **Sites** erscheint in der Seitenleiste jedes Servers, für Eigentümer, Co-Owner und Trusted Admins mit einer Websites-Berechtigung. Auf einem Server ohne Sites öffnet er eine Seite, die erklärt, was Sites ist, und auf die Mitgliedschaft verlinkt. Siehst du dort **Über Sites benachrichtigen**, kannst du darauf klicken und bekommst eine E-Mail, sobald Sites für mehr Server geöffnet wird. Wir schicken dir zuerst eine Bestätigungsmail an die Adresse deines Kontos. E-Mails bekommst du erst, wenn du sie bestätigt hast.

![Die Sites-Seite eines Servers ohne Sites mit einem Button zu den Mitgliedschaften und dem Button Über Sites benachrichtigen.](@site/docs/assets/sites/de/upsell.png)

Sobald Sites für deinen Server freigeschaltet ist, erinnert dich ein kurzer Hinweis oben auf den Sites-Bildschirmen (außerhalb des Editors) daran, dass es sich um eine Beta handelt. Über den Link **Sende uns Feedback** kommst du zu unserer Feedback-Seite. Dort kannst du uns sagen, was gut läuft, was nicht und was dir fehlt.

### Wenn dein Server den Zugang verliert {#access-lost}

Endet Early Access und dein Server hat Sites nicht mehr, bleibt deine Website online, und Besucher sehen sie weiterhin. Im Dashboard erscheint ein Hinweis mit dem Titel **Sites ist für diesen Server nicht mehr enthalten**, und deine Website wechselt in einen Verwaltungsmodus. Du kannst weiterhin:

- deine Website im Dashboard ansehen,
- deine rechtlichen Angaben aktualisieren,
- eigene Domains entfernen,
- Blogbeiträge zurückziehen,
- die Website löschen.

Du kannst keine Website erstellen, keine Seiten bearbeiten, keine Einstellungen ändern, nicht veröffentlichen und keine Domains verbinden. Auch dein KI-Assistent kann deine Website dann nicht mehr ändern. Die Buttons dafür sind gesperrt. Um wieder zu bearbeiten und zu veröffentlichen, hol dir eine Mitgliedschaft, die Sites enthält. Der Hinweis führt direkt dorthin.

![Die Sites-Übersicht mit dem Hinweis, dass Sites für diesen Server nicht mehr enthalten ist, und dem Button Editor öffnen (nur ansehen).](@site/docs/assets/sites/de/manage-only.png)

### Wenn wir deinen Zugang nicht prüfen können {#access-unavailable}

Manchmal können wir gerade nicht prüfen, ob dein Server Sites hat, zum Beispiel weil unser Mitgliedschaftsdienst nicht antwortet. Die Sites-Seiten zeigen dann **Wir konnten deinen Sites-Zugang gerade nicht prüfen**. Ansehen funktioniert weiterhin, Änderungen sind pausiert. Es ist nichts verloren gegangen. Klick auf **Erneut versuchen** oder komm in einer Minute wieder.

## Deine Website erstellen {#create}

Öffne **Sites** in der Seitenleiste deines Servers im [SCNX-Dashboard](https://scnx.app) und klicke auf **Website erstellen**. Dafür brauchst du die Berechtigung **Website bearbeiten & veröffentlichen** (siehe [Wer eine Website bearbeiten kann](#permissions)). Der Assistent hat vier kurze Schritte:

1. **Name & Adresse.** Gib deiner Website einen Namen (den du später in den Einstellungen ändern kannst) und wähle ihre Adresse. Solange du keine eigene eintippst, schlagen wir eine Adresse auf Basis des Namens vor. Die Adresse muss 3 bis 63 Buchstaben, Zahlen und Bindestriche haben und mit einem Buchstaben oder einer Zahl beginnen und enden. Ein paar Wörter sind reserviert, und der Assistent sagt dir sofort, wenn du eins davon gewählt hast. Ob jemand anderes die Adresse schon benutzt, erfährst du, wenn du auf **Website erstellen** klickst. Dann bringt dich der Assistent zurück zu diesem Schritt, damit du eine andere wählen kannst. Wenn mehr als eine **Adress-Endung** angeboten wird, wählst du sie auch hier.
2. **Vorlage.** Starte mit einer fertigen Vorlage oder mit einer leeren Seite (**Leer**) und bau alles selbst. Siehe [Vorlagen](#templates) weiter unten.
3. **Sprache.** Wähle die Sprache für die vorgefertigten Texte deiner Website (Buttons und Beschriftungen): Englisch oder Deutsch. Deine eigenen Inhalte kannst du trotzdem in jeder Sprache schreiben.
4. **Bestätigen.** Prüfe die Zusammenfassung, setze den Haken bei **Ich habe die Ergänzenden Nutzungsbedingungen für SCNX Sites gelesen und stimme ihnen zu.** ([hier nachlesen](https://scootk.it/scnx-sites-terms)) und klicke auf **Website erstellen**. Die Zustimmung wird mit dieser Website gespeichert, du stimmst also bei jeder neuen Website erneut zu.

Wir legen deine Website als **Entwurf** an und bringen dich direkt in den Editor, damit du sie bearbeiten kannst, bevor sie live geht. Bis du veröffentlichst, ist nichts öffentlich.

:::note Wenn die Vorlage nicht eingerichtet werden konnte
Zuerst wird deine Website erstellt, gleich danach wird die Vorlage eingefügt. In seltenen Fällen klappt der zweite Teil nicht, zum Beispiel wenn unsere automatische Inhaltsprüfung kurz nicht erreichbar ist. Deine Website gibt es trotzdem. Klick auf **Erneut versuchen**, um die Vorlage noch einmal einzurichten, oder auf **Website trotzdem öffnen** und bau sie im Editor weiter.
:::

### Vorlagen {#templates}

![Der Vorlagen-Schritt im Erstellungs-Assistenten mit ausgewählter Vorlage Gaming-Community](@site/docs/assets/sites/de/wizard-template.png)

Vorlagen geben dir einen gestalteten Startpunkt statt einer leeren Seite. Jede bringt ihr eigenes Design mit, echte Blöcke und ein Menü, das schon auf ihre Seiten verlinkt:

| Vorlage            | Was du bekommst                                                                           |
| ------------------ | ----------------------------------------------------------------------------------------- |
| Gaming-Community   | Eine Startseite mit Spieleabenden, neuesten Beiträgen und FAQ, dazu eine Regelseite.      |
| Esport-Team        | Eine Startseite für das Team, dazu eine Seite mit Kader und Wochenplan.                   |
| Link in Bio        | Eine kompakte Seite für Creator: kurze Vorstellung, deine Links und was du machst.        |
| Rollenspiel-Server | Eine Startseite für den Server, dazu eine Weltseite mit Fraktionen und Spielregeln.       |
| Community          | Eine einladende Startseite, dazu eine Über-uns-Seite mit eurer Geschichte und den Regeln. |
| Leer               | Eine leere Seite. Jeden Abschnitt fügst du selbst hinzu.                                  |

Die Texte, die eine Vorlage einfügt, sind Platzhalter in der Sprache deiner Website. Klick sie auf der Seite an, um sie in deinen eigenen Worten neu zu schreiben. Die Seite von **Link in Bio** hat kein Menü und keinen Fußbereich, deshalb ist sie mit Absicht nur eine einzige Seite.

## Dein Sites-Bereich {#workspace}

Sobald deine Website existiert, hat der Bereich **Sites** in der Seitenleiste deines Servers einen Eintrag für jeden Teil davon:

| Eintrag       | Was du dort machst                                                                                                                                                                            |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Übersicht     | Sieh deine Adresse, ob die Website veröffentlicht ist und wann du zuletzt veröffentlicht hast. Von hier öffnest du den Editor oder deine Statistiken.                                         |
| Seiten        | Seiten anlegen, sortieren, ordnen und löschen und Adresse und Layout festlegen. Siehe [Seiten](/docs/sites/pages-and-navigation#pages).                                                                    |
| Editor        | Der bildschirmfüllende Arbeitsbereich für Seiteninhalte, Design, den Fußbereich und das Veröffentlichen. Siehe [Der Editor-Arbeitsbereich](/docs/sites/editor).                               |
| Navigation    | Bau das Menü oben auf deiner Website. Siehe [Navigation](/docs/sites/pages-and-navigation#navigation).                                                                                                      |
| Blog          | Beiträge schreiben und veröffentlichen. Siehe [Blog & Ankündigungen](/docs/sites/blog).                                                                                                       |
| Formulare     | Formulare bauen und die Antworten lesen. Siehe [Formulare](/docs/sites/forms).                                                                                                                |
| Domains       | Die Adresse deiner Website, eigene Domains und Weiterleitungen. Siehe [Eigene Domains](/docs/sites/custom-domains).                                                                           |
| Einstellungen | Name, Beschreibung und Sprache der Website, Suche & Teilen, rechtliche Angaben, Bot-Schutz, Wartungsmodus, Branding und das Löschen der Website. Siehe [Einstellungen](/docs/sites/settings). |
| Statistiken   | Seitenaufrufe deiner Website. Siehe [Statistiken](/docs/sites/analytics).                                                                                                                     |

Ganz unten im Bereich führt **Mehr Informationen in unseren Docs** zurück zu dieser Dokumentation. Einträge, auf die du keinen Zugriff hast, werden nicht angezeigt (siehe [Wer eine Website bearbeiten kann](#permissions)).

### Die Übersicht {#overview}

Die Übersichtskarte zeigt die Adresse deiner Website, ihren Status (**Entwurf**, **Veröffentlicht** oder **Deaktiviert**) und wann du zuletzt veröffentlicht hast. **Editor öffnen** bringt dich in den Arbeitsbereich. Wenn du dich nur umsehen kannst, heißt der Button **Editor öffnen (nur ansehen)**.

![Die Sites-Übersicht mit Adresse, Status und der Liste Bevor du live gehst](@site/docs/assets/sites/de/overview.png)

Unter der Karte zeigt die Liste **Bevor du live gehst** alles, was du dir noch ansehen solltest, jeweils mit einem Link an die richtige Stelle:

- deine Website ist noch nicht veröffentlicht,
- du hast noch keinen Datenschutzkontakt und keine Datenschutzerklärung eingetragen,
- dein Menü ist leer,
- der Wartungsmodus ist aktiv.

Kannst du den KI-Assistenten für diesen Server nutzen, verlinkt eine Karte unter der Liste auf die Seite [KI-Assistent](/de/docs/custom-commands/mcp#sites).

## Wer eine Website bearbeiten kann {#permissions}

Server-Eigentümer und Co-Owner haben immer vollen Zugriff. Alle anderen bekommen Zugriff über die **Websites**-Berechtigungen, die ein Eigentümer ihnen bei den [Trusted Admins](/de/docs/scnx/guilds/trusted-admins#permissions) gibt:

- **Administrator der Website** kann alles, auch eigene Domains, Zurücksetzen und das Löschen der Website.
- **Website bearbeiten & veröffentlichen** kann Seiten bauen und bearbeiten, Design und Fußbereich ändern, die Navigation bauen, Blogbeiträge schreiben, Formulare und Weiterleitungen verwalten, die Website-Einstellungen ändern und veröffentlichen. Dasselbe geht über den [KI-Assistenten](/de/docs/custom-commands/mcp#sites). Die Einträge Navigation, Blog und Formulare erscheinen nur mit dieser Berechtigung.
- **Blogbeiträge schreiben** ist für alle, die nur Neuigkeiten posten. Sie sehen den Eintrag **Blog** und können Beiträge schreiben, bearbeiten, veröffentlichen und löschen sowie Autoren, Kategorien und Tags verwalten. Seiten, Design, Einstellungen und Domains können sie nicht ändern, und Navigation und Formulare sehen sie nicht. Siehe [Blog & Ankündigungen](/docs/sites/blog).
- **Domains, Zurücksetzen & Löschen** kann eigene Domains verbinden und entfernen, auf eine frühere Version zurücksetzen, den Vorschau-Link zurücksetzen und die ganze Website löschen. Bearbeiten ist darin nicht enthalten, vergib sie also zusätzlich zu **Website bearbeiten & veröffentlichen**, wenn jemand beides braucht. Formulare samt Antworten zu löschen, geht nur mit beiden.

Wer mindestens eine davon hat, kann sich umsehen: Übersicht, Seiten, Domains, Einstellungen und Statistiken öffnen, den Editor im schreibgeschützten Modus **Nur ansehen** nutzen und den Versionsverlauf lesen. Nur ändern können sie nichts.

Andere Seiten dieser Doku nutzen Kurzformen dafür. **Ansichtszugriff** heißt: irgendeine Websites-Berechtigung. **Bearbeitungszugriff** heißt: **Website bearbeiten & veröffentlichen** (oder **Administrator der Website**). **Admin-Zugriff** heißt: **Domains, Zurücksetzen & Löschen** (oder **Administrator der Website**).

Wenn du etwas nicht tun kannst, fehlt dir wahrscheinlich eine andere Berechtigung. Frag den Server-Eigentümer oder einen Co-Owner.

## Branding {#branding}

Ganz unten auf jeder Seite, unter deinem eigenen Footer, zeigt deine Website eine kleine SCNX-Leiste. Darin stehen:

- das SCNX-Logo mit den Worten "Diese Website läuft auf SCNX",
- ein Button **Missbrauch melden**. Er öffnet einen kurzen Dialog, der erklärt, was eine Meldung bewirkt, und auf das Meldeformular verlinkt, damit Besucher uns Inhalte melden können, die gegen die Regeln verstoßen. Was nach einer Meldung passiert, steht unter [Inhaltsregeln & Rechtliches](/docs/sites/content-and-legal).

Hast du unter [**Einstellungen** > **Rechtliche Angaben**](/docs/sites/settings#legal) deine eigene Datenschutzerklärung oder dein Impressum verlinkt, erscheinen sie ebenfalls in dieser Leiste.

Der Button **Missbrauch melden** steht auf jeder Website, in jedem Tarif. In unserem Professional-Tarif und unserem Enterprise-Tarif sind das Logo und der Hinweis "Diese Website läuft auf SCNX" ausgeblendet, dein Footer trägt dann also kein SCNX-Branding. Der Button bleibt.

Das richtet sich automatisch nach dem Tarif deines Servers. Du musst nichts einstellen und nichts neu veröffentlichen. Eine Tarifänderung kommt innerhalb weniger Minuten auf deiner Website an. Was deine Website gerade zeigt, siehst du unter [**Einstellungen** > **Branding**](/docs/sites/settings#branding).

## Probleme lösen {#troubleshooting}

**Ich sehe Sites nicht, oder dort steht „Sites gehört zu Early Access“.**
Dein Server hat keinen Zugang. Der Besitzer oder ein Trusted Admin braucht Early Access über unsere [Membership](https://membership.scootkit.com), siehe [Wer Sites nutzen kann](#access). Hast du ihn gerade erhalten, lade das Dashboard neu.

**„Sites ist für diesen Server nicht mehr enthalten“.**
Der Early Access ist ausgelaufen. Deine Website bleibt online, siehe [Wenn dein Server den Zugang verliert](#access-lost).

**Ich kann keine Website erstellen oder bearbeiten, oder ein Menüeintrag fehlt.**
Dir fehlt wahrscheinlich eine Berechtigung, siehe [Wer eine Website bearbeiten kann](#permissions).

**Der Assistent sagt, die Adresse sei vergeben oder reserviert.**
Nimm eine andere. Später kannst du eine [eigene Domain](/docs/sites/custom-domains) verbinden.

## Nächste Schritte {#next-steps}

- [Der Editor-Arbeitsbereich](/docs/sites/editor) - Blöcke, Texte, Design, Autosave und Veröffentlichen.
- [Seiten und Navigationsmenü](/docs/sites/pages-and-navigation) - Seiten anlegen und sortieren, Menü bauen.
- [Videos, Karten und andere Dienste](/docs/sites/embeds-and-integrations) - Einbettungen, Bewertungs-Widget, Statistiken und eigenes HTML.
- [Eigene Domains](/docs/sites/custom-domains) - verbinde deine eigene Domain.
- [Formulare](/docs/sites/forms) - sammle Bewerbungen und Kontaktanfragen.
- [Blog & Ankündigungen](/docs/sites/blog) - poste Neuigkeiten mit eigener Seite und RSS-Feed.
- [Events](/docs/sites/events) - der Events-Block, der vorerst pausiert ist.
- [Ankündigungsleiste, Weiterleitungen & Link-in-Bio](/docs/sites/small-features) - kleinere Funktionen für deine Website.
- [Einstellungen](/docs/sites/settings) - Name, Teilen, rechtliche Angaben, Wartungsmodus und Branding.
- [Statistiken](/docs/sites/analytics) - Seitenaufrufe, Traffic-Quellen, Kampagnen und Formular-Conversion.
- [Websuche](/docs/sites/search) - lass Besucher deine Seiten und Beiträge durchsuchen.
- [Veröffentlichen & Live gehen](/docs/sites/publishing) - Entwürfe, Versionen und Wartungsmodus.
