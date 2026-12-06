// All dates are calendar strings: "YYYY-MM-DD". Math is done in UTC to avoid DST/time zone drift.
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const parse = (s) => new Date(`${s}T00:00:00Z`);
const format = (d) => d.toISOString().slice(0, 10);

function isValidDate(s) {
  if (typeof s !== 'string' || !DATE_RE.test(s)) return false;
  const d = parse(s);
  return !Number.isNaN(d.getTime()) && format(d) === s;
}

function serverToday() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function addDays(s, n) {
  const d = parse(s);
  d.setUTCDate(d.getUTCDate() + n);
  return format(d);
}

function diffDays(a, b) {
  return Math.round((parse(b) - parse(a)) / 86400000);
}

// Weeks run Monday -> Sunday. Returns the Monday of the week containing s.
function weekStart(s) {
  const d = parse(s);
  const dow = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - dow);
  return format(d);
}

// The client sends its local "today" so users in any time zone see correct days.
function resolveDate(req) {
  const supplied = (req.body && req.body.date) || (req.query && req.query.date);
  if (supplied === undefined || supplied === '') return serverToday();
  if (!isValidDate(supplied)) {
    const err = new Error('date must be a valid YYYY-MM-DD value');
    err.status = 400;
    throw err;
  }
  return supplied;
}

module.exports = { isValidDate, serverToday, addDays, diffDays, weekStart, resolveDate };
