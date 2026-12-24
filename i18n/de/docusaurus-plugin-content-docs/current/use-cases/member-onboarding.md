---
title: "Neue Mitglieder: Begrüßung und Verifikation"
sidebar_label: "Neue Mitglieder"
description: "Onboarding auf Discord einrichten: Kanalrechte, Verifikation, Begrüßungsnachricht, Selbstrollen und ein Test mit einem neuen Account."
---

# Onboarding und Verifikation für neue Mitglieder

Für Server, auf denen neue Leute erst die Regeln sehen und zeigen sollen, dass sie Menschen sind, bevor sie schreiben. Am Ende sieht man als Neuling einen Kanal, verifiziert sich, bekommt die Mitgliederrolle, wird begrüßt und wählt Interessen-Rollen.

## Das brauchst du {#requirements}

- Einen [Custom-Bot](/de/docs/custom-bot).
- Die Bot-Rechte **Rollen verwalten**, **Mitglieder im Timeout** und **Mitglieder kicken**, und eine Bot-Rolle über den folgenden Rollen. In `#verifizieren` muss der Bot außerdem Nachrichten senden, lesen und anpinnen dürfen (**Nachrichten verwalten** oder **Nachrichten anpinnen**).
- Eine Rolle "Mitglied", einen Kanal `#verifizieren`, einen privaten Log-Kanal und für Quarantäne eine Rolle "Quarantäne".

## So richtest du es ein {#setup}

### 1. Server mit Discord-Rechten abschließen {#permissions}

Nimm in Discord @everyone auf allen Mitgliederkanälen **Kanal ansehen** weg und gib es der Rolle "Mitglied". @everyone sieht nur `#verifizieren` und die Regeln. Ohne diesen Schritt ändert die Verifikation zwar eine Rolle, schützt aber nichts.

Nutzt du Quarantäne, verweigere der Rolle "Quarantäne" **Kanal ansehen** in jedem Kanal, **auch in `#verifizieren`** und im Regelkanal.

Hat dein Server schon Mitglieder, gib allen die Rolle "Mitglied", **bevor** du die Kanalrechte umstellst, etwa mit dem [Massrole-Modul](/de/docs/custom-bot/modules/tools/massrole). Sonst sehen sie plötzlich nichts mehr.

### 2. Moderation aktivieren und Standardwerte prüfen {#moderation}

