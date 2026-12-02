// How validators see an answer: the raw value, never its localized rendering.

/**
 * The text a validator checks for an answer: a string as it is, a number as
 * JavaScript's shortest `String(n)` (1000 -> "1000", no grouping), a boolean
 * as "true"/"false", a date as ISO 8601 (`toISOString()`), a list as its
 * elements converted this way and joined with ", ". Unanswered is "".
 */
export function validationText(raw: unknown): string {
  if (raw === undefined) {
    return '';
  }
  if (typeof raw === 'string') {
    return raw;
  }
  if (raw instanceof Date) {
    return Number.isNaN(raw.getTime()) ? 'Invalid Date' : raw.toISOString();
  }
  if (Array.isArray(raw)) {
    return raw.map(validationText).join(', ');
  }
  return String(raw);
}

/**
 * The single values of an answer for validators that check each value (the
 * Options validator): the elements of a list, or the answer itself, each
 * converted with validationText.
 */
export function validationValues(raw: unknown): string[] {
  return Array.isArray(raw) ? raw.map(validationText) : [validationText(raw)];
}

// A StrDecimalLiteral of ECMAScript's Number(): no hex/octal/binary, no
// Infinity.
const decimalNumber = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;

/**
 * Parses a number strictly: the whole trimmed text must be a finite decimal
 * number ("3x", "1,5", "", "0x10" and "Infinity" are NaN).
 */
export function parseNumber(text: string): number {
  const s = text.trim();
  if (!decimalNumber.test(s)) {
    return NaN;
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}
