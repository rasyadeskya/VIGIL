const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
];

const FULL_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export function getDaysAgoDate(daysAgo: number, base: Date = new Date()): Date {
  const d = new Date(base);
  d.setDate(d.getDate() - daysAgo);
  return d;
}

export function formatShortDayMonth(date: Date): string {
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]}`;
}

export function formatMediumDate(date: Date): string {
  return `${date.getDate()} ${SHORT_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatFullDate(date: Date): string {
  return `${date.getDate()} ${FULL_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatTimeHHMM(date: Date = new Date()): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function formatLiveDateTime(date: Date = new Date()): string {
  return `${formatFullDate(date)} · ${formatTimeHHMM(date)}`;
}

export function formatCompactDateTime(date: Date = new Date()): string {
  return `${formatMediumDate(date)} · ${formatTimeHHMM(date)}`;
}

export function formatReportIdDatePart(date: Date = new Date()): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}${dd}`;
}
