## 2025-05-15 - [Security Headers Enhancement]
**Vulnerability:** Absence of essential security headers (CSP, X-Frame-Options, HSTS, etc.) and leakage of technology stack via `X-Powered-By` header.
**Learning:** Default Next.js configurations often lack a comprehensive security header suite, relying on developers to explicitly define them for defense in depth.
**Prevention:** Always implement a restrictive Content Security Policy (CSP) and other security-focused headers in `next.config.ts` to mitigate XSS, clickjacking, and other common web vulnerabilities. Disable `poweredByHeader` to reduce information leakage.
