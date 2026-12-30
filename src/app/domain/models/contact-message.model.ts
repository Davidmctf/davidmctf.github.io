export interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  countryCode?: PhoneCode;
  company?: string;
  interest: string;
  message: string;
  botcheck?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

export interface PhoneCode {
  name: string;
  code: string;
  dial: string;
}

export interface InterestOptions {
  label: string;
  value: string;
}
