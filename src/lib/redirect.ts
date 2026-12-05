// src/lib/redirect.ts

/**
 * Returns a safe same-origin path suitable for `navigate()` / `window.location`.
 *
 * Rejects:
 *  - Absolute URLs (http://, https://)
 *  - Protocol-relative URLs (//evil.com)
 *  - Backslash variants (\\evil.com — normalized to // by some browsers)
 *  - Non-path schemes (javascript:, data:, vbscript:)
 *  - Non-string values (null, undefined, objects)
 *
 * Accepts:
 *  - "/"                   → "/"
 *  - "/orders"             → "/orders"
 *  - "/orders/42?x=1"      → unchanged
 *  - "/#about"             → unchanged
 *
 * Anything else → fallback (default "/").
 */
export function safeRedirect(target: unknown, fallback = '/'): string {
  if (typeof target !== 'string') return fallback;

  const trimmed = target.trim();
  if (!trimmed) return fallback;

  // Must start with a single forward slash.
  if (!trimmed.startsWith('/')) return fallback;

  // Reject protocol-relative ("//evil.com") and backslash variants.
  if (trimmed.startsWith('//')) return fallback;
  if (trimmed.startsWith('/\\') || trimmed.startsWith('\\/')) return fallback;

  // Explicitly reject dangerous schemes in case any bypass the leading-slash
  // check (defense in depth — e.g. "/javascript:alert(1)" is already blocked
  // by the leading-slash rule, but this guards future regressions).
  if (/^\/\s*(javascript|data|vbscript):/i.test(trimmed)) return fallback;

  // Block control characters / newlines that could smuggle headers.
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) return fallback;

  return trimmed;
}