const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const todayStr = () => fmt(new Date());

export const addDays = (s, n) => {
  const d = new Date(`${s}T12:00:00`);
  d.setDate(d.getDate() + n);
  return fmt(d);
};

export const formatDate = (s, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(`${s}T12:00:00`).toLocaleDateString(undefined, opts);

export const weekdayShort = (s) => new Date(`${s}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' });
