# SafeSpace Code Tutorial (React + Tailwind)

This guide explains the current project in detail so you can confidently make changes when asked.

## 1) Big Picture Architecture

The app is a React single-page app using:

- React components and hooks (`useState`, `useEffect`)
- React Router for page routes
- Tailwind utility classes for styling
- Mock data/services for MVP behavior

Core flow:

1. Home page (`/`) shows landing sections.
2. Clicking `enter safespace` opens a modal.
3. Modal options route to:
   - `/vent` for Vent Space
   - `/counsellor` for Counsellor Space
4. Unknown routes go to a 404 page.

---

## 2) File-by-File Breakdown

### App startup and routing

### `src/main.jsx`

- Wraps the app in `BrowserRouter` so routes work.
- Renders `<App />` in `#root`.

### `src/App.jsx`

- Global shell for routing + top-level behavior.
- Always renders decorative background and navbar.
- Defines all route elements in `<Routes>`.
- Handles entry modal open/close state.
- Uses `useEffect` to:
  - close modal when leaving home route
  - support hash-scroll on home (`/#about`, `/#contact`)

Important functions in this file:

- `goToVentSpace()` -> navigates to `/vent`
- `goToCounsellorSpace()` -> navigates to `/counsellor`
- `goBackHome()` -> navigates to `/`

### Shared visual/layout components

### `src/components/Navbar.jsx`

- Capsule nav UI.
- Uses `Link` from router, not plain anchors.
- `to="/#about"` and `to="/#contact"` work with hash-scrolling logic in `App.jsx`.

### `src/components/BackgroundDecor.jsx`

- Decorative blurred circles behind the UI.
- This is visual-only background atmosphere.

### Home route sections

- `HeroSection.jsx`
- `AboutSection.jsx`
- `ContactSection.jsx`
- `Footer.jsx`

`HeroSection` receives a prop:

- `onEnterSafespace` called when button is clicked.

### Entry flow modal

### `src/components/EntryChoiceModal.jsx`

- Controlled by `isOpen` prop.
- Returns `null` when closed.
- Calls callbacks passed from `App.jsx`:
  - `onJoinVentSpace`
  - `onConnectCounsellor`
  - `onClose`

### Mock feature pages

### `src/components/VentSpace.jsx`

- Local state for vent input and vent feed.
- Uses helper values from `src/mock/mockData.js`.
- Includes:
  - character counter
  - max length validation
  - anonymous post success toast
  - crisis keyword prompt
  - back-home action

### `src/components/CounsellorSpace.jsx`

- Session state machine via `sessionState`:
  - `idle` -> `searching` -> `connected` -> `ended`
- Supports mock chat send and mock counsellor reply.
- Includes:
  - crisis keyword prompt
  - end session action
  - post-session rating
  - back-home action

### `src/components/NotFoundPage.jsx`

- Fallback route (`*`) target.

### Component barrel file

### `src/components/index.js`

- Re-exports all components.
- Keeps imports in `App.jsx` clean and centralized.

### Mock data helpers

### `src/mock/mockData.js`

- Contains constants and helper functions:
  - `INITIAL_VENTS`
  - `VENT_MAX_LENGTH`
  - `CRISIS_KEYWORDS`
  - `hasCrisisKeywords(text)`
  - other text constants

This keeps UI components focused on rendering/interaction while shared logic lives in one place.

### Tailwind setup

### `tailwind.config.js`

- Scans `index.html` and all source files for class names.

### `src/index.css`

- Imports Google Fonts.
- Includes:
  - `@tailwind base;`
  - `@tailwind components;`
  - `@tailwind utilities;`

---

## 3) React Concepts Used Here

## Props

Props pass behavior/data from parent to child.
Examples:

- `HeroSection({ onEnterSafespace })`
- `VentSpace({ onBackHome })`

## State (`useState`)

State stores changing UI values.
Examples:

- Modal open/close state in `App.jsx`
- Vent input text in `VentSpace.jsx`
- Counsellor session state in `CounsellorSpace.jsx`

## Side effects (`useEffect`)

Used in `App.jsx` to respond to route/hash changes.

## Conditional rendering

Pattern used everywhere:

- `if (!isOpen) return null`
- `sessionState === 'connected' ? ... : null`

## Routing

`react-router-dom` pieces used:

- `BrowserRouter` in `main.jsx`
- `Routes` and `Route` in `App.jsx`
- `Link` in `Navbar.jsx`
- `useNavigate` for programmatic navigation
- `useLocation` for path/hash awareness

