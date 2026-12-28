import { CONTACT } from './content.js'

export function localDay(now = new Date()) {
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
}
export function formatDate(day) {
  if (!day) return 'To be decided';
  return new Date(day + 'T12:00:00').toLocaleDateString('en-IN', { day:'numeric',month:'long',year:'numeric' });
}
export function validNumber(raw) {
  return /^\+?[\d() .-]+$/.test(raw) && /^\d{10,15}$/.test(raw.replace(/\D/g,''));
}
export function enquiryDetails(data,design) {
  const lines = [
    'Hello Ashutosh Decorations,',
    '',
    'Could you please confirm availability and share a décor quote for my event?',
    '',
    'Name: ' + data.name.trim(),
    'Phone: ' + data.phone.trim(),
    'Event: ' + data.event,
    'Date: ' + formatDate(data.date),
    'City or venue: ' + data.venue.trim()
  ];
  if (design) lines.push('Gallery inspiration: ' + design);
  if (data.ideas.trim()) lines.push('Décor ideas: ' + data.ideas.trim());
  const message=lines.join('\n');
  const subject='Décor enquiry | ' + data.event + (data.date ? ' | ' + formatDate(data.date) : '');
  return {
    message,
    whatsapp:CONTACT.whatsapp + '?text=' + encodeURIComponent(message),
    email:CONTACT.emailLink + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\r\n'))
  };
}
