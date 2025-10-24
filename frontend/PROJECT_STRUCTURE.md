# EasyCalc Frontend - Projektstruktur

## Übersicht

Das Frontend wurde komplett refactored und folgt modernen React/TypeScript Best Practices mit einer sauberen, modularen Architektur.

## Ordnerstruktur

```
src/
├── components/          # React-Komponenten
│   ├── MasterData.tsx   # Master Data Formular
│   ├── InputData.tsx    # Input Data Formular
│   ├── CalculationResult.tsx  # Ergebnis-Anzeige
│   └── index.ts         # Barrel Export
│
├── ui/                  # Wiederverwendbare UI-Komponenten
│   ├── Button.tsx       # Custom Button mit Gradient-Design
│   ├── Card.tsx         # Custom Card mit Hover-Effekten
│   ├── SectionHeader.tsx  # Header-Komponente mit Icon
│   ├── Logo.tsx         # EasyCalc Logo
│   └── index.ts         # Barrel Export
│
├── hooks/               # Custom React Hooks
│   └── useFormFields.ts # Hook für Formular-State-Management
│
├── utils/               # Utility-Funktionen
│   └── formatNumber.ts  # Zahlenformatierung & Validierung
│
├── constants/           # Konstanten
│   └── formFields.ts    # Formular-Felddefinitionen
│
├── styles/              # Styling & Theme
│   └── theme.ts         # MUI Theme-Konfiguration
│
├── types/               # TypeScript-Typen (für zukünftige Erweiterungen)
│
├── App.tsx              # Hauptkomponente
├── App.css              # Globale Styles
├── index.tsx            # Entry Point
└── index.css            # Basis-CSS mit Inter Font
```

## Design-System

### Farbschema

Das moderne Design verwendet ein professionelles Indigo/Violet-Farbschema:

- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#8b5cf6` (Violet)
- **Accent**: `#06b6d4` (Cyan)
- **Background**: `#f8fafc` (Light Slate)

### Theme-Features

- Custom MUI Theme mit modernen Schatten
- Gradient-Buttons mit Hover-Animationen
- Glassmorphismus-inspirierte Cards
- Inter-Font für moderne Typografie
- Responsive Design mit Flexbox
- Custom Scrollbar-Styling

## Komponenten-Architektur

### Smart Components (`/components`)
Geschäftslogik und State-Management:
- `MasterData`: Verwaltet 19 Master-Data-Felder
- `InputData`: Verwaltet 4 Input-Data-Felder
- `CalculationResult`: Zeigt Berechnungsergebnisse an

### Dumb Components (`/ui`)
Reine Präsentations-Komponenten:
- `Button`: Styled Button mit Gradient
- `Card`: Container mit Schatten und Hover-Effekt
- `SectionHeader`: Header mit Gradient-Background
- `Logo`: Animiertes Logo mit SVG

## Custom Hooks

### `useFormFields`
Zentralisiertes State-Management für Formular-Felder:
- Validierung von Zahleneingaben
- Automatische Formatierung (deutsches Format)
- Wiederverwendbar für alle Formulare

## Utility-Funktionen

### `formatNumber.ts`
- `formatNumber()`: Formatiert Zahlen im deutschen Format
- `sanitizeNumberInput()`: Validiert und bereinigt Eingaben
- `splitFields()`: Teilt Arrays für Zwei-Spalten-Layout

## Best Practices

1. **TypeScript**: Vollständige Typsicherheit
2. **Barrel Exports**: Saubere Imports mit index.ts
3. **DRY-Prinzip**: Keine Code-Duplikation
4. **Separation of Concerns**: Klare Trennung von Logik und Präsentation
5. **Modulare Struktur**: Leicht erweiterbar und wartbar

## Installation & Start

```bash
cd frontend
npm install
npm start      # Entwicklungsserver
npm run build  # Production Build
```

## Zukünftige Erweiterungen

Die Struktur ist vorbereitet für:
- `/types` - Custom TypeScript-Interfaces
- API-Integration via Axios/Fetch
- State Management (Redux/Zustand) bei Bedarf
- Unit Tests (Jest/React Testing Library)
- Storybook für Component Library
