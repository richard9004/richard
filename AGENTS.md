# Project instructions

This repository is a React application built with Vite and TypeScript. Extend the existing design system and application patterns instead of creating parallel components, state stores, or styling approaches.

`package.json` is the source of truth for versions: React 19, React Router 8, Vite 8, TypeScript 6, and Tailwind CSS 4. Target those majors (for example, React 19 function components do not need `forwardRef`) and do not bump majors incidentally.

## Start here

- Read the target screen, its components, and styles before editing.
- Reuse installed UI primitives and utilities.
- Keep changes scoped to the requested user flow.
- Preserve user changes, npm, and the existing `package-lock.json`.

## Commands

- `npm install`: install dependencies.
- `npm run dev`: start Vite locally.
- `npm run lint`: run ESLint checks.
- `npm run build`: run TypeScript (`tsc -b`) and create the production bundle with Vite.
- There is no test runner or `test` script configured yet. Do not add one unless the task asks for it.

## Architecture

- `src/App.tsx`: application entry screen. The previous pages, routes, and layouts were removed for a fresh start.
- `src/components/ui/`: reusable interface primitives.
- `src/lib/`: framework-agnostic utilities and clients.
- `src/assets/`: static images and icons.
- `@/` resolves to `src/`.
- `react-router` is installed but currently unused. Reintroduce route composition under `src/routes/` and shared layouts under `src/layouts/` when the new page structure is designed.
- Keep state close to its consumer. Introduce shared state only when unrelated branches genuinely need it.

## Styling

- Tailwind CSS v4 through `@tailwindcss/vite`; theme tokens and CSS variables live in `src/index.css`.
- Use the installed shadcn (`base-nova` style) primitives and the `cn` helper from `src/lib/utils.ts` before adding new styling approaches or dependencies.
- Use `lucide-react` for icons.
- Follow the existing data-fetching and error-handling pattern; do not add an overlapping client library.

## React rules

- Prefer derived values during render over synchronizing redundant state in effects.
- Use effects only to synchronize with external systems, not for ordinary data transformation.
- Keep components focused; extract reusable behavior after a real second use case appears.
- Preserve stable keys, controlled form behavior, and cleanup for subscriptions or timers.

## Interface quality

- Use semantic elements and accessible names for interactive controls.
- Preserve keyboard navigation, visible focus, readable contrast, and reduced-motion preferences.
- Include loading, empty, error, disabled, and success states when the flow can reach them.
- Verify layouts at narrow and wide viewports when UI structure changes.

## Testing and validation

- Test observable user behavior rather than implementation details if a test setup is added.
- Manually exercise changed branches and regressions in the running app.
- Run lint and the production build before finishing.
- Treat console errors, unhandled promises, and broken asset paths as failures.

## Definition of done

- The requested flow works with keyboard, pointer, and touch where relevant.
- Lint passes and the production build succeeds (the build includes TypeScript checks).
- New code follows established components, tokens, and state patterns.
- No unrelated dependencies, lockfiles, or user changes were modified.
- The final handoff states what changed, what was verified, and any remaining risk.
