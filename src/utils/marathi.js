const MARATHI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

/**
 * Convert Western Arabic digits (0-9) into Devanagari Marathi numerals (०-९).
 */
export function toMarathiNumber(value, padLength = 0) {
  const str = String(value).padStart(padLength, '0');
  return str.replace(/\d/g, (d) => MARATHI_DIGITS[Number(d)]);
}

/**
 * Generate a Google Calendar event creation URL for the wedding Muhurat.
 */
export function getGoogleCalendarUrl({ title, description, location, startUtc, endUtc }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startUtc}/${endUtc}`,
    details: description,
    location,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Download an .ics calendar file compatible with Apple Calendar, Outlook & Android.
 */
export function downloadIcsFile({ title, description, location, startUtc, endUtc, filename }) {
  const escapeIcs = (str) =>
    String(str)
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mohite Bhosale Shubhvivah//Marathi Invitation//MR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:mohite-bhosale-20270126@shubhvivah.in`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs('उद्या मोहिते-भोसले शुभविवाह सोहळा आहे!')}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-PT5H',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcs('आज शुभविवाह सोहळा — साखरपान व हळदी समारंभ सुरू होत आहे.')}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || 'mohite-bhosale-shubhvivah.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Build a WhatsApp share link containing the Marathi invitation message & current page URL.
 */
export function getWhatsAppShareUrl(message, pageUrl) {
  const fullText = `${message}\n\nडिजिटल निमंत्रण पहा:\n${pageUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(fullText)}`;
}
