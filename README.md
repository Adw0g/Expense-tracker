# Expense Tracker

A responsive React expense tracking application with debounced `localStorage` persistence, custom category management, interactive Recharts analytics, and RFC 4180 CSV export.

## Features

- **Data Persistence (`useLocalStorage`)**: Loads saved expenses and categories from `localStorage` on mount, seeds default categories (`Food`, `Transport`, `Bills`, `Shopping`, `Entertainment`, `Other`), and debounces JSON writes with automatic unload flushing.
- **Expense Entry & Validation**: Modal form defaulting to today's date with validation (`amount > 0`, `category` required, `note <= 120` characters) and clear inline error messages.
- **Expense List**: Client-side sorting by date descending, category filter, colored category tags, and inline delete confirmation on every row.
- **Category Management**: Create custom categories with color pickers, rename or recolor existing categories (updates reflect immediately via category ID references), and safely delete categories with automatic expense reassignment when a category is in use.
- **Analytics Dashboard & CSV Export**:
  - **Monthly Summary Card** showing total spend for the selected month and percentage change vs. the previous month.
  - **Category Breakdown** donut chart and legend powered by Recharts.
  - **6-Month Spending Trend** bar chart powered by Recharts.
  - **CSV Export** downloading all expenses with `id,date,category,amount,note` headers.

## Project Structure

```text
src/
├── components/
│   ├── AnalyticsDashboard/
│   │   ├── AnalyticsDashboard.jsx
│   │   └── AnalyticsDashboard.css
│   ├── CategoryManager/
│   │   ├── CategoryManager.jsx
│   │   └── CategoryManager.css
│   ├── ExpenseForm/
│   │   ├── ExpenseForm.jsx
│   │   └── ExpenseForm.css
│   ├── ExpenseList/
│   │   ├── ExpenseList.jsx
│   │   └── ExpenseList.css
│   └── Navbar/
│       ├── Navbar.jsx
│       └── Navbar.css
├── constants/
│   └── categories.js
├── hooks/
│   ├── useCategoryStyles.js
│   └── useLocalStorage.js
├── test/
│   ├── App.test.jsx
│   ├── expenseUtils.test.js
│   ├── setup.js
│   └── useLocalStorage.test.jsx
├── utils/
│   └── expenseUtils.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## Setup & Run Instructions

### Prerequisites

- Node.js 18+ and npm 9+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`) in your browser.

### Run Tests

```bash
npm test
```

### Production Build

```bash
npm run build
npm run preview
```
