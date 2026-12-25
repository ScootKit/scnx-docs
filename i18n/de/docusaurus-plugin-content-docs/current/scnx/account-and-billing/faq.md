---
sidebar_position: 5
toc_max_heading_level: 3
title: "SCNX FAQ: Abo kündigen, Zahlung und 2FA"
sidebar_label: "Häufig gestellte Fragen"
description: "So kündigst du dein SCNX-Abo, bezahlst, änderst Rechnungsadresse oder E-Mail, richtest 2FA ein und löschst dein Konto."
---

# Häufig gestellte Fragen

Häufig gestellte Fragen zu Nutzerfunktionen und Abrechnung auf SCNX.

Du siehst im Dashboard eine Meldung und willst wissen, was sie bedeutet? Siehe [Meldungen erklärt](/docs/scnx/account-and-billing/messages).

**Schnellnavigation:**

- **Zahlungsmethoden:** [Verfügbare Methoden](#payment-methods) | [Google Pay / Apple Pay](#google-apple-pay) | [Paysafecard](#paysafecard) | [SEPA-Lastschrift](#direct-debit) | [Dauerauftrag](#reoccurring-transfer) | [Banküberweisung](#wire-transfer)
- **Abrechnung & Rechnungen:** [Abonnement verwalten](#manage-subscription) | [Rechnungsadresse](#billing-details) | [MwSt.-Befreiung](#vat) | [Rückerstattung](#refund) | [Karte abgelehnt](#no-reason-decline)
- **Konto & Sicherheit:** [2FA einrichten](#setup-2fa) | [2FA verloren](#lost-2fa) | [Konto löschen](#account-deletion)
- **E-Mail & Benachrichtigungen:** [Welche E-Mail wird verwendet?](#email) | [E-Mail ändern](#change-email) | [Keine E-Mails erhalten](#no-emails)
- **Datenschutz & Discord-Zugriff:** [Erforderliche Zugriffsrechte](#discord-access)
- **Hilfe:** [Wo bekomme ich Hilfe?](#get-help)

## Zahlungsmethoden

:::warning
Die folgenden Antworten gelten nur für Kunden innerhalb der EU. Außerhalb der EU arbeiten wir mit Partnern zusammen, die als Verkäufer agieren. Bitte [kontaktiere diese](https://corp.scootkit.com/docs/scnx/policies/authorized-resellers/), wenn du eine Frage zu einem Kauf hast.
:::

### Welche Zahlungsmethoden stehen zur Verfügung? {#payment-methods}

Die verfügbaren Zahlungsmethoden hängen von deinem Standort und deiner Kaufhistorie ab. Hier eine Übersicht:

| Zahlungsmethode                               | Verfügbarkeit  | Hinweise                                   |
| --------------------------------------------- | -------------- | ------------------------------------------ |
| Kredit-/Debitkarte (Visa, Mastercard, Amex)   | Alle Nutzer    | Standardmäßig verfügbar                    |
| PayPal                                        | Alle Nutzer    | Standardmäßig verfügbar                    |
| Google Pay                                    | Alle Nutzer    | Über Stripe, auf unterstützten Geräten     |
| Apple Pay                                     | Alle Nutzer    | Über Stripe, auf unterstützten Geräten     |
| Banküberweisung (SEPA)                        | Alle EU-Nutzer | Individuelle IBAN wird zugewiesen          |
| Wiederkehrende Banküberweisung (Dauerauftrag) | Alle EU-Nutzer | Manuelle Einrichtung bei deiner Bank       |
| SEPA-Lastschrift                              | Auf Anfrage    | Voraussetzungen erforderlich (siehe unten) |
| Paysafecard                                   | Auf Anfrage    | Kontaktiere den Support                    |
| Discord-Abonnement                            | Über Discord   | Nur über Discord verwaltbar                |

### Unterstützt SCNX Google Pay oder Apple Pay? {#google-apple-pay}

Ja! Google Pay und Apple Pay werden über unseren Zahlungsanbieter Stripe unterstützt. Sie erscheinen automatisch als Option, wenn du einen unterstützten Browser und ein kompatibles Gerät verwendest (z. B. Chrome auf Android für Google Pay, Safari auf iOS/macOS für Apple Pay).

### Kann ich mit Paysafecard bezahlen? {#paysafecard}

Paysafecard-Zahlungen sind auf Anfrage verfügbar. Bitte [kontaktiere unser Team](https://scnx.app/de/help), um mehr zu erfahren.

### SEPA-Lastschrift-Zahlungen freischalten {#direct-debit}

Standardmäßig sind SEPA-Lastschriftzahlungen aufgrund des hohen Ausfallrisikos nicht für alle Kunden verfügbar.

Du kannst Zugriff auf SEPA-Lastschriftzahlungen anfragen, wenn du folgende Bedingungen erfüllst:

- Du hast einen positiven Zahlungsverlauf bei uns und deine erste Zahlung liegt mindestens zwei Monate zurück.
- Du hast mindestens 20,00 € auf SCNX ausgegeben.
- Nur Zahlungen, die direkt bei der ScootKit UG (haftungsbeschränkt) getätigt wurden, sind für diese Kriterien relevant.

Du findest deinen [Zahlungsverlauf im SCNX-Dashboard](https://scnx.app/user/payments).

Um Zugriff auf SEPA-Lastschriftzahlungen auf SCNX zu beantragen, kontaktiere uns bitte per E-Mail an [billing@scnx.xyz](mailto:billing@scnx.xyz), wo wir dir gerne bei der Freischaltung helfen. Eventuell musst du uns Dokumente schicken, die nachweisen, dass dir das Bankkonto gehört.

Unabhängig von dieser Verifizierung arbeiten wir mit unseren Partnern zusammen, um das Risiko von Zahlungsausfall zu senken, was bedeuten kann, dass einige Zahlungen aufgrund automatischer Risikobewertung abgelehnt werden.

### Wie bezahle ich bei SCNX mit einem Dauerauftrag (wiederkehrende Banküberweisung)? {#reoccurring-transfer}

1. Aktiviere zunächst das Abonnement auf SCNX. Öffne dazu die [Zahlungsseite](https://scnx.app/de/glink?page=pricing?showUpgradeModal=true) deines Servers und öffne das Upgrade-Fenster. Wähle dein Zahlungsintervall und deinen Plan aus. Wenn du nach einer Zahlungsmethode gefragt wirst, wähle bitte „Wiederkehrende Banküberweisung" aus. Dir werden nun einmalige Zahlungsdaten und [eine eindeutige IBAN](#wire-transfer) angezeigt.
2. Richte als Nächstes die wiederkehrende Überweisung bei deiner Bank ein:
   - [Sparkasse](https://www.sparkasse.de/pk/ratgeber/finanzglossar/dauerauftrag.html)
   - [Deutsche Bank](https://www.deutsche-bank.de/pk/shared/trxm/help-de/konten/konten-dauerauftraege.html)
   - [Volksbanken / Raiffeisenbanken](https://www.vr.de/privatkunden/unsere-produkte/was-ist-ein-girokonto/online-banking/dauerauftrag-einrichten-oder-aendern.html)
   - [Commerzbank](https://service.commerzbank.de/wie-richte-ich-einen-dauerauftrag-ein)
   - [ING](https://www.ing.de/hilfe/banking/)
   - [Hypovereinsbank](https://www.hypovereinsbank.de/hvb/kontaktwege/dauerauftrag)
   - [BUNQ](https://together.bunq.com/d/84-schedule-a-zahlung)
   - [N26](https://support.n26.com/de-de/zahlungen-ueberweisungen-und-abhebungen/lastschriften-und-dauerauftrage/wie-erstelle-und-verwalte-ich-dauerauftrage)
   - [Revolut](https://help.revolut.com/de-LU/help/receiving-zahlungen/sending-money-to-an-external-bank-account/how-to-schedule-recurring-zahlungen/business/)
   - Deine Bank ist nicht aufgeführt? Suche einfach den Namen deiner Bank zusammen mit „wiederkehrende Überweisung" oder „Dauerauftrag", um Anleitungen zu finden. Wende dich bei weiteren Problemen an deine Bank.
3. Stell sicher, dass alle Details mit den in deinem Dashboard angezeigten Details übereinstimmen, und bestätige die wiederkehrende Überweisung bei deiner Bank.
4. Viel Spaß mit deinem SCNX-Abonnement!

### Woher weiß SCNX, dass ich eine Rechnung überwiesen habe? {#wire-transfer}

Wenn du per Banküberweisung bezahlst, wird dir eine individuelle IBAN auf einem virtuellen Bankkonto zugewiesen. Jede Zahlung, die auf diesem Konto eintrifft, wird deinen Rechnungen gutgeschrieben – die Angabe der Transaktionsreferenz ist nicht erforderlich (wird jedoch bei Einmalkäufen empfohlen), da wir anhand der IBAN eine Zahlung problemlos deinem Konto zuordnen können.

Aus Versehen zu viel Geld überwiesen? Keine Sorge: Dein Guthaben wird automatisch für zukünftige Zahlungen verwendet.

**Wie lange dauert eine Überweisung?** Normale Überweisungen sind meist nach 1-3 Werktagen da, Echtzeitüberweisungen (SEPA Instant) nach wenigen Minuten. Nach dem Geldeingang kann die Gutschrift noch bis zu 24 Stunden dauern. Danach wird dein Kauf von selbst freigeschaltet, überweise also nicht doppelt. Dauert es länger, [melde dich beim Billing-Team](https://scnx.app/help).

## Abrechnung & Rechnungen

### Wie kündige oder verwalte ich mein Abo? {#manage-subscription}

Um dein Abonnement zu verwalten, besuche die [Zahlungsseite](https://scnx.app/de/user/payments) in deinem Dashboard. Dort kannst du alle laufenden Abonnements überprüfen und kündigen.

Wenn du auf Discord abonniert hast, musst du dein Abo auf Discord verwalten. Wir können dir bei Problemen mit einem Abo auf Discord nicht helfen.

### Was passiert nach der Kündigung? {#after-cancel}

Dein Abo wird nicht verlängert, und dein Plan bleibt bis zum Ende des bezahlten Zeitraums. Das Datum steht im Kündigungsdialog. Ist für den laufenden Zeitraum noch ein Betrag offen, wird er trotzdem abgebucht.

**Mein Server wurde sofort herabgestuft:** Das passiert, wenn die letzte Rechnung beim Kündigen noch nicht bezahlt war. Dann endet das Abo sofort. Hast du die Zahlung schon angestoßen, etwa per Überweisung, warte bis zu 4 Werktage, bevor du kündigst. Hast du bezahlt und dein Server wurde trotzdem herabgestuft, [melde dich beim Billing-Team](https://scnx.app/help).

Den Bot zu löschen oder vom Server zu kicken kündigt nichts.

### Wie lege ich meine Rechnungsadresse fest? {#billing-details}

Um deine Rechnungsadresse festzulegen, gehe zur [Zahlungsseite](https://scnx.app/de/user/payments) in deinem Dashboard. Dort findest du einen Abschnitt „Rechnungsdaten", in dem du deine Angaben eingeben kannst. Abhängig von deinen Eingaben werden wir dich ggf. um eine Überprüfung der Angaben bitten (in manchen Fällen gesetzlich vorgeschrieben). Wenn wir feststellen, dass du dies missbraucht hast, können wir diese Funktion für dein Konto deaktivieren.

Soll eine bereits ausgestellte Rechnung andere Angaben zeigen, zum Beispiel deine Firma? [Melde dich mit der Rechnungsnummer beim Billing-Team](https://scnx.app/help).

### Ich bin von der Mehrwertsteuer befreit {#vat}

Kontaktiere [billing@scnx.xyz](mailto:billing@scnx.xyz), um dies zu prüfen.

### Wie bekomme ich eine Rückerstattung? {#refund}

[Melde dich bei unserem Team](https://scnx.app/de/help), um eine Erstattung anzufragen. Erstattungen werden im Einzelfall nach unseren [Nutzungsbedingungen](https://scootk.it/scnx-tos) geprüft. Ist bei einem Plan, Abo, Upgrade oder einer Zahlung etwas schiefgelaufen, schreib uns, auch wenn du nicht sicher bist, ob sich etwas machen lässt.

**Upgrade für den falschen Server gekauft?** [Melde dich beim Billing-Team](https://scnx.app/help). Meistens können wir den Plan oder das Abo auf den richtigen Server umziehen. Schreib uns, bevor du etwas änderst oder löschst.

**Du denkst an eine Rückbuchung (Chargeback)?** [Melde dich](https://scnx.app/de/help) bitte zuerst bei uns, damit wir uns deinen Fall ansehen können.

### Meine Karte wurde abgelehnt, aber alle meine Daten sind gültig {#no-reason-decline}

Hier sind einige mögliche Gründe, warum das passieren kann:

- Deine Karte wurde in Russland bzw. von einer russischen Bank ausgestellt
- Deine Karte wurde in einem Land ausgestellt, das von internationalen Sanktionen betroffen ist
- Deine Karte war schon einmal in einen Betrug verwickelt
- Die von dir eingegebenen Daten sind ungültig
- Unser Zahlungsanbieter hat deine Transaktion als risikoreich eingestuft und abgelehnt
- Deine Karte wurde als gestohlen gemeldet

Bitte [kontaktiere unser Team](https://scnx.app/de/help), wenn du der Meinung bist, dass keiner dieser Gründe zutrifft.

## Konto & Sicherheit

### Wie richte ich die Zwei-Faktor-Authentifizierung (2FA) ein? {#setup-2fa}

Du kannst 2FA unter [scnx.app/user/security](https://scnx.app/user/security) einrichten. SCNX unterstützt zwei Methoden:

- **Authenticator-App (TOTP):** Verwende eine App wie Ente Auth, Authy oder Google Authenticator, um zeitbasierte Einmalcodes zu generieren. Scanne einfach den QR-Code auf der Sicherheitsseite.
- **Hardware-Sicherheitsschlüssel:** Verwende einen physischen Schlüssel wie einen YubiKey (FIDO2/WebAuthn). Du kannst bis zu 5 Schlüssel registrieren.

Ausführliche Anweisungen findest du in der [Konto-Sicherheits-Dokumentation](/docs/scnx/account-and-billing/account-security).

### Ich habe keinen Zugriff mehr auf meine 2FA {#lost-2fa}

Falls du keinen Zugriff mehr auf deine Authenticator-App oder deinen Sicherheitsschlüssel hast, stehen dir folgende Optionen zur Verfügung:

1. **Recovery Codes verwenden:** Wenn du deine Recovery Codes gespeichert hast, kannst du einen davon zur Verifizierung nutzen. Jeder Code kann nur einmal verwendet werden.
2. **E-Mail-basierter 2FA-Reset:** Wenn du sowohl dein 2FA-Gerät als auch deine Recovery Codes verloren hast, kannst du einen Reset per E-Mail einleiten. Nach der Bestätigung beginnt eine **7-tägige Wartezeit**, bevor deine 2FA-Methoden entfernt werden. Das gibt dir die Möglichkeit, den Vorgang abzubrechen, falls jemand anderes ihn ohne dein Wissen eingeleitet hat.
3. **Support kontaktieren:** Falls die E-Mail-Wiederherstellung nicht verfügbar ist (z. B. weil du sie deaktiviert hast), [kontaktiere das SCNX-Support-Team](https://scnx.app/help) für eine manuelle Verifizierung.

Weitere Details findest du in der [Konto-Sicherheits-Dokumentation](/docs/scnx/account-and-billing/account-security#losing-access).

### Wie lösche ich mein SCNX-Konto? {#account-deletion}

[Kontaktiere unser Team](https://scnx.app/de/help), um die Löschung deines SCNX-Kontos und aller zugehörigen Daten zu beantragen. Wir sitzen in der Europäischen Union, halten uns an die [DSGVO](https://dsgvo-gesetz.de/) und bearbeiten deine Anfrage zügig.

Sobald unser Team die Löschung angestoßen hat, bekommst du eine E-Mail mit dem Betreff "Kontolöschung bestätigen". Gelöscht wird erst, wenn du den Link darin öffnest. Er ist 7 Tage gültig, und in der E-Mail steht, was gelöscht wird und was aufbewahrt werden muss. Hast du über den Link bestätigt, lässt sich die Löschung nicht mehr stoppen oder rückgängig machen. Ist sie abgeschlossen, bekommst du eine weitere E-Mail.

Auf der Bestätigungsseite und in der E-Mail steht, was bleibt: Rechnungen und Zahlungsdaten werden wegen steuerrechtlicher Pflichten 10 Jahre aufbewahrt, einige anonymisierte oder pseudonymisierte Einträge bis zu 3 Jahre. Das Löschen eines Servers oder Bots löscht dein Konto nicht. Fragen zur Löschung: [user-deletion@scnx.xyz](mailto:user-deletion@scnx.xyz).

### Wie bekomme ich eine Kopie meiner Daten? {#data-copy}

Einen Download-Knopf im Dashboard gibt es nicht. Schreib an [compliance@scnx.xyz](mailto:compliance@scnx.xyz) und bitte um eine Kopie deiner Daten. Du bekommst einen Download-Link und das Passwort dazu auf einem getrennten Weg. Nach zu vielen falschen Passwörtern wird der Link deaktiviert, und er läuft nach einiger Zeit ab. Bitte dann um einen neuen Export. Daten, die dein Bot auf einem Discord-Server gesammelt hat, verwaltet das Team dieses Servers. Wie wir Daten verarbeiten, steht in unserer [Datenschutzerklärung](https://scootkit.net/privacy).

## Datenschutz & Discord-Zugriff

### Erforderliche Zugriffsrechte auf deinen Discord-Account {#discord-access}

Um SCNX nutzen zu können, musst du einen bestimmten Zugriff auf dein Discord-Konto autorisieren. Unser Zugriff ist streng eingeschränkt, wir verstehen jedoch, dass du möglicherweise Bedenken hast, dass personenbezogene Daten an Dritte weitergegeben werden. Hier findest du eine Erklärung, warum wir welche Daten benötigen.

:::tip
Wir sind in der Europäischen Union registriert und halten uns an Gesetze wie die [Datenschutz-Grundverordnung](https://dsgvo-gesetz.de/) (eines der strengsten Datenschutzgesetze). Du kannst jederzeit die Löschung gespeicherter Daten verlangen. Wir respektieren deine Privatsphäre, da wir glauben, dass Privatsphäre ein Menschenrecht ist. Unsere Datenschutzerklärung findest du [hier](https://scootkit.net/privacy).
:::

| Zugriffsrecht                                                   | Erklärung                                                                                                                                                                                                              |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Zugriff auf deinen Benutzernamen, deinen Avatar und dein Banner | Wir benötigen diese Informationen, um dich zu identifizieren und diese Informationen im Dashboard anzuzeigen. Wir zeigen beispielsweise dein Profilbild im Dashboard an.                                               |
| Zugriff auf E-Mail-Adresse                                      | Dies ist erforderlich, um dir Rechnungen und rechtliche Informationen (z. B. Richtlinienänderungen) zu senden. Wir sind kein bestimmter Big Bot mit blauem Profilbild und werden dir niemals Marketing-E-Mails senden. |
| Wissen, auf welchen Servern du dich befindest                   | Im Dashboard zeigen wir alle Server an, auf die du Zugriff hast. Damit dies funktioniert, müssen wir wissen, auf welchen Servern du dich derzeit befindest.                                                            |

## E-Mail & Benachrichtigungen

### Welche E-Mail verwendet SCNX, um mich zu kontaktieren? {#email}

SCNX verwendet die **E-Mail-Adresse deines Discord-Kontos**, um dir wichtige Mitteilungen zu senden, darunter:

- **Rechnungen und Zahlungsbestätigungen**
- **Server-Deaktivierungshinweise**
- **Moderationsentscheidungen** (Begründung gemäß SCNX-Nutzungsbedingungen §23, gesendet von `compliance@scnx.xyz` - siehe den Tab [Richtlinien & Compliance](https://scnx.app/glink?page=policy) des betroffenen Servers)
- **2FA-Zurücksetzungsbestätigungen**
- **SCNX Care Kulanzgutscheine**
- **Bestätigungen zur Kontolöschung** (siehe [Konto löschen](#account-deletion); beim Löschen eines Servers oder Bots gibt es keine E-Mail)
- **Rechtliche Hinweise** (Änderungen der Nutzungsbedingungen, Richtlinienaktualisierungen)

Wir senden niemals Marketing-E-Mails.

### Wie ändere ich meine E-Mail bei SCNX? {#change-email}

Da SCNX deine Discord-E-Mail verwendet, musst du sie zuerst bei Discord ändern und dich dann erneut bei SCNX anmelden:

1. Öffne deine **Discord-Kontoeinstellungen** und [aktualisiere deine E-Mail-Adresse](https://support.discord.com/hc/en-us/articles/4423385681175-How-to-Change-your-Discord-Account-s-Email)
2. **Melde dich bei SCNX ab** unter [scnx.app](https://scnx.app)
3. **Melde dich erneut an** - SCNX übernimmt automatisch deine neue Discord-E-Mail

:::warning
Stelle sicher, dass du immer Zugriff auf die E-Mail-Adresse hast, die mit deinem Discord-Konto verknüpft ist. Diese E-Mail wird für Rechnungen, Sicherheitsbenachrichtigungen und Kontowiederherstellung verwendet.
:::

### Ich erhalte keine E-Mails von SCNX {#no-emails}

Überprüfe Folgendes:

- Schaue in deinem **Spam-/Junk-Ordner** nach E-Mails von `@scnx.xyz` und `@scootkit.com`
- Stelle sicher, dass deine Discord-E-Mail korrekt und erreichbar ist
- Füge folgende Adressen zu deinen Kontakten oder sicheren Absendern hinzu: `care@scnx.xyz`, `noreply@scnx.xyz`, `no-reply@scnx.xyz`, `billing@scnx.xyz`, `compliance@scnx.xyz`

Wenn du weiterhin keine E-Mails erhältst, [kontaktiere unser Support-Team](https://scnx.app/help).

## Hilfe

### Wo bekomme ich Hilfe? {#get-help}

- **Support-Seite:** [scnx.app/de/help](https://scnx.app/de/help)
- **Discord:** [scootk.it/dc-de](https://scootk.it/dc-de)
- **Abrechnungsfragen:** [Eröffne ein Ticket](https://scnx.app/de/user/support/new) oder sende eine E-Mail an [billing@scnx.xyz](mailto:billing@scnx.xyz)

Für Fragen außerhalb der EU wende dich bitte an unsere [autorisierten Wiederverkäufer](https://corp.scootkit.com/docs/scnx/policies/authorized-resellers/).
