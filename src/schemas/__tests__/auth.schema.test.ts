import { describe, expect, it } from 'vitest';
import { loginSchema } from '../auth.schema';

describe('loginSchema', () => {
  it('accepts a valid email and a password of at least 6 characters', () => {
    const result = loginSchema.safeParse({ email: 'user@example.com', password: 'secret1' });
    expect(result.success).toBe(true);
  });

  it('rejects an invalid email', () => {
    const result = loginSchema.safeParse({ email: 'not-an-email', password: 'secret1' });
    expect(result.success).toBe(false);
  });

  it('rejects a password shorter than 6 characters', () => {
    const result = loginSchema.safeParse({ email: 'user@example.com', password: '123' });
    expect(result.success).toBe(false);
  });

  it('rejects a missing field', () => {
    const result = loginSchema.safeParse({ email: 'user@example.com' });
    expect(result.success).toBe(false);
  });
});
