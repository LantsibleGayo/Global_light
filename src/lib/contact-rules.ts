export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  phone: { max: 20 },
  project: { min: 10, max: 1000 },
} as const;

export const MIN_FORM_FILL_MS = 3_000;

const PHONE_SEPARATORS = /[\s().-]/g;
const TOGO_PHONE = /^(?:\+?228)?[0-9]{8}$/;

export function normalizePhone(value: string): string {
  return value.replace(PHONE_SEPARATORS, "");
}

export function isValidTogolesePhone(value: string): boolean {
  return TOGO_PHONE.test(normalizePhone(value));
}
