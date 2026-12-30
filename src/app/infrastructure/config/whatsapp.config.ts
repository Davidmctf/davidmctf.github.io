const PHONE_NUMBER = '522272234547';

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}
