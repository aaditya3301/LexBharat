import { createHash, timingSafeEqual } from 'node:crypto';

const digest = (value: string) => createHash('sha256').update(value).digest();

export function allowsPrivateApi(request: Request, diagnostic = false): boolean {
  const development = process.env.NODE_ENV === 'development';
  if (diagnostic && !development) return false;

  const expected = process.env.LEXBHARAT_API_TOKEN?.trim();
  const auth = request.headers.get('authorization') ?? '';
  if (expected && expected.length >= 32 && auth.startsWith('Bearer ')) {
    if (timingSafeEqual(digest(auth.slice(7)), digest(expected))) return true;
  }

  // An explicit, local-only demo is for synthetic documents, never real data.
  return !diagnostic && development && process.env.LEXBHARAT_LOCAL_DEMO === 'true';
}
