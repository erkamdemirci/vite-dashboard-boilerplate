# Vite Dashboard Boilerplate

A production-ready dashboard boilerplate built with **Vite 6 + React 19 + Tailwind CSS 4 + shadcn/ui**.

Features a responsive sidebar with mobile drawer, dark/light theme, command palette (Cmd+K), breadcrumb navigation, properties panel, i18n (EN/TR), and keyboard shortcuts — all ready to customize.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Build | Vite 6, TypeScript 5 |
| UI | React 19, Tailwind CSS 4, shadcn/ui (new-york) |
| Routing | React Router DOM 7 |
| State | TanStack React Query 5, React Context |
| i18n | i18next + react-i18next |
| Icons | Lucide React |
| Commands | cmdk |
| Drag & Drop | dnd-kit |

## Quick Start

```bash
# Clone
git clone https://github.com/erkamdemirci/vite-dashboard-boilerplate.git
cd vite-dashboard-boilerplate

# Install
pnpm install

# Dev
pnpm dev        # http://localhost:5173

# Build
pnpm build      # Type check + production build
pnpm preview    # Preview production build
```

## What's Included

### Layout System
- Responsive sidebar with mobile drawer (swipe gesture)
- Breadcrumb navigation with document.title sync
- Right-side properties panel (toggleable)
- Mobile bottom navigation (auto-hide on scroll)
- Command palette (Cmd+K)
- Keyboard shortcuts

### Theme
- Dark/light mode with OKLch CSS variables
- Persisted to localStorage
- Custom dark scrollbars

### Pages
- Dashboard (metric cards, activity feed, chart placeholder)
- Analytics, Projects, Tasks, Users (sample pages)
- Settings (appearance, language, notifications)
- 404 Not Found

### 21 shadcn/ui Components
avatar, badge, breadcrumb, button, card, checkbox, collapsible, command, dialog, dropdown-menu, input, label, popover, scroll-area, select, separator, sheet, skeleton, tabs, textarea, tooltip

## Project Structure

```
src/
├── api/            # Generic fetch client
├── components/     # Layout, Sidebar, UI primitives
│   └── ui/         # shadcn/ui components (21)
├── context/        # Theme, Sidebar, Breadcrumb, Panel, Toast, Dialog
├── hooks/          # Keyboard shortcuts
├── i18n/           # en.json, tr.json
├── lib/            # Utils (cn), router, query keys
├── pages/          # Dashboard, Analytics, Projects, Tasks, Users, Settings
├── App.tsx         # Route definitions
├── main.tsx        # Provider tree + entry point
└── index.css       # Tailwind theme (OKLch variables)
```

## Customization

See **[BOILERPLATE.md](./BOILERPLATE.md)** for detailed instructions on customizing or removing each feature module.

## License

MIT
