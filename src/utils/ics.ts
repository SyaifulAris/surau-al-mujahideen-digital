// Eksport acara ke format ICS (iCalendar) — boleh dibuka oleh Kalendar iPhone, Google Calendar, Outlook.
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

function stamp(date: string, time?: string | null) {
  const d = date.replace(/-/g, '');
  if (!time) return { value: d, allDay: true };
  const [h, m] = time.split(':');
  return { value: `${d}T${h}${m}00`, allDay: false };
}

export interface IcsEvent {
  id: string;
  title: string;
  description?: string | null;
  location?: string | null;
  start_date: string;
  start_time?: string | null;
  end_date?: string | null;
  end_time?: string | null;
  url?: string | null;
}

export function buildIcs(events: IcsEvent[]) {
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Surau Al-Mujahideen Digital//MS', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-TIMEZONE:Asia/Kuala_Lumpur'];
  for (const e of events) {
    const s = stamp(e.start_date, e.start_time);
    lines.push('BEGIN:VEVENT', `UID:${e.id}@surau-al-mujahideen`, `DTSTAMP:${now}`);
    if (s.allDay) {
      lines.push(`DTSTART;VALUE=DATE:${s.value}`);
    } else {
      lines.push(`DTSTART;TZID=Asia/Kuala_Lumpur:${s.value}`);
      const en = stamp(e.end_date || e.start_date, e.end_time || e.start_time);
      if (e.end_time) lines.push(`DTEND;TZID=Asia/Kuala_Lumpur:${en.value}`);
    }
    lines.push(`SUMMARY:${esc(e.title)}`);
    if (e.description) lines.push(`DESCRIPTION:${esc(e.description)}`);
    lines.push(`LOCATION:${esc(e.location || 'Surau Al-Mujahideen, Residensi Desa Satumas, Kuala Lumpur')}`);
    if (e.url) lines.push(`URL:${e.url}`);
    lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadFile(name: string, content: string | Blob, type = 'text/plain') {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