Aktiviere [Moderation & Sicherheit](https://scnx.app/de/glink?page=bot/modules?query=moderation) und setze in der Konfiguration **Log-Kanal** und **Quarantäne-Rolle**.

Drei Schutzsysteme laufen, sobald das Modul an ist:

- **Join Gate** setzt Accounts in Quarantäne, die höchstens 3 Tage alt sind oder kein Profilbild haben.
- **Anti-Join-Raid** greift bei 3 Beitritten innerhalb von 5 Minuten ein.
- **Anti-Spam** schaltet bei schnellem oder wiederholtem Schreiben stumm.

Passe **Minimales Accountalter**, **Profilbild verlangen** und die **Maximale Beitrittsanzahl** an deinen Server an oder schalte die Systeme aus. Werte dazu stehen unter [Schutz vor Raids und Spam](/de/docs/use-cases/raid-and-spam-protection).

### 3. Verifikation einrichten {#verification}

Öffne die **Verifikation-Konfiguration**:

| Feld                                        | Beispielwert                         |
| ------------------------------------------- | ------------------------------------ |
| Aktiviert?                                  | An                                   |
| Rolle für Nutzer mit bestandener Verifikation | Mitglied                           |
| Art der Verifikation                        | Button-Klick oder Bild-Captcha       |
| Verifizierungs-Kanal                        | #verifizieren                        |
| Verifizierungs-Log-Kanal                    | #mod-log                             |
| Aktion bei Fehlschlagen der Verifikation    | Kick                                 |

Nimm für `#verifizieren` einen leeren Kanal. Nach dem Neuladen postet und pinnt der Bot dort eine Nachricht mit dem Button **Verifiziere mich**. Der Button-Modus verlangt nur einen Klick, ein Bild-Captcha hält einfache automatisierte Accounts ab, bei der manuellen Prüfung entscheidet dein Team.

![Die Verifikation-Konfiguration mit aktivierter Verifikation, Button-Klick als Art, den Kanälen für Verifikation und Log und Mitglied als Rolle für verifizierte Nutzer](@site/docs/assets/use-cases/verification-settings-de.png)

### 4. Begrüßung {#welcome}

Aktiviere [Willkommen und Boosts](/de/docs/custom-bot/modules/administration/welcomer). Lege unter **Kanäle** einen Eintrag mit Kanal-Typ `join` an, mit Kanal, Nachricht samt `%mention%` und optional dem Willkommens-Button.

Trage "Mitglied" nicht bei **Nutzer Rollen beim Beitreten geben** ein. Diese Rollen kommen sofort beim Beitritt, die Person würde die Verifikation überspringen.

Die Nachricht wird beim Beitritt gesendet. Wähle also einen Kanal, den man nach der Verifikation sieht. Eine Erwähnung in einem Kanal, den jemand noch nicht sieht, benachrichtigt nicht.

![Ein Eintrag in der Kanäle-Konfiguration von Willkommen und Boosts mit dem Kanal willkommen und dem Kanal-Typ join](@site/docs/assets/use-cases/welcome-channel-de.png)

### 5. Selbstrollen {#self-roles}

Sende in einen Mitgliederkanal über [Als Bot anmelden](/de/docs/custom-bot/login-as-bot) eine Nachricht mit **Selbst-Rollen-Knöpfe** oder einem Selbstrollen-Dropdown: Interessen, Sprachen, Ping-Rollen. Für vorhandene Nachrichten gibt es [Reaktionsrollen](/de/docs/custom-bot/modules/bot/reaction-roles).

## Häufige Fragen {#questions}

**Funktioniert das zusammen mit dem Onboarding von Discord?** Du kannst beides nutzen. Die Fragen und die Regelprüfung von Discord stammen aus deinen Servereinstellungen. Nutzt du zusätzlich Beitrittsrollen, teste, ob sich beide nicht gegenseitig Rollen wegnehmen.

**Was passiert mit Mitgliedern, die sich nie verifizieren?** Sie bleiben ohne Mitgliederrolle und sehen nur die offenen Kanäle. Nach einem Fehlversuch greift die eingestellte Aktion, zum Beispiel Kick.

## Mit einem zweiten Account testen {#test}

1. Verlasse den Server und tritt mit dem zweiten Account neu bei. Du siehst nur `#verifizieren` und die Regeln.
2. Klick **Verifiziere mich**. Du bekommst "Mitglied" und siehst den Server.
3. Prüfe Begrüßung und Log-Kanal.
4. Wähle eine Selbstrolle und entferne sie wieder.
5. Tritt beim Testen nur ein- oder zweimal bei. Der dritte Beitritt innerhalb von 5 Minuten löst den Standard-Raidschutz aus.

## Was oft schiefgeht {#problems}

**Testaccounts landen in Quarantäne.** Der Account ist neu, hat kein Profilbild oder es gab zu viele Beitritte. Hebe die Quarantäne mit `/moderate unquarantine` auf und passe die Werte an.

**Mitglieder bekommen keine Rolle.** Die Bot-Rolle steht unter "Mitglied", oder das Feld **Rolle für Nutzer mit bestandener Verifikation** ist leer.

**Die Nachricht mit dem Verifizierungs-Button fehlt.** Der Kanal fehlt, ist kein Textkanal oder der Bot darf dort nicht schreiben.

**Ein Modul ist deaktiviert.** Ein Intent wurde im Discord Developer Portal ausgeschaltet. Die Seite mit den **Problemen** deines Bots nennt ihn: Schalte ihn dort wieder ein und starte den Bot neu.

## Was du als Nächstes ergänzen kannst {#next}

- [Logging](/de/docs/custom-bot/modules/administration/logging) für Beitritte und Austritte.
- [Level](/de/docs/custom-bot/modules/community/levels) mit Rollen als Belohnung, damit aktive Mitglieder mehr Rechte bekommen.
- Rollen, die Mitglieder sich selbst über verknüpfte Konten holen: [Linked Roles](/de/docs/linked-roles/intro).

## Weiterführende Seiten {#related}

- [Moderation und Sicherheit](/de/docs/custom-bot/modules/moderation#verification)
- [Team-Bewerbungen](/de/docs/use-cases/staff-applications)
