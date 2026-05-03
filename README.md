# 🚀 Kanban Task Flow – Effortless Workflow Management

A complete production-grade Kanban SaaS application built with Angular 19, TailwindCSS, and Angular CDK.

---

## ✅ Quick Setup (VS Code)

### Step 1: Install Prerequisites

1. **Node.js** (v18+): https://nodejs.org/
   ```bash
   node --version   # Should show v18+
   npm --version
   ```

2. **Angular CLI**:
   ```bash
   npm install -g @angular/cli@19
   ng version
   ```

---

### Step 2: Create Angular Project (if starting fresh)

```bash
ng new kanban-task-flow --routing=true --style=css --standalone
cd kanban-task-flow
```

---

### Step 3: Install Dependencies

```bash
# Angular CDK (Drag & Drop)
npm install @angular/cdk @angular/material

# TailwindCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init

# Chart.js
npm install chart.js

# PDF export (optional)
npm install jspdf jspdf-autotable
```

---

### Step 4: Copy Project Files

Copy all source files from this project into your Angular project's `src/` directory, replacing existing files.

---

### Step 5: Configure Tailwind

Ensure `tailwind.config.js` has:
```js
content: ["./src/**/*.{html,ts}"]
```

Ensure `src/styles.css` starts with:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

### Step 6: Run the Project

```bash
ng serve --open
```

Open: **http://localhost:4200**

---

## 📁 Project Structure

```
src/app/
├── core/
│   ├── models/          # Task, Board, Team, User interfaces
│   └── services/        # All business logic services
├── shared/
│   └── components/      # Notification container
├── layouts/
│   ├── navbar/          # Fixed top navbar
│   └── footer/          # Site footer
└── modules/
    ├── landing/         # Home page with hero, features, CTA
    ├── auth/            # Sign In / Sign Up (LocalStorage)
    ├── dashboard/       # Stats + Chart.js charts
    ├── board/           # Kanban board with CDK DragDrop
    └── teams/           # Team & member management
```

---

## 🎯 Key Features

| Feature | Details |
|---------|---------|
| **Drag & Drop** | Angular CDK DragDrop for tasks and columns |
| **Auth** | LocalStorage-based Sign In / Sign Up |
| **Dashboard** | Pie, Bar, Line charts via Chart.js |
| **Kanban Board** | 5 default columns, add/rename/delete columns |
| **Task System** | Auto-ID (TASK-001), priority, member, PDF attachments |
| **Teams** | Create teams, add/remove members |
| **Notifications** | Toast: green (right), blue (center), red (left) |
| **Dark Mode** | System preference + manual toggle |
| **Search & Filter** | By title, ID, priority, member |
| **Activity Log** | Tracks all actions |
| **Export** | Board data export as JSON |

---

## 🎨 Branding

| Token | Value |
|-------|-------|
| Primary | `#0ea5a4` (teal) |
| Secondary | `#2563eb` (blue) |
| Accent | `#f97316` (orange) |
| Font | Plus Jakarta Sans |

---

## 🛠 Tech Stack

- **Angular 19.2** with Standalone Components & Signals
- **TailwindCSS 3.4** for styling
- **Angular CDK** for drag-and-drop
- **Chart.js 4** for analytics charts
- **LocalStorage** for data persistence (no backend needed)

---

## 📦 Build for Production

```bash
ng build --configuration production
```

Output: `dist/kanban-task-flow/`
