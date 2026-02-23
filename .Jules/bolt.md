## 2025-05-15 - R3F Frameloop Optimization
**Learning:** React Three Fiber (R3F) components by default render continuously even when they are not visible on the screen, causing unnecessary GPU usage and battery drain. Using an `IntersectionObserver` to toggle the `Canvas` `frameloop` between `"always"` and `"never"` allows the GPU to idle when the component is out of view.
**Action:** Always implement visibility-based `frameloop` management for heavy R3F components like hero backgrounds.
