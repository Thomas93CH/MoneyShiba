# MoneyShiba Website – Projektübersicht & Lernleitfaden

Willkommen! Diese Datei ist dein Wegweiser durch den Website-Draft. Du musst nicht alles auf einmal verstehen. Geh die Abschnitte in Ruhe durch und ändere am Anfang nur kleine Dinge.

## 1. Was liegt in diesem Projekt?

```text
MoneyShiba_Draft/
├── index.html                 # Homepage
├── budgeting.html              # Budgeting & Money Management
├── investing.html              # Investing Basics
├── pillar-3a.html              # Pillar 3a
├── insurance.html              # Insurance
├── retirement.html             # Retirement Planning
├── swiss-financial-system.html # Swiss Financial System
├── css/
│   └── style.css               # Gemeinsames Design für alle Seiten
├── js/
│   └── script.js               # Kleine interaktive Funktionen
├── images/
│   └── moneyshiba-logo.webp    # MoneyShiba-Logo
└── PROJECT-GUIDE.md            # Diese Übersicht
```

## 2. Die drei wichtigsten Web-Technologien

| Technologie | Aufgabe | In diesem Projekt |
|---|---|---|
| HTML | Inhalt und Struktur: Was steht auf der Seite? | `index.html`, `budgeting.html` usw. |
| CSS | Gestaltung: Wie sieht es aus? | `css/style.css` |
| JavaScript | Verhalten: Was passiert bei einer Aktion? | `js/script.js` |

Merksatz: **HTML = Struktur, CSS = Aussehen, JavaScript = Verhalten.**

## 3. Wie ist eine HTML-Seite aufgebaut?

Jede HTML-Datei hat grundsätzlich diese Struktur:

```html
<!doctype html>
<html lang="en">
<head>
    <!-- Browser-Informationen: Titel, Zeichensatz, CSS-Verknüpfung -->
</head>
<body>
    <!-- HEADER: Logo und Navigation -->
    <header>...</header>

    <!-- MAIN: Der eigentliche Seiteninhalt -->
    <main>
        <section>...</section>
    </main>

    <!-- FOOTER: Inhalt am Seitenende -->
    <footer>...</footer>

    <!-- JavaScript wird am Ende des Bodys geladen -->
</body>
</html>
```

Die `...` sind hier nur Platzhalter zur Erklärung – sie gehören nicht als solche in deine Website.

## 4. Kommentare: Ja, aber nicht mit Python-Hashtags

Kommentare gibt es in allen drei Sprachen, aber die Schreibweise ist unterschiedlich:

**HTML:**
```html
<!-- # HERO SECTION: Hauptüberschrift und Einführung -->
<section class="hero">
    ...
</section>
```

**CSS:**
```css
/* # COLOURS: zentrale Markenfarben */
:root {
    --navy: #061d3b;
    --orange: #f9a12b;
}
```

**JavaScript:**
```js
// # MOBILE NAVIGATION: Menü auf kleinen Bildschirmen öffnen
const menuButton = document.querySelector('.menu-toggle');
```

Das `#` kann innerhalb des Kommentars als Überschrift/Markierung verwendet werden. Es ist aber **nicht** das eigentliche Kommentarzeichen in HTML, CSS oder JavaScript. In Python ist `#` dagegen direkt das Kommentarzeichen.

## 5. Wie schalte ich Inhalte vorübergehend aus?

Für HTML-Elemente, die du später veröffentlichen möchtest, ist das `hidden`-Attribut praktisch:

```html
<!-- # FUTURE FEATURE: später veröffentlichen -->
<section hidden>
    <h2>Our future calculator</h2>
    <p>This section is not visible while the hidden attribute is present.</p>
</section>
```

Wenn du den Bereich veröffentlichen möchtest, entfernst du einfach `hidden`:

```html
<section>
    ...
</section>
```

Das funktioniert auch bei einzelnen Karten oder Links. Wichtig: `hidden` blendet Inhalte nur visuell aus. Es ist **keine Sicherheitsfunktion** – der HTML-Code bleibt im Browser-Quelltext sichtbar. Vertrauliche oder noch nicht freigegebene Inhalte gehören deshalb gar nicht in eine veröffentlichte Website.

Eine zweite Möglichkeit sind HTML-Kommentare:

