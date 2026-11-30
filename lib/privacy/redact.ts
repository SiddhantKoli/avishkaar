const cardPattern = /\b(?:\d[ -]*?){13,19}\b/g;
const pinPattern = /\b(?:UPI\s*PIN|MPIN|ATM\s*PIN|password|passcode)\s*[:=\-]?\s*\S+/gi;
const otpPattern = /\b(?:OTP|one.time password|verification code)\s*[:=\-]?\s*\d{4,8}\b/gi;

export function redactSensitive(input: string): string {
  return input
    .replace(cardPattern, (value) => luhnValid(value.replace(/\D/g, '')) ? '[REDACTED CARD NUMBER]' : value)
    .replace(pinPattern, '[REDACTED SECRET]')
    .replace(otpPattern, '[REDACTED CODE]');
}

function luhnValid(digits: string): boolean {
  if (digits.length < 13 || digits.length > 19) return false;
  let sum = 0;
  for (let i = digits.length - 1, parity = 0; i >= 0; i--, parity++) {
    let n = Number(digits[i]);
    if (parity % 2) { n *= 2; if (n > 9) n -= 9; }
    sum += n;
  }
  return sum % 10 === 0;
}
