import { describe, expect, it } from 'vitest';
import { isPublicIp, validatePublicUrl } from './url';

describe('URL safety', () => {
  it('rejects loopback, private, link-local, and mapped addresses', () => {
    for (const ip of ['127.0.0.1', '10.1.2.3', '172.16.0.1', '192.168.1.1', '169.254.1.1', '::1', '::ffff:127.0.0.1']) expect(isPublicIp(ip)).toBe(false);
  });
  it('accepts public addresses', () => {
    expect(isPublicIp('8.8.8.8')).toBe(true);
    expect(isPublicIp('2606:4700:4700::1111')).toBe(true);
  });
  it('blocks local hosts and credentialed URLs', async () => {
    await expect(validatePublicUrl('http://localhost/test')).rejects.toThrow();
    await expect(validatePublicUrl('https://user:pass@8.8.8.8/')).rejects.toThrow();
  });
});
