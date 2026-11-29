---
layout: nokoribi-legal
lang: de
section: privacy
title: "Datenschutzerklärung"
heading_id: "datenschutzerklaerung"
updated_label: "Zuletzt aktualisiert am 8. Oktober 2026"
---

<details class="legal-toc" markdown="block">
<summary>Inhaltsverzeichnis</summary>

* TOC
{:toc}

</details>

## Einleitung

Nokoribi („die App“) respektiert Ihre Privatsphäre und verpflichtet sich zum Schutz Ihrer personenbezogenen Daten. Diese Datenschutzerklärung erläutert, welche Informationen wir erheben und wie wir sie verwenden.

## Welche Informationen wir erheben

### Profildaten
Sie geben in der App folgende Profildaten an:

- Spitzname
- Geburtsdatum
- Geschlecht
- Benutzerdefiniertes Zieldatum (sofern Sie eines festlegen)

Diese Profildaten werden auf Ihrem Gerät und in Firebase Firestore gespeichert, auch im Solo-Modus. Solange Sie mit einer Partnerin oder einem Partner verknüpft sind, wird zudem ein gemeinsames Profil gespeichert.

### Firebase Anonymous Authentication
Die App verwendet Firebase Anonymous Authentication und erfordert keine Registrierung mit einer E-Mail-Adresse oder einem Passwort. Es wird eine anonyme Nutzerkennung generiert und verwendet, um Ihr Profil, Texteinträge, Einstellungen und Jahrestage zu speichern und abzurufen sowie Daten während einer Verknüpfung mit einer Partnerin oder einem Partner zu teilen. Speicherung und Wiederherstellung hängen von der App-Version und den unten beschriebenen Bedingungen ab. Die Funktion „Mit Apple anmelden“ wird nicht angeboten.

### Nutzungs- und Analysedaten
Die App verwendet Firebase Analytics, um zu verstehen, wie die App genutzt wird, und ihre Funktionen und Qualität zu verbessern. Firebase Analytics erhebt die folgenden Informationen:

- Interaktionsereignisse wie App-Starts, Abschluss des Onboardings, Funktionsnutzung und Ergebnisse des Kaufvorgangs
- Technische Informationen wie App-Version, Gerätetyp und Betriebssystem
- Eine anonyme Kennung, die für jede App-Installation generiert wird
- Ungefähre Region, abgeleitet aus der IP-Adresse

Wir übermitteln keine Spitznamen, Geburtsdaten, Geschlechtsangaben, Firebase-UIDs, Paar-IDs, Partner-UIDs, Einladungscodes, Texte aus der Bucket List oder gemeinsamen To-dos, Kommentare, Titel oder Datumsangaben von Jahrestagen, Fotos oder sonstige frei eingegebene Inhalte an Firebase Analytics. Über Firebase Analytics erhobene Informationen werden nicht zur Personalisierung von Werbung verwendet.

