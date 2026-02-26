## 2026-02-15 - Security Header Enhancement & Verification
**Vulnerability:** Lack of security headers (HSTS, CSP, X-Frame-Options) and exposure of server technology via `X-Powered-By`.
**Learning:** When implementing a Content Security Policy (CSP), it's crucial to verify the use of third-party domains in the application. Hardcoding domains like `maps.google.com` is necessary if frames are used, but should be strictly limited to the domains actually in use to maintain the principle of least privilege.
**Prevention:** Regularly audit `next.config.ts` for missing security headers and ensure CSP rules are kept up-to-date with application features.
