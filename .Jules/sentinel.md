## 2025-05-15 - Strict CSP with Google Maps Integration
**Vulnerability:** Missing security headers (CSP, HSTS, X-Frame-Options) and potential sensitive data exposure via `server.log`.
**Learning:** Implementing a strict `default-src 'self'` CSP breaks third-party integrations like Google Maps unless specifically whitelisted. Google Maps requires whitelisting across multiple directives: `frame-src` for the map iframe, and potentially `script-src` or `img-src` depending on the integration method.
**Prevention:** Always verify third-party widgets (maps, chats, analytics) after hardening CSP. Use a production-like build (`pnpm build && pnpm start`) to verify headers, as development servers often omit or modify them.
