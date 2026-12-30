import { PhoneCode } from '@core/models/contact-message.model';

export const PHONE_CODES: readonly PhoneCode[] = [
  { name: 'MX', code: 'mx', dial: '+52' },
  { name: 'US', code: 'us', dial: '+1' },
  { name: 'CO', code: 'co', dial: '+57' },
  { name: 'AR', code: 'ar', dial: '+54' },
  { name: 'CL', code: 'cl', dial: '+56' },
  { name: 'PE', code: 'pe', dial: '+51' },
  { name: 'EC', code: 'ec', dial: '+593' },
  { name: 'ES', code: 'es', dial: '+34' },
];

/** `value` is what arrives in the email; `key` is the translation under `contact.interests`. */
export const INTERESTS = [
  { key: 'job', value: 'Vacante' },
  { key: 'freelance', value: 'Proyecto freelance' },
  { key: 'consulting', value: 'Consultoría' },
  { key: 'other', value: 'Otro' },
] as const;
