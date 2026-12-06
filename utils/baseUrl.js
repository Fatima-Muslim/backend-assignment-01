/**
 * Resolves the public base URL dynamically from incoming request headers,
 * falling back to BASE_URL env var or localhost.
 */
export function resolveBaseUrl(req) {
  if (req) {
    const forwardedProto = req.get('x-forwarded-proto');
    const protocol = forwardedProto ? forwardedProto.split(',')[0].trim() : req.protocol || 'http';
    const forwardedHost = req.get('x-forwarded-host');
    const host = forwardedHost ? forwardedHost.split(',')[0].trim() : req.get('host');

    if (host) {
      return `${protocol}://${host}`;
    }
  }

  if (process.env.BASE_URL) {
    return process.env.BASE_URL.replace(/\/+$/, '');
  }

  return 'http://localhost:3000';
}
