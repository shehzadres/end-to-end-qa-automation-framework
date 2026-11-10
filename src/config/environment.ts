const configuredBaseUrl = process.env.BASE_URL?.trim() || 'https://www.saucedemo.com';

let parsedBaseUrl: URL;

try {
  parsedBaseUrl = new URL(configuredBaseUrl);
} catch {
  throw new Error('BASE_URL must be a valid absolute URL.');
}

if (!['http:', 'https:'].includes(parsedBaseUrl.protocol)) {
  throw new Error('BASE_URL must use HTTP or HTTPS.');
}

export const testEnvironment = {
  baseURL: parsedBaseUrl.toString().replace(/\/$/, '')
};
