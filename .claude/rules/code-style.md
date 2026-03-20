# Code Style

## TypeScript
- **Strict mode always.** No `any`, no `@ts-ignore`.
- Prefer `interface` over `type` for object shapes.
- Use `unknown` instead of `any`. Narrow with type guards.

## React
- Functional components only.
- Push state down — lift only when two+ siblings need it.
- `useMemo`/`useCallback` only when profiling shows need.
- Keep components focused — one responsibility per file.

## Imports
- Use `@/` path alias for all project imports.
- Group: external → `@/` → relative. Blank line between groups.

## Styling
- Tailwind CSS 4 utility classes. No inline `style={}` unless dynamic values.
- Use `cn()` from `@/lib/utils` for conditional classes.
- shadcn/ui components for all standard UI elements.
- Dark mode via `.dark` class on html element.
