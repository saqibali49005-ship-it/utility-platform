const DEFAULT_BASE_URL = 'http://127.0.0.1:4173';

export function getBaseUrl(env = process.env) {
  const configured = typeof env.BASE_URL === 'string' && env.BASE_URL.trim()
    ? env.BASE_URL.trim()
    : DEFAULT_BASE_URL;

  let parsed;
  try {
    parsed = new URL(configured);
  } catch {
    throw new Error('BASE_URL must be an absolute HTTP(S) URL: ' + configured);
  }

  if (!['http:', 'https:'].includes(parsed.protocol)) {
    throw new Error('BASE_URL must use HTTP or HTTPS: ' + configured);
  }
  if (parsed.username || parsed.password) {
    throw new Error('BASE_URL must not contain credentials');
  }

  return configured.replace(/\/+$/, '');
}
