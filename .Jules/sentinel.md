## 2026-02-24 - Security Hardening with Headers and Form Validation
**Vulnerability:** Missing security headers (CSP, HSTS, etc.) and lack of client-side input length limits.
**Learning:** Next.js applications require 'unsafe-inline' in CSP for hydration and Tailwind CSS, but should still restrict frame-src to known external providers like Google Maps.
**Prevention:** Always implement a baseline of security headers in next.config.ts and enforce maxLength on all user-facing inputs to prevent basic resource exhaustion.
