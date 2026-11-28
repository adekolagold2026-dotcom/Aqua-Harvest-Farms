/**
 * Formats a phone number for WhatsApp links (wa.me)
 * Converts Nigerian local format (e.g. 08038594959) to international 2348038594959
 */
export function formatWhatsAppPhone(phone?: string): string {
  if (!phone) return '2348038594959';
  let cleaned = phone.replace(/[^0-9]/g, '');
  if (cleaned.startsWith('0') && cleaned.length === 11) {
    cleaned = '234' + cleaned.slice(1);
  }
  return cleaned || '2348038594959';
}