---

## 4) Tailwind Explained for This Project

Tailwind is utility-first CSS. You style directly in `className`.

### Common class categories you use often

Color:

- `bg-*` background
- `text-*` text color
- `border-*` border color

Spacing:

- `p-*`, `px-*`, `py-*` padding
- `m-*`, `mt-*`, `mb-*` margin
- `gap-*` spacing between flex/grid children

Layout:

- `flex`, `grid`
- `items-*`, `justify-*`
- `w-*`, `h-*`, `max-w-*`

Shape:

- `rounded-*`
- `border`, `border-2`, etc.

Effects:

- `shadow-*`, `backdrop-blur`
- `transition`, `duration-*`

State variants:

- `hover:*`
- `focus:*`
- `disabled:*`
- `md:*` responsive breakpoint override

### Example decode (hero button)

Class snippet:

- `bg-black` black background
- `text-white` white text
- `border-4 border-black` thick black border
- `hover:bg-transparent` clear background on hover
- `hover:text-black` black text on hover
- `md:text-2xl` larger text on medium+ screens

---

## 5) Change Recipes (Most Requested)

## A) Change a button color

1. Find button in component file.
2. Edit these classes:
   - `bg-*`
   - `text-*`
   - `border-*`
   - `hover:bg-*`, `hover:text-*`

Example mapping:

- `bg-black` -> `bg-sky-600`
- `border-black` -> `border-sky-700`
- `hover:bg-transparent` -> `hover:bg-sky-700`

## B) Change whole page background

1. In `src/App.jsx`, change main wrapper `bg-*` class.
2. In `src/components/BackgroundDecor.jsx`, update decorative blob colors.
3. Validate text contrast classes (`text-zinc-*`) in cards/sections.

## C) Change navbar style

Edit `src/components/Navbar.jsx`.
Start with:

- container: capsule background/border/shadow
- link pills: active/passive colors

## D) Add a new route page

1. Create component in `src/components/NewPage.jsx`.
2. Export in `src/components/index.js`.
3. Add route in `src/App.jsx`:
   - `<Route path="/new" element={<NewPage />} />`
4. Add a `Link` somewhere to `to="/new"`.

## E) Add new mock data values

1. Add constants/functions in `src/mock/mockData.js`.
2. Import into component.
3. Replace hardcoded strings with imported values.

## F) Add a new state block in React

Pattern:

1. Create state: `const [value, setValue] = useState(initialValue)`
2. Update state in event handlers.
3. Render based on state.

---

## 6) How to Safely Edit Without Breaking Things

Recommended workflow:

1. Make one focused change at a time.
2. Save file and check UI quickly.
3. Run build:

```bash
npm run build
```

4. If broken, inspect first error line in terminal.
5. Revert only the tiny last change if needed.

Useful checks:

- typo in class names usually does not crash, just style not applied
- typo in component import/export can crash build
- missing route import causes compile errors

---

## 7) Common Mistakes and Fixes

## Mistake: modal does not open

- Check `HeroSection` button calls `onEnterSafespace`.
- Check `App.jsx` passes prop correctly.

## Mistake: route does not navigate

- Ensure app is wrapped by `BrowserRouter` in `main.jsx`.
- Confirm path exists in `Routes`.

## Mistake: Tailwind style not showing

- Check class spelling.
- Confirm class exists in files matched by `tailwind.config.js` content globs.
- Restart dev server if needed.

## Mistake: nav hash links do not scroll

- Ensure target sections have matching ids (`about`, `contact`).
- Ensure hash-scroll logic in `App.jsx` remains intact.

---

## 8) Suggested Next Step Toward Real MVP

Current app is a strong mock MVP. For production:

1. Replace local state with backend persistence.
2. Add auth/session identity.
3. Add real chat transport.
4. Add moderation and safety escalation services.
5. Add analytics and error monitoring.

---

## 9) Quick Glossary

- Component: reusable UI function.
- Prop: input passed into a component.
- State: data owned by a component that changes over time.
- Route: URL path mapped to a page component.
- Utility class: small Tailwind class that applies one CSS rule.
- Mock: fake/local behavior before real backend integration.

---

If you want, next create a second file called `docs/CHANGE_PLAYBOOK.md` with copy-paste snippets for the top 20 most common UI changes (button, cards, colors, spacing, typography, routes, forms, modals).
