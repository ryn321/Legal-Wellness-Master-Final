## 2025-05-14 - Standardizing Form Feedback and Accessibility
**Learning:** Standardizing form feedback states ('idle', 'submitting', 'success') and ensuring explicit accessibility associations (label `htmlFor` -> input `id`) significantly improves perceived responsiveness and screen reader compatibility. Using `AnimatePresence` for success states provides a smooth UX transition.
**Action:** Always implement status-based feedback for forms and verify label associations early in the development cycle. Wrap success messages in `role="status"` for a11y.

## 2025-05-14 - R3F Type Safety and Linting
**Learning:** When resolving ESLint errors in React Three Fiber components, avoid `any` by using explicit Three.js types (e.g., `useRef<THREE.Points>(null)`) and `Record<string, unknown>` for props. Replace `@ts-ignore` with `@ts-expect-error` to maintain better long-term code health.
**Action:** Use proper types for Three.js refs and objects to avoid linting issues and improve developer experience.

## 2025-05-15 - Implementing Active Route Indicators
**Learning:** For navigation components, using `usePathname` with a combination of exact matching for the root ('/') and `startsWith` for nested paths ensures that parent categories remain highlighted while browsing sub-pages. This provides consistent visual context for the user's location in the site hierarchy.
**Action:** Use `pathname === href || (href !== '/' && pathname?.startsWith(href + '/'))` logic to prevent highlighting 'Home' on every page while maintaining category highlights for deep links.
