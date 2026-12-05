import type { ContactEnquiryPayload } from './whatsapp';

export type ContactFormErrors = Partial<Record<keyof ContactEnquiryPayload, string>>;

export interface ValidationResult {
  isValid: boolean;
  errors: ContactFormErrors;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidPhoneNumber(value: string): boolean {
  const digitsOnly = value.replace(/[\s\-().+]/g, '');
  return /^\d{7,15}$/.test(digitsOnly);
}

export function validateContactEnquiry(payload: ContactEnquiryPayload): ValidationResult {
  const errors: ContactFormErrors = {};

  if (payload.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  if (payload.businessName.trim().length < 2) {
    errors.businessName = 'Please enter your business or project name.';
  }

  if (!EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!isValidPhoneNumber(payload.phone.trim())) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (7-15 digits).';
  }

  if (!payload.websiteType.trim()) {
    errors.websiteType = 'Please select the type of website you need.';
  }

  if (payload.projectDescription.trim().length < 15) {
    errors.projectDescription =
      'Please describe your website requirements (at least 15 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
