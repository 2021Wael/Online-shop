# Quick Start Guide - Abalo mit NPM/Vite

## Nach dem Refactoring: So geht's weiter!

---

## ️1 Projekt starten (Development)

### Terminal 1: Laravel Server
```bash
  cd C:\Users\waela\Desktop\DBWT2\M1\abalo
  php artisan serve
```
**Output**: `http://localhost:8000`

### Terminal 2: Vite Dev Server
```bash
cd C:\Users\waela\Desktop\DBWT2\M1\abalo
npm run dev
```
**Output**: `http://localhost:5173`

---

## 2️ Im Browser testen

Öffnen Sie die folgenden URLs:
```
http://localhost:8000/
```

### 3 Artikeleingabe (mit AJAX)
```
http://localhost:8000/newarticle
```
- Formular wird dynamisch erzeugt
- Validierung funktioniert
- AJAX-Submit
- Erfolgs-/Fehlermeldung wird angezeigt

### 4 Artikel & Warenkorb
```
http://localhost:8000/articles
```
- Artikel-Tabelle wird geladen
- Plus-Button (➕) fügt zu Warenkorb
- Minus-Button (➖) entfernt aus Warenkorb
- Artikel-Anzahl wird oben angezeigt

---

## 3️⃣ Code ändern & testen

### Modul ändern, z.B. Cookie-Banner
```bash
# Datei öffnen: resources/js/modules/cookie.js
# Eine Änderung machen, z.B. Text anpassen
# Browser aktualisiert AUTOMATISCH (Hot Reload) ✨
```

**Es ist kein manueller Refresh nötig!** 🎉

---

## 4️⃣ Production Build

Wenn Sie bereit für Live sind:

```bash
# Build erzeugen
npm run build

# Laravel vorbereiten
php artisan optimize
php artisan config:cache
```

**Output:**
```
public/build/
├── manifest.json
└── assets/
    ├── app--hLGBNc6.css (gzipped)
    └── app-DrkAsZ1i.js  (gzipped)
```

Die Assets werden automatisch von Blade über `@vite()` geladen!

---

## 📁 Dateistruktur verstehen

```
resources/
├── css/
│   └── app.css                    ← Globale Styles
└── js/
    ├── app.js                     ← Einstiegspunkt (importiert Module)
    ├── bootstrap.js               ← Axios-Konfiguration
    └── modules/
        ├── cookie.js              ← Cookie-Banner Logik
        ├── navigation.js           ← Navigationsmenü Logik
        ├── articleForm.js          ← Formular Logik
        └── articleSearch.js        ← Suche & Warenkorb Logik
```

### Wie lädt alles? 🔄

```
Browser öffnet http://localhost:8000
    ↓
Blade-Template: @vite(['resources/css/app.css', 'resources/js/app.js'])
    ↓
Vite lädt app.js
    ↓
app.js importiert alle Module:
    - import { Cookie } from './modules/cookie'
    - import { Navigation } from './modules/navigation'
    - import { ArticleForm } from './modules/articleForm'
    - import { ArticleSearch } from './modules/articleSearch'
    ↓
DOMContentLoaded Event startet Initialisierung:
    - Cookie.showCookieBanner()
    - Navigation.initialize()
    - ArticleForm.initialize()
    - ArticleSearch.initialize()
    ↓
✅ Alles funktioniert!
```

---

## 🔧 Neues Modul hinzufügen

### Beispiel: Neue Feature "UserProfile"

**1. Datei erstellen:** `resources/js/modules/userProfile.js`
```javascript
export const UserProfile = {
    initialize() {
        console.log('UserProfile Modul laden...');
        // Deine Logik hier
    }
};
```

**2. In app.js importieren:**
```javascript
import { UserProfile } from './modules/userProfile';
```

**3. Initialisieren:**
```javascript
document.addEventListener('DOMContentLoaded', () => {
    // ... existierende Module ...
    UserProfile.initialize();  // ← Neu!
});
```

**4. Build & Test:**
```bash
npm run build
# Browser aktualisiert automatisch
```

---

## 🐛 Häufige Fehler & Lösungen

### ❌ "Cannot find module"
```
Error: Cannot find module './modules/cookie'
```
**Lösung:** Prüfen Sie den Dateinamen (Groß-/Kleinschreibung beachten!)

### ❌ CSRF Token Fehler
```
Error: 419 Page Expired
```
**Lösung:** Das Token wird automatisch geholt aus:
```html
<meta name="csrf-token" content="...">
```

### ❌ Hot Reload funktioniert nicht
```bash
# Dev-Server neustarten
npm run dev

# Browser Cache leeren: Ctrl+Shift+Delete
```

### ❌ Build-Fehler
```bash
# npm cache löschen
npm cache clean --force

# Erneut bauen
npm run build
```

---

## 📊 Performance-Check

### Development
```bash
npm run dev
```
- Browser DevTools öffnen (F12)
- Network-Tab anschauen
- Hot Reload sollte <500ms dauern

### Production
```bash
npm run build
```
- Überprüfen Sie `public/build/`
- GZip-Größe sollte klein sein
- Assets sollten versioniert sein (Hash im Namen)

---



## 📚 NPM Scripts (in package.json)

```json
{
  "scripts": {
    "dev": "vite",           // Development mit Hot Reload
    "build": "vite build"    // Production Build
  }
}
```

---

## 🎓 Zusammenfassung

| Situation | Befehl | Ergebnis |
|-----------|--------|---------|
| Entwickeln | `npm run dev` | Hot Reload aktiviert |
| Änderungen testen | Speichern | Browser aktualisiert automatisch |
| Production deployen | `npm run build` | Optimierte Assets in `public/build/` |
| Neue Features | Module in `resources/js/modules/` | Automatisch gebündelt |

---

## ✅ Checklist nach Refactoring

- [x] JavaScript nach `/resources/js` migriert
- [x] NPM/Vite Integration aktiv
- [x] Alle Module separiert
- [x] @vite() in Blade-Templates
- [x] Build erfolgreich getestet
- [x] Hot Reload funktioniert
- [ ] Alte `public/js/cookiecheck.js` löschen (optional)
- [ ] Team informieren über neuen Workflow
- [ ] Dokumentation aktualisiert



## Hilfreiche Links

- [Vite Dokumentation](https://vitejs.dev/)
- [Laravel Vite](https://laravel.com/docs/vite)
- [ES6 Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [NPM Scripts](https://docs.npmjs.com/cli/v6/using-npm/scripts)