Wenn Sie Ihr Konto löschen, setzt die App die auf Ihrem Gerät gespeicherte Analytics-Kennung zurück. Google kann bereits übermittelte Informationen nach seinen Regeln zur Datenaufbewahrung weiterhin speichern. Weitere Einzelheiten finden Sie in der [Datenschutzerklärung von Google](https://policies.google.com/privacy).

### Bucket-List-Daten
In v1.12 und neueren Versionen werden in der App erstellte Bucket-List-Texte und Texte zu erreichten Zielen auf Ihrem Gerät und in Firebase Firestore gespeichert. Diese Einträge umfassen Titel, Fristen, Kategorien, Abschlussdaten und Kommentare. Im Solo-Modus werden Einträge in Ihrem persönlichen Bereich gespeichert. Während Sie mit einer Partnerin oder einem Partner verknüpft sind, werden Einträge im gemeinsamen Bereich gespeichert und mit Ihrer aktuellen Partnerin bzw. Ihrem aktuellen Partner geteilt. Memory Line zeigt abgeschlossene Einträge aus diesen Texten an. Diese Online-Textspeicherung umfasst keine auf Ihrem Gerät gespeicherten Fotos zu erreichten Zielen.

In v1.11 und älteren Versionen bietet der Solo-Modus keine Online-Speicherung von Texteinträgen in einem persönlichen Bereich. Während Sie mit einer Partnerin oder einem Partner verknüpft sind, werden Texteinträge über Firebase Firestore geteilt.

### Benutzereinstellungen
In v1.12 und neueren Versionen werden Ihr gewähltes Design, Ihre Countdown-Einheit und Ihre Auswahl für die Jahrestagsansicht auf Ihrem Gerät sowie in Ihrem privaten Bereich in Firebase Firestore gespeichert. In v1.11 und älteren Versionen werden diese Einstellungen nicht online in einem privaten Bereich gespeichert. Die Pro-Berechtigung wird über Apple geprüft.

### Gemeinsame To-dos
Titel, Erledigungsstatus und Reihenfolge gemeinsamer To-dos werden in Firebase Firestore als Liste für Ihre aktuelle Partnerschaft gespeichert. Eine persönliche Sicherungskopie wird nicht erstellt.

### Einstellungen und Fotos für die Startseite der App (geplant für v1.18)
Der gewählte Stil der Startseite („Modern“ oder „Classic“), Ihre Fotoauswahl, die Anzeigeposition und der Zoom werden in einem eigenen Bereich auf Ihrem Gerät gespeichert, getrennt von Ihrer Designfarbe. Auch Ihr eigenes Foto für die Startseite bleibt auf Ihrem Gerät. Es wird weder in Firebase Firestore noch in Firebase Storage hochgeladen, mit Ihrer Partnerin oder Ihrem Partner geteilt oder online synchronisiert. Diese Einstellungen und Fotos können nicht online wiederhergestellt werden. Die lokale Speicherung schließt nicht aus, dass das Betriebssystem die Daten sichert oder auf ein anderes Gerät überträgt. Eine Wiederherstellung auf diesen Wegen wird nicht garantiert.

Die Einstellungen und Ihr eigenes Foto für die Startseite bleiben beim Aufheben der Verknüpfung erhalten und werden von Ihrem Gerät entfernt, wenn Sie Ihr Konto löschen. Zum Festlegen oder Ändern eines eigenen Fotos ist Pro erforderlich, ein bereits angewendetes Foto wird jedoch nicht allein deshalb gelöscht, weil Pro abläuft.

### Daten zu Jahrestagen
In der App erstellte Titel, Datumsangaben und Titelbild-Informationen zu Jahrestagen werden sowohl für persönliche als auch für gemeinsame Jahrestage in Firebase Firestore und Firebase Storage gespeichert. Persönliche Jahrestage sind nur für die Person verfügbar, die sie erstellt hat, während gemeinsame Jahrestage mit der aktuell verknüpften Partnerin bzw. dem aktuell verknüpften Partner geteilt werden. Diese Informationen werden verwendet, um Jahrestage anzuzeigen, zu bearbeiten und zu speichern sowie die gemeinsame Bearbeitung mit einer Partnerin oder einem Partner zu unterstützen.

### Fotodaten
Fotos, die Einträgen zu erreichten Zielen angehängt sind, werden in der Regel nur auf Ihrem Gerät gespeichert. Wenn Sie das Online-Teilen von Fotos aktivieren, werden nur die Fotos zu erreichten Zielen, die Sie zum Teilen auswählen, in Firebase Storage gespeichert, und Metadaten wie der Freigabestatus werden in Firebase Firestore gespeichert. Titelbilder von Jahrestagen werden sowohl für persönliche als auch für gemeinsame Jahrestage in Firebase Storage gespeichert. Geteilte Fotos und Titelbilder gemeinsamer Jahrestage können von Ihrer aktuellen Partnerin oder Ihrem aktuellen Partner online angesehen werden.

### Meldungen zu geteilten Fotos
Wenn Sie ein von Ihrer Partnerin oder Ihrem Partner geteiltes Foto melden, speichern wir Informationen wie die ID des gemeldeten Fotos, die ID des Bucket-List-Eintrags, anonyme Nutzer-IDs, den Zeitpunkt der Meldung und den Meldestatus in Firebase Firestore. Diese Informationen werden verwendet, um das gemeldete Foto auf Ihrem Bildschirm auszublenden, unangemessene geteilte Fotos zu prüfen und den Dienst sicher zu betreiben.

### Werbeinformationen
Die App verwendet Google AdMob zur Anzeige von Werbung. AdMob kann die folgenden Informationen zur Personalisierung von Werbung erheben:

- Gerätekennungen
- IP-Adresse
- Informationen zu Anzeigenimpressionen und -klicks

Weitere Einzelheiten finden Sie in der [Datenschutzerklärung von Google](https://policies.google.com/privacy).

### App Tracking Transparency
Ab iOS 14.5 bitten wir Sie möglicherweise um die Erlaubnis zum Tracking, um Werbung zu personalisieren. Diese Erlaubnis ist optional, und die App funktioniert auch dann normal, wenn Sie sie ablehnen.

## Wie wir Informationen verwenden

Die erhobenen Informationen werden für die folgenden Zwecke verwendet:

- Speicherung Ihres Profils, Ihrer Texteinträge und Ihrer Einstellungen sowie Abruf gespeicherter Daten bei Authentifizierung mit derselben anonymen Kennung
- Teilen von Daten mit Ihrer Partnerin oder Ihrem Partner im Paar-Modus
- Anzeigen, Bearbeiten und Speichern von Jahrestagen sowie Unterstützung der gemeinsamen Bearbeitung mit einer Partnerin oder einem Partner
- Bereitstellung des Online-Teilens von Fotos, Bearbeitung von Meldungen und Prüfung unangemessener geteilter Fotos
- Analyse der App-Nutzung sowie Verbesserung von Funktionen und Qualität
- Anzeige und Optimierung von Werbung

## Weitergabe an Dritte

Die App nutzt Dienste von Drittanbietern wie Firebase, Google Analytics und Google AdMob zur Authentifizierung, zum Speichern und Synchronisieren von Daten einschließlich Jahrestagen, zum Teilen von Fotos, zur Nutzungsanalyse und zum Anzeigen von Werbung. Diese Dienste können Informationen gemäß ihren jeweiligen Datenschutzerklärungen verarbeiten. Die App verkauft Ihre personenbezogenen Daten nicht. Für andere als die oben beschriebenen Zwecke gibt sie diese Daten nur dann an Dritte weiter, wenn dies gesetzlich vorgeschrieben ist.

## In-App-Käufe

Die App bietet Abonnements und einen Einmalkauf für den Zugriff auf Pro-Funktionen an. Zahlungsinformationen werden von Apple verarbeitet und nicht direkt von der App erhoben.

## Wiederherstellung, Aufhebung der Verknüpfung und Kontolöschung

Im Folgenden werden die Wiederherstellung gespeicherter Texteinträge und Einstellungen, die Übertragung von Texteinträgen sowie die Löschung in v1.12 und neueren Versionen beschrieben.

Eine Online-Wiederherstellung erfordert die Authentifizierung mit derselben anonymen Kennung sowie bereits auf dem Server gespeicherte Daten. Eine Anmeldung zur Wiederherstellung von Daten auf einem neuen Gerät wird nicht angeboten. Nicht gesendete Änderungen und nur auf Ihrem Gerät gespeicherte Fotos zu erreichten Zielen können nicht online auf einem leeren Gerät wiederhergestellt werden. Bleiben bei der Datenübertragung durch das Betriebssystem sowohl die Fotodateien als auch die zugehörigen Verweise erhalten, behält die App sie bei. Weder die Datenübertragung durch das Betriebssystem noch die Wiederherstellung der Authentifizierung ist garantiert.

Beim Aufheben der Verknüpfung bleiben gemeinsame Bucket-List-Texte und Texte zu erreichten Zielen schreibgeschützt erhalten. Sobald eine der beiden Personen wieder eine Verbindung herstellt, übernimmt die App die Texte in den persönlichen Bereich dieser Person. Gemeinsame To-dos, gemeinsame Jahrestage und gemeinsame Titelbilder unterliegen der Löschung, und die Ansicht geteilter Fotos wird beendet. Das Aufheben der Verknüpfung allein löscht keine persönlichen Jahrestage, persönlichen Titelbilder oder auf Ihrem Gerät gespeicherten Fotos zu erreichten Zielen.

Eine Kontolöschung entfernt Ihr Cloud-Profil, persönliche Texte, Einstellungen, Übertragungsdatensätze, persönliche Jahrestage und Titelbilder, gefolgt von Ihrem Authentifizierungskonto und Ihren persönlichen Daten auf dem Gerät. Gemeinsame Texte bleiben zur Übernahme durch Ihre ehemalige Partnerin oder Ihren ehemaligen Partner erhalten, einschließlich der anonymen Kennung der Person, die den jeweiligen Eintrag ursprünglich hinzugefügt hat.

Ein mit Ihrer anonymen Kennung verknüpfter Datensatz über das gelöschte Konto wird aufbewahrt, um zu verhindern, dass für dieses Konto erneut Daten angelegt werden. Während der Löschung werden Informationen wie das frühere Freigabeziel aufbewahrt, damit der Vorgang fortgesetzt werden kann. Der nach Abschluss der Löschung aufbewahrte Minimaldatensatz enthält keine Texte, Einstellungen oder Freigabeziele.

Eine unterbrochene Löschung kann erneut versucht werden und ist erst abgeschlossen, nachdem die Bereinigung auf dem Gerät erfolgreich war. Fehler beim Löschen gemeinsamer Daten können dazu führen, dass Daten online verbleiben. Das Beenden des gemeinsamen Zugriffs bedeutet nicht die physische Löschung an jedem Speicherort.

## Datenschutz für Kinder

Die App erhebt nicht wissentlich personenbezogene Daten von Kindern unter 13 Jahren.

## Änderungen dieser Datenschutzerklärung

Diese Datenschutzerklärung kann bei Bedarf aktualisiert werden. Wesentliche Änderungen werden auf dieser Seite bekannt gegeben.

## Kontakt

Wenn Sie Fragen oder Bedenken zum Datenschutz haben, kontaktieren Sie uns bitte unter der folgenden E-Mail-Adresse.

📧 **[techgamelife.net@gmail.com](mailto:techgamelife.net@gmail.com)**
