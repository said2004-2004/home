// Lightweight validation helpers (design-only project)
// Validations are intentionally simple and UI-friendly.

export function isEmpty(v) {
  return !String(v ?? "").trim();
}

export function normalizePhone(raw) {
  const s = String(raw ?? "").trim();
  return s.replace(/\D/g, "");
}

export function isValidEmail(email) {
  const e = String(email ?? "").trim();
  // Good-enough email regex for UI hints (do NOT treat as security validation)
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(e);
}

// Libya-friendly mobile format (commonly 09xxxxxxxx => 10 digits)
export function isValidPhoneLY(phone) {
  const p = normalizePhone(phone);
  return /^09\d{8}$/.test(p);
}

export function passwordChecks(password) {
  const p = String(password ?? "");
  const lengthOk = p.length >= 8;
  const hasLetter = /[A-Za-z]/.test(p);
  const hasNumber = /\d/.test(p);
  const noSpaces = !/\s/.test(p);
  return { lengthOk, hasLetter, hasNumber, noSpaces };
}

export function isValidPassword(password) {
  const c = passwordChecks(password);
  return c.lengthOk && c.hasLetter && c.hasNumber && c.noSpaces;
}

// Identifier can be phone or email
export function isValidIdentifier(identifier) {
  const v = String(identifier ?? "").trim();
  if (!v) return false;
  if (v.includes("@")) return isValidEmail(v);
  return isValidPhoneLY(v);
}

export function minLen(v, n) {
  return String(v ?? "").trim().length >= n;
}
