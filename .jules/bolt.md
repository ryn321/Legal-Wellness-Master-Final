## 2026-02-28 - React Three Fiber GPU Optimization
**Learning:** React Three Fiber (R3F) Canvas components continue to run their internal animation loops even when they are not visible in the viewport, which consumes unnecessary GPU resources and impacts battery life/performance of the rest of the application.
**Action:** Use an `IntersectionObserver` to detect when the R3F Canvas is in the viewport and toggle the `frameloop` prop between `'always'` and `'never'`. Additionally, cap the `dpr` (Device Pixel Ratio) to `[1, 2]` to prevent performance degradation on ultra-high-density displays.
