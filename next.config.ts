import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable the 'X-Powered-By' header to hide the technology stack from potential attackers.
  poweredByHeader: false,

  async headers() {
    return [
      {
        // Apply these security headers to all routes in the application.
        source: '/(.*)',
        headers: [
          {
            // Content Security Policy (CSP): Restricts where resources can be loaded from.
            // - default-src 'self': Only allow content from our own domain by default.
            // - script-src 'self' 'unsafe-inline': Allow scripts from our domain and inline scripts (needed for Next.js).
            // - style-src 'self' 'unsafe-inline': Allow styles from our domain and inline styles (needed for Tailwind/Next.js).
            // - img-src 'self' data:: Allow images from our domain and base64 data URIs.
            // - font-src 'self': Only allow fonts from our domain.
            // - frame-src 'self' https://www.google.com https://maps.google.com: Allow iframe embedding for self and Google Maps.
            // - object-src 'none': Disable plugins like Flash.
            // - base-uri 'self': Restrict the <base> tag to our own domain.
            // - form-action 'self': Restrict form submissions to our own domain.
            // - frame-ancestors 'none': Prevent other sites from embedding our site in an iframe (clickjacking protection).
            // - upgrade-insecure-requests: Instruct browsers to upgrade HTTP requests to HTTPS.
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; frame-src 'self' https://www.google.com https://maps.google.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests;",
          },
          {
            // X-Frame-Options: Prevents the site from being embedded in frames on other sites to protect against clickjacking.
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            // X-Content-Type-Options: Prevents the browser from 'sniffing' the MIME type, forcing it to stick to the declared one.
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            // Referrer-Policy: Controls how much referrer information is passed when navigating from our site.
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
          {
            // Strict-Transport-Security (HSTS): Forces the browser to always use HTTPS for a given duration.
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
