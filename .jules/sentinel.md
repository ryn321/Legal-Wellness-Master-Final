# Sentinel Security Journal

## 2025-05-14 - Missing Security Headers and Log Exposure
**Vulnerability:** The application was missing critical security headers (CSP, HSTS, X-Frame-Options) and `server.log` was not excluded from version control.
**Learning:** Next.js applications require explicit configuration in `next.config.ts` to implement defense-in-depth headers. Missing `server.log` in `.gitignore` can lead to accidental exposure of internal server details.
**Prevention:** Always include a comprehensive security header suite in `next.config.ts` and ensure sensitive log files are ignored in `.gitignore`.
