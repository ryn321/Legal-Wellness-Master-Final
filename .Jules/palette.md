## 2025-05-14 - Standardizing Form Feedback and Accessibility
**Learning:** Standardizing form feedback states ('idle', 'submitting', 'success') and ensuring explicit accessibility associations (label `htmlFor` -> input `id`) significantly improves perceived responsiveness and screen reader compatibility. Using `AnimatePresence` for success states provides a smooth UX transition.
**Action:** Always implement status-based feedback for forms and verify label associations early in the development cycle. Wrap success messages in `role="status"` for a11y.

## 2025-05-14 - R3F Type Safety and Linting
**Learning:** When resolving ESLint errors in React Three Fiber components, avoid `any` by using explicit Three.js types (e.g., `useRef<THREE.Points>(null)`) and `Record<string, unknown>` for props. Replace `@ts-ignore` with `@ts-expect-error` to maintain better long-term code health.
**Action:** Use proper types for Three.js refs and objects to avoid linting issues and improve developer experience.

## 2025-05-14 - Skip to Content Implementation Pattern
**Learning:** For 'Skip to content' links to be effective and non-disruptive in this Next.js layout, they must be the first focusable element in `<body>`. To ensure focus moves correctly to the main content area in all browsers, the target `<main>` should have `id="main-content"` and `tabIndex={-1}`. Applying `outline-none` to the `<main>` when focused via this link prevents a visually distracting box around the entire page content.
**Action:** Implement 'Skip to content' links using this pattern to improve keyboard accessibility without affecting visual design for mouse users.
