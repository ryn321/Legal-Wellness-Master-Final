## 2026-03-02 - Optimize R3F Canvas Visibility and DPR
**Learning:** Continuous rendering in React Three Fiber (R3F) even when off-screen consumes unnecessary GPU/CPU resources. Additionally, uncapped Device Pixel Ratio (DPR) on high-density displays leads to performance degradation without significant visual gains.
**Action:** Use `IntersectionObserver` to toggle the `Canvas` `frameloop` between `'always'` and `'never'` based on visibility, and cap `dpr` to `[1, 2]` to ensure optimal performance across devices.
