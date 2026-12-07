import { randomBytes } from "node:crypto";

const CODE_ALPHABET =
  "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
const CODE_LENGTH = 6;

const globalForStore = globalThis as unknown as {
  __urlShortenerStore?: Map<string, string>;
};

const urlStore: Map<string, string> =
  globalForStore.__urlShortenerStore ?? new Map<string, string>();

if (!globalForStore.__urlShortenerStore) {
  globalForStore.__urlShortenerStore = urlStore;
}

/**
 * Generates a random 6-character alphanumeric short code.
 */
function generateCode(): string {
  const bytes = randomBytes(CODE_LENGTH);
  let code = "";
  for (let i = 0; i < CODE_LENGTH; i++) {
    code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return code;
}

/**
 * Stores a long URL and returns its unique short code.
 */
export function saveShortUrl(originalUrl: string): string {
  let code = generateCode();
  while (urlStore.has(code)) {
    code = generateCode();
  }
  urlStore.set(code, originalUrl);
  return code;
}

/**
 * Retrieves the original URL for a given short code, or undefined if not found.
 */
export function getOriginalUrl(code: string): string | undefined {
  return urlStore.get(code);
}
