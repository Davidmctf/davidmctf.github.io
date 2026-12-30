export const WHATSAPP_CONFIG = {
  phoneNumber: '522272234547',
  defaultMessage: 'Hola, quiero cotizar un proyecto°',
};

export function buildWhatsAppLink(customMessage?: string): string {
  const message = encodeURIComponent(customMessage ?? WHATSAPP_CONFIG.defaultMessage);
  return `https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${message}`;
}
