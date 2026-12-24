/**
 * Zero-database URL fragment serializer/deserializer for sharing HTML/CSS/JS snippets.
 * Uses URL-safe Base64 inside window.location.hash so nothing is sent to a server.
 */
export function encodeStateToHash(state) {
  const bytes = new TextEncoder().encode(JSON.stringify(state));
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return '#s=' + b64;
}

export function decodeStateFromHash(hash = window.location.hash) {
  if (!hash || !hash.startsWith('#s=')) return null;
  try {
    const raw = hash.slice(3).replace(/-/g, '+').replace(/_/g, '/');
    const padded = raw + '='.repeat((4 - (raw.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return null;
  }
}
