export const WHATSAPP_NUMBER_DISPLAY = '+91 9182669546';
export const WHATSAPP_NUMBER_RAW = '919182669546';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER_RAW}`;
export const CONTACT_EMAIL = 'heychaitanya1@gmail.com';

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Instant Build! I visited your website and I'm interested in getting a professional website for my business. Could you please share the details and pricing?";

export interface ContactEnquiryPayload {
  customerName: string;
  businessName: string;
  email: string;
  phone: string;
  websiteType: string;
  projectDescription: string;
}

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const trimmed = message.trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(trimmed)}`;
}

export function buildPackageQuoteMessage(packageName: string): string {
  return `Hello Instant Build! I'm interested in the ${packageName} website package. Could you please share a personalized quotation, timeline, and domain package terms?`;
}

export function buildPackageQuoteUrl(packageName: string): string {
  return buildWhatsAppUrl(buildPackageQuoteMessage(packageName));
}

export function buildServiceInquiryUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Instant Build! I'm interested in getting a ${serviceTitle} built for my business. Could you share the details and quotation?`
  );
}

export function buildContactEnquiryMessage(payload: ContactEnquiryPayload): string {
  return [
    'Hello Instant Build! I would like to request a website enquiry:',
    '',
    `Name: ${payload.customerName.trim()}`,
    `Business Name: ${payload.businessName.trim()}`,
    `Email: ${payload.email.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Website Type: ${payload.websiteType.trim()}`,
    `Project Description: ${payload.projectDescription.trim()}`,
  ].join('\n');
}

export function buildContactEnquiryUrl(payload: ContactEnquiryPayload): string {
  return buildWhatsAppUrl(buildContactEnquiryMessage(payload));
}

export function buildMailtoEnquiryUrl(payload: ContactEnquiryPayload): string {
  const subject = `Website Enquiry: ${payload.businessName.trim()} (${payload.websiteType.trim()})`;
  const body = buildContactEnquiryMessage(payload);
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
