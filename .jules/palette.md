## 2025-05-14 - Active Route Indicators and Mobile Accessibility

**Learning:** In Next.js applications, providing clear visual feedback for the active route (using `usePathname`) significantly improves navigation clarity. Additionally, mobile menus should be treated as modal dialogs by using `role="dialog"` and `aria-modal="true"` to ensure screen readers correctly interpret the overlay state.

**Action:** Always implement active state styling for navigation links and ensure mobile overlays have appropriate ARIA roles and modal attributes.
