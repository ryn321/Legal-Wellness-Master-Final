## 2025-03-01 - React Three Fiber GPU Optimization
**Learning:** For R3F components like the Hero section, GPU usage remains high even when the component is scrolled out of view unless the `frameloop` prop is explicitly managed. Additionally, high-DPI screens can cause performance degradation if `dpr` is not capped.
**Action:** Always implement an `IntersectionObserver` to toggle `frameloop` between `'always'` and `'never'` based on visibility, and cap `dpr` to `[1, 2]` on the `Canvas` component.
