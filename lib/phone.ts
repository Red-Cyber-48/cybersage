/** Phone numbers of relatives, typed by them in their own space. */

/** Keeps digits and a leading "+". Undefined when this cannot be a phone number. */
export function cleanPhone(typed: string): string | undefined {
  const cleaned = typed.replace(/[\s.\-()/]/g, "").replace(/^00/, "+");
  return /^\+?[0-9]{6,15}$/.test(cleaned) ? cleaned : undefined;
}

/** WhatsApp needs the country code, without "+". A number that starts with 0 is French. */
export function toWhatsAppUrl(phone: string): string {
  const number = phone.startsWith("+") ? phone.slice(1) : phone.replace(/^0/, "33");
  return `https://wa.me/${number}`;
}

/** "0612345678" becomes "06 12 34 56 78". Other formats are left as they are. */
export function formatPhone(phone: string): string {
  return /^0\d{9}$/.test(phone) ? phone.replace(/(\d{2})(?=\d)/g, "$1 ") : phone;
}
