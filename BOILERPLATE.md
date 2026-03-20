# Boilerplate Guide

> **Purpose:** This document tells you how to use this boilerplate — what's included, how to customize each module, and how to cleanly remove systems you don't need.

## Quick Start

```bash
pnpm install
pnpm dev              # Start dev server at localhost:5173
pnpm typecheck        # Verify everything compiles
pnpm build            # Production build
```

---

## Feature Modules

Each module below is self-contained. The **Files** column lists everything that belongs to the module. The **Remove** section tells you exactly what to delete if you don't need it.

---

### 1. Layout System

**What it provides:** Responsive sidebar with mobile drawer (swipe gesture support), breadcrumb navigation, right-side properties panel, mobile bottom nav, keyboard shortcuts.

#### Files

| Files |
|-------|
| `src/components/Layout.tsx` |
| `src/components/Sidebar.tsx` |
| `src/components/SidebarNavItem.tsx` |
| `src/components/SidebarSection.tsx` |
| `src/components/BreadcrumbBar.tsx` |
| `src/components/PropertiesPanel.tsx` |
| `src/components/MobileBottomNav.tsx` |
| `src/context/SidebarContext.tsx` |
| `src/context/BreadcrumbContext.tsx` |
| `src/context/PanelContext.tsx` |

#### To Customize

- **Navigation items:** Edit `src/components/Sidebar.tsx` — add/remove `SidebarNavItem` entries
- **Keyboard shortcuts:** Edit `src/hooks/useKeyboardShortcuts.ts`
- **Sidebar width:** Change the `w-60` class in `Sidebar.tsx`
- **Mobile breakpoint:** Edit the `768` threshold in `SidebarContext.tsx`

---

### 2. Theme System

**What it provides:** Dark/light mode with OKLch CSS variables, localStorage persistence, meta theme-color for mobile.

#### Files

| Files |
|-------|
| `src/context/ThemeContext.tsx` |
| `src/index.css` (`:root` and `.dark` blocks) |
| `index.html` (inline theme script) |

#### To Customize

- **Colors:** Edit the OKLch values in `src/index.css` under `:root` and `.dark`
- **Default theme:** Change the default in `index.html` inline script
- **Storage key:** Change `app.theme` in `ThemeContext.tsx`

---

### 3. Command Palette

**What it provides:** Cmd+K searchable command palette using cmdk for navigation and actions.

#### Files

| Files |
|-------|
| `src/components/CommandPalette.tsx` |

#### To Customize

- Add commands by adding `<CommandItem>` entries in `CommandPalette.tsx`

#### To Remove

1. Delete `src/components/CommandPalette.tsx`
2. Remove `<CommandPalette />` from `Layout.tsx`
3. Remove `cmdk` from `package.json`

---

### 4. i18n

**What it provides:** i18next + react-i18next with English and Turkish, browser language detection, localStorage persistence.

#### Files

| Files |
|-------|
| `src/i18n/index.ts` |
| `src/i18n/en.json` |
| `src/i18n/tr.json` |
| `src/components/LanguageSwitcher.tsx` |

#### To Add a Language

1. Copy `en.json` to `{locale}.json`
2. Translate all keys
3. Import and add to `resources` in `src/i18n/index.ts`

#### To Remove i18n

1. Replace all `t('key')` calls with hardcoded strings
2. Delete `src/i18n/` directory and `src/components/LanguageSwitcher.tsx`
3. Remove `i18next`, `react-i18next`, `i18next-browser-languagedetector` from `package.json`
4. Remove `import "./i18n"` from `main.tsx`

---

### 5. Properties Panel

**What it provides:** Toggleable right-side panel for detail views, persisted visibility preference.

#### Files

| Files |
|-------|
| `src/components/PropertiesPanel.tsx` |
| `src/context/PanelContext.tsx` |

#### To Remove

1. Delete both files
2. Remove `PanelProvider` from `main.tsx`
3. Remove panel references from `Layout.tsx`

---

### 6. Toast Notifications

**What it provides:** Toast notification system with auto-expiry and deduplication.

#### Files

| Files |
|-------|
| `src/context/ToastContext.tsx` |
| `src/components/ToastViewport.tsx` |

#### To Replace

Swap with `sonner` or `react-hot-toast` — remove `ToastProvider` from `main.tsx` and add your library's provider.

---

### 7. API Client

**What it provides:** Fetch-based HTTP client with JSON handling and credentials.

#### Files

| Files |
|-------|
| `src/api/client.ts` |
| `src/lib/queryKeys.ts` |

#### To Customize

- **Base URL:** Change the `BASE` constant in `client.ts`
- **Auth:** Add token headers in the `request` function
- **Query keys:** Extend `queryKeys.ts` for your data model

---

## Infrastructure Files (modify with care)

| File | What it encodes |
|------|-----------------|
| `.claude/rules/code-style.md` | TypeScript strict, React patterns, Tailwind |
| `.claude/rules/security.md` | Input validation, secret handling |
| `.claude/rules/i18n.md` | i18next key naming convention |

---

## Stub Files (customize immediately)

| File | What to replace |
|------|-----------------|
| `CLAUDE.md` (root) | Project name, description, value proposition |
| `src/i18n/en.json` | Your app's translation keys |
| `src/components/Sidebar.tsx` | Your navigation items |
| `src/pages/Dashboard.tsx` | Your dashboard widgets |