```html
<!--
<section>
    <h2>Coming later</h2>
</section>
-->
```

Das entfernt den Abschnitt vorübergehend aus der Darstellung und dem DOM. Für Anfänger ist `hidden` meist einfacher, wenn der Inhalt im Code sichtbar und bearbeitbar bleiben soll. Kommentare können ausserdem nicht beliebig ineinander verschachtelt werden.

## 6. Wo ändere ich typische Dinge?

| Du möchtest ... | Öffne ... | Suche nach ... |
|---|---|---|
| Homepage-Titel ändern | `index.html` | `<h1>` innerhalb der Hero-Section |
| Text auf einer Unterseite ändern | entsprechende HTML-Datei | `<h1>`, `<h2>` oder `<p>` |
| Navigation ändern | alle HTML-Seiten | `<nav class="nav-links">` |
| Markenfarben ändern | `css/style.css` | `:root` und die CSS-Variablen |
| Schriftgrössen/Abstände ändern | `css/style.css` | passende Selektoren wie `.hero h1`, `.section` |
| Mobile Menü-Verhalten ändern | `js/script.js` | `MOBILE NAVIGATION` |
| Logo austauschen | `images/` und HTML | `moneyshiba-logo.webp` |

## 7. Was bedeuten Klassen wie `class="hero"`?

HTML gibt einem Element eine Klasse:

```html
<section class="hero">
```

CSS verwendet diese Klasse, um das Element zu gestalten:

```css
.hero {
    padding: 4rem 0;
    background: var(--cream);
}
```

Der Punkt vor `hero` im CSS bedeutet: „Wähle alle HTML-Elemente mit der Klasse `hero` aus.“ Die Klasse verbindet also HTML und CSS.

## 8. Was bedeutet `href` und was bedeutet `src`?

- `href` verweist zum Beispiel auf eine andere Seite oder einen Abschnitt: `<a href="investing.html">Investing</a>`.
- `src` gibt die Quelle einer Datei an, zum Beispiel für ein Bild: `<img src="images/moneyshiba-logo.webp" alt="MoneyShiba logo">`.
- Ein relativer Pfad wie `css/style.css` bedeutet: Suche den Ordner `css` ausgehend vom aktuellen HTML-Dokument.

## 9. So kannst du sicher experimentieren

1. Öffne den Projektordner in VS Code.
2. Öffne `index.html` und `css/style.css` nebeneinander.
3. Ändere zuerst nur einen Text in der HTML-Datei.
4. Speichere mit `Ctrl + S` und aktualisiere den Browser.
5. Ändere danach testweise eine Farbe in `:root` in `style.css`.
6. Wenn etwas nicht funktioniert, mache die letzte Änderung rückgängig (`Ctrl + Z`).
7. Nutze Git, um funktionierende Zwischenstände zu speichern.

## 10. Empfohlene Lernreihenfolge

- **Etappe 1:** Homepage lesen und HTML-Struktur verstehen.
- **Etappe 2:** Farben, Schrift, Abstände und Layout in CSS verstehen.
- **Etappe 3:** Eine Unterseite bearbeiten und Navigation nachvollziehen.
- **Etappe 4:** Mobile Ansicht und responsive CSS verstehen.
- **Etappe 5:** JavaScript-Menü verstehen.
- **Etappe 6:** Eigene Inhalte und weitere Seiten ergänzen.

## 11. Wichtige Hinweise zum aktuellen Draft

- Die Website ist ein statischer Frontend-Prototyp. Es gibt noch kein CMS, keine Datenbank und keine echten Rechner.
- Texte sind Mustertexte und müssen vor einer Veröffentlichung fachlich geprüft und ersetzt werden.
- Die Farben in `:root` sind eine erste Arbeitsversion, abgeleitet aus dem Logo – noch keine final eingefrorene Markenpalette.
- Alle Seiten verwenden dieselbe CSS-Datei. Eine Änderung an `css/style.css` kann deshalb das Design auf mehreren Seiten gleichzeitig verändern.
- Die Navigation ist in jeder HTML-Datei separat vorhanden. Wenn du sie änderst, musst du sie vorerst auf jeder Seite gleich anpassen.

Viel Spass beim Entdecken – und lieber eine kleine Änderung nach der anderen. So lernst du wirklich, wie die Website funktioniert.
