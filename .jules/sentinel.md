## 2026-03-02 - Missing Security Headers in Next.js Configuration
**Vulnerability:** Next.js `next.config.ts` was missing critical security headers including CSP, HSTS, and X-Frame-Options, leaving the application vulnerable to XSS, Clickjacking, and Protocol Downgrade attacks.
**Learning:** Even with modern frameworks like Next.js, default configurations may lack comprehensive security headers. Always verify against established security benchmarks.
**Prevention:** Implement a standard suite of security headers in `next.config.ts` during initial project setup and periodically audit with tools like `securityheaders.com` or manual inspection.
