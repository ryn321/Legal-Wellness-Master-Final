## 2026-02-17 - Implementing Security Headers and Disabling X-Powered-By
**Vulnerability:** Information Disclosure and Clickjacking.
**Learning:** Default Next.js settings expose the `X-Powered-By: Next.js` header, which can leak stack information to potential attackers. Additionally, lack of security headers like `X-Frame-Options` and `Content-Security-Policy` leaves the application vulnerable to common web-based attacks.
**Prevention:** Always configure `poweredByHeader: false` in `next.config.ts` and implement a robust set of security headers, including `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Strict-Transport-Security`, and a tailored `Content-Security-Policy`.
