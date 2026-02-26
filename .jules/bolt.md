## 2026-02-26 - Optimize ThreeHero rendering with visibility tracking and DPR capping
**Learning:** React Three Fiber (R3F) components by default run their frame loop continuously even when off-screen. Using a native `IntersectionObserver` to toggle the `frameloop` prop between 'always' and 'never' significantly reduces GPU/CPU idle usage without impacting initial paint.
**Action:** Always implement visibility-based rendering for hero backgrounds or background 3D elements that the user will scroll past.

## 2026-02-26 - Cap Device Pixel Ratio (DPR)
**Learning:** High-density displays (e.g. 3x retina) can drastically increase the number of fragments processed by the GPU in 3D scenes, leading to performance drops. Capping `dpr` to `[1, 2]` maintains visual quality while ensuring stable frame rates across devices.
**Action:** Set `dpr={[1, 2]}` on all R3F `Canvas` components unless ultra-high precision is required.
