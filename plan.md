# Implementation Plan (`plan.md`)

## 1. Tech Stack
- **Framework**: React 18 (Vite)
- **State Management**: React Context + `useReducer` (clean, zero-dependency, predictable state updates)
- **Styling**: Modular CSS (`src/styles/index.css`) with CSS variables, responsive Grid/Flexbox, and accessible contrast
- **Icons / UI**: Lightweight inline SVGs for crisp, dependency-free icons

## 2. Folder Structure
```text
├── AGENTS.md
├── plan.md
├── README.md
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── products.js          # Sample product catalog
    ├── context/
    │   └── CartContext.jsx      # Cart state, reducer, totalQuantity, totalPrice
    ├── hooks/
    │   ├── useDebounce.js       # Debounced search query hook
    │   └── useToast.js          # Toast notification queue hook
    ├── components/
    │   ├── Header.jsx           # App title, search bar, cart badge (total quantity)
    │   ├── SearchBar.jsx        # Product search input with clear button
    │   ├── ProductList.jsx      # Responsive product grid + empty state
    │   ├── ProductCard.jsx      # Product info + Add to Cart action
    │   ├── CartDrawer.jsx       # Shopping cart panel, quantity controls, checkout
    │   ├── ConfirmDialog.jsx    # Accessible modal for remove item & checkout
    │   └── ToastContainer.jsx   # Notification banner when adding items
    └── styles/
        └── index.css            # Global variables, layout, responsive styles
```

## 3. Feature & Bug-Fix Checklist
1. **Dialog Window (Checkout & Remove Item)**:
   - `ConfirmDialog` component with backdrop, keyboard `Escape` support, and clear Confirm/Cancel actions.
   - Triggered when clicking "Checkout" or "Remove" (or decrementing quantity to 0).
2. **Add-to-Cart Notifications**:
   - `useToast` + `ToastContainer` displaying a non-blocking toast whenever an item is added.
3. **Total Quantity Counter**:
   - Derived in `CartContext` via `items.reduce((sum, item) => sum + item.quantity, 0)` and displayed in `Header` and `CartDrawer`.
4. **Search Box**:
   - `SearchBar` + `useDebounce` filtering products by name or category in real time.
5. **Fix Quantity Update by Multiples**:
   - Replace broken/overwrite quantity logic with immutable reducer actions (`UPDATE_QUANTITY`, `ADD_ITEM`) supporting arbitrary positive integer deltas (`+1`, `-1`, `+5`, or direct numeric input).

## 4. Milestones
1. Create `plan.md` and `AGENTS.md`.
2. Scaffold Vite + React project configuration (`package.json`, `vite.config.js`, `index.html`).
3. Implement `CartContext`, `useDebounce`, `useToast`, and `products.js`.
4. Build UI components (`Header`, `SearchBar`, `ProductList`, `ProductCard`, `CartDrawer`, `ConfirmDialog`, `ToastContainer`).
5. Add responsive CSS and write `README.md`.
