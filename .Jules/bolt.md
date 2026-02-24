## 2026-02-24 - Optimizing Three.js Backgrounds
**Learning:** Background R3F components often render at high DPI and continue to consume GPU resources even when scrolled out of view, which is unnecessary for decorative elements.
**Action:** Use `IntersectionObserver` to toggle `frameloop` between 'always' and 'never', and cap `dpr` to `[1, 2]` on the `Canvas` component to optimize resource usage.
