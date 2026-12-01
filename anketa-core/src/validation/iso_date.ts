// ISO 8601 dates as the Date validator reads them, in UTC.

const extended =
  /^((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|Z)?)?$/;
const basic =
  /^((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|\d\d|))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|Z)?)?$/;

const MAX_TIME = 8.64e15;

function daysInMonth(year: number, month: number): number {
  const d = new Date(0);
  d.setUTCFullYear(year, month, 0);
  return d.getUTCDate();
}

/**
 * Parses an ISO 8601 calendar date: YYYY-MM-DD, YYYY-MM, YYYYMMDD, YYYYMM or
 * YYYY (or a signed 6-digit year), optionally followed by 'T' or ' ' and a
 * time hh[:mm[:ss[.fff]]] (basic: hh[mm[ss[.fff]]]; not after YYYYMM or YYYY)
 * and an offset Z, ±hh, ±hh:mm or ±hhmm. Without an offset the time is UTC.
 * Returns the time value in milliseconds, or undefined when s is no such date
 * (no surrounding whitespace, no week or ordinal dates, no local time).
 */
export function parseIsoDate(s: string): number | undefined {
  let date: string;
  let time: string | undefined;
  let zone: string | undefined;
  let m = extended.exec(s);
  if (m !== null) {
    date = m[1][0] + m[1].substring(1).replaceAll('-', '');
    time = m[3];
    zone = m[4];
  } else {
    m = basic.exec(s);
    if (m === null) {
      return undefined;
    }
    date = m[1];
    time = m[3];
    zone = m[4];
    const n = date.replace(/^[+-]/, '').length;
    if (time !== undefined && n !== 8 && n !== 10) {
      return undefined;
    }
  }
  let sign = 1;
  let ylen = 4;
  if (date[0] === '+' || date[0] === '-') {
    sign = date[0] === '-' ? -1 : 1;
    date = date.substring(1);
    ylen = 6;
  }
  const year = sign * Number(date.substring(0, ylen));
  const month = date.length >= ylen + 2 ? Number(date.substring(ylen, ylen + 2)) : 1;
  const day = date.length >= ylen + 4 ? Number(date.substring(ylen + 2, ylen + 4)) : 1;
  let hh = 0;
  let mm = 0;
  let ss = 0;
  let ms = 0;
  if (time !== undefined) {
    let t = time.replaceAll(':', '');
    let frac = '';
    const i = t.search(/[.,]/);
    if (i >= 0) {
      frac = t.substring(i + 1);
      t = t.substring(0, i);
    }
    hh = Number(t.substring(0, 2));
    mm = t.length >= 4 ? Number(t.substring(2, 4)) : 0;
    ss = t.length >= 6 ? Number(t.substring(4, 6)) : 0;
    ms = frac !== '' ? Number((frac + '00').substring(0, 3)) : 0;
  }
  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > daysInMonth(year, month) ||
    hh > 24 ||
    mm > 59 ||
    ss > 59 ||
    (hh === 24 && (mm !== 0 || ss !== 0 || ms !== 0))
  ) {
    return undefined;
  }
  let offset = 0;
  if (zone !== undefined && zone !== 'Z') {
    const z = zone.replace(':', '');
    offset = Number(z.substring(1, 3)) * 60 + (z.length >= 5 ? Number(z.substring(3, 5)) : 0);
    if (z[0] === '-') {
      offset = -offset;
    }
  }
  const d = new Date(0);
  d.setUTCFullYear(year, month - 1, day);
  d.setUTCHours(hh, mm, ss, ms);
  const result = d.getTime() - offset * 60000;
  return Number.isFinite(result) && Math.abs(result) <= MAX_TIME ? result : undefined;
}
