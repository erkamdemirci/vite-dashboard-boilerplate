# Vite Dashboard Boilerplate — Claude Code Instructions

## Project Overview

A production-ready dashboard boilerplate built with Vite + React 19 + Tailwind CSS 4 + shadcn/ui.

**Core Value Proposition:** [Describe your product's value proposition here.]

| Feature         | Technology                                                |
| --------------- | --------------------------------------------------------- |
| **Framework**   | Vite 6, React 19, TypeScript 5                            |
| **Styling**     | Tailwind CSS 4, shadcn/ui (new-york), Lucide icons        |
| **Routing**     | React Router DOM 7                                        |
| **State**       | TanStack React Query 5, React Context                     |
| **i18n**        | i18next + react-i18next (EN + TR)                         |
| **Commands**    | cmdk (Cmd+K palette)                                      |
| **Drag & Drop** | dnd-kit                                                   |

## Commands

```bash
pnpm install          # Install dependencies
pnpm dev              # Start dev server (localhost:5173)
pnpm build            # Type check + production build
pnpm preview          # Preview production build
pnpm typecheck        # TypeScript type checking
```

## Development Rules

All coding rules auto-load from `.claude/rules/`:

- **Code style:** `.claude/rules/code-style.md`
- **Security:** `.claude/rules/security.md`
- **i18n:** `.claude/rules/i18n.md`

## What's Included

### Layout System
- Responsive sidebar with mobile drawer (swipe gesture)
- Breadcrumb navigation with document.title sync
- Right-side properties panel (toggleable)
- Mobile bottom navigation (auto-hide on scroll)
- Command palette (Cmd+K)
- Keyboard shortcuts (Cmd+Shift+S toggle sidebar, Cmd+Shift+P toggle panel)

### Theme System
- Dark/light mode with CSS variables (OKLch color space)
- Persisted to localStorage
- Meta theme-color for mobile browsers
- Custom dark scrollbars

### i18n
- English + Turkish translations
- Browser language auto-detection
- localStorage persistence

### Generic Pages
- Dashboard (metric cards, chart placeholders)
- Analytics, Projects, Tasks, Users (sample pages)
- Settings (appearance, language, account)
- 404 Not Found

### shadcn/ui Components (21)
avatar, badge, breadcrumb, button, card, checkbox, collapsible, command, dialog, dropdown-menu, input, label, popover, scroll-area, select, separator, sheet, skeleton, tabs, textarea, tooltip

## Documentation

- **Feature modules & customization:** `BOILERPLATE.md`
- **Skills index:** `.claude/CLAUDE.md`
- **Coding rules:** `.claude/rules/` (auto-scoped by path)
