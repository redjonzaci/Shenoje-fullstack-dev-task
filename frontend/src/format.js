// Browsers do not reliably ship Albanian month names through Intl, so they are listed here.
const MONTHS = [
  'janar', 'shkurt', 'mars', 'prill', 'maj', 'qershor',
  'korrik', 'gusht', 'shtator', 'tetor', 'nëntor', 'dhjetor',
];

const timeFormat = new Intl.DateTimeFormat('sq', { hour: '2-digit', minute: '2-digit' });

export function formatDate(iso) {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}
export const formatTime = (iso) => timeFormat.format(new Date(iso));
export const formatMinutes = (seconds) => `${Math.max(1, Math.round(seconds / 60))} min`;

// "24 nëntor 2026 · 42 min"
export const formatListMeta = (note) => `${formatDate(note.meeting_at)} · ${formatMinutes(note.duration_sec)}`;

// "21 nëntor 2026 · 10:30 · 28 min"
export const formatNoteMeta = (note) =>
  `${formatDate(note.meeting_at)} · ${formatTime(note.meeting_at)} · ${formatMinutes(note.duration_sec)}`;

// The list endpoints send a short Markdown excerpt. Cards show it as plain text.
export function plainText(markdown = '') {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\s*\|?[\s:|-]+\|[\s:|-]*$/gm, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(?:[-+*]|\d+\.)\s+(?:\[[ xX]\]\s+)?/gm, '')
    .replace(/^\s*#+\s*/gm, '')
    .replace(/^\s*>\s?/gm, '')
    .replace(/[|*_`~]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
