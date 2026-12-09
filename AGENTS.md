# Agent Instructions (`AGENTS.md`)

## Architecture & Code Standards
- Use **React functional components** with modern hooks (`useState`, `useReducer`, `useContext`, `useMemo`, `useEffect`).
- Keep business logic out of presentational components:
  - Cart state & calculations belong in `src/context/CartContext.jsx`.
  - Reusable UI/logic helpers belong in `src/hooks/`.
- Never mutate state directly; always return new objects/arrays in reducers.
- Keep components small, single-purpose, and readable.

## Feature & Bug-Prevention Rules
- **Quantity Updates**: `UPDATE_QUANTITY` must accept any valid positive integer or delta (multiples like `+1`, `+5`, `-1`, or direct input) and clamp/validate properly. If quantity reaches `0`, prompt via `ConfirmDialog` before removing.
- **Dialogs**: Both item removal and checkout must go through `ConfirmDialog`—never use `window.confirm()` or `window.alert()`.
- **Notifications**: Every "Add to Cart" action must trigger a toast notification via `useToast`.
- **Search**: Filter products case-insensitively by `name` and `category`.

## Styling Rules
- Use semantic class names in `src/styles/index.css` with CSS custom properties (`--color-*`, `--radius-*`, `--shadow-*`).
- Ensure responsive behavior for mobile (`< 768px`) and desktop (`>= 768px`).
