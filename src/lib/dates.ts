export type DatePrecision = 'year' | 'month' | 'day';

const formats: Record<DatePrecision, Intl.DateTimeFormat> = {
  year: new Intl.DateTimeFormat('en', { year: 'numeric', timeZone: 'UTC' }),
  month: new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', timeZone: 'UTC' }),
  day: new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }),
};

/** Human-readable date, showing only the components that are known. */
export function formatDate(date: Date, precision: DatePrecision): string {
  return formats[precision].format(date);
}

/** Value for a `<time datetime>` attribute at the given precision. */
export function machineDate(date: Date, precision: DatePrecision): string {
  const iso = date.toISOString();
  return precision === 'year' ? iso.slice(0, 4) : precision === 'month' ? iso.slice(0, 7) : iso.slice(0, 10);
}
