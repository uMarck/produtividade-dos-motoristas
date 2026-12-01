export const BREAK_MINUTES = 90;

function clockMinutes(value) {
  if (typeof value !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
}

export function workedMinutes(start, end, legacyElapsed) {
  const from = clockMinutes(start);
  const to = clockMinutes(end);
  const elapsed = from !== null && to !== null
    ? (to - from + 1440) % 1440
    : (clockMinutes(legacyElapsed) ?? 0);
  return Math.max(0, elapsed - BREAK_MINUTES);
}

export function workedLabel(minutes) {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}
