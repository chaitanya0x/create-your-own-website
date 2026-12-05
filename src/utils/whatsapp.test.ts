import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WHATSAPP_BASE_URL,
  CONTACT_EMAIL,
  DEFAULT_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
  buildPackageQuoteUrl,
  buildContactEnquiryMessage,
  buildContactEnquiryUrl,
  buildMailtoEnquiryUrl,
} from './whatsapp';

test('buildWhatsAppUrl encodes default message to exact WhatsApp number', () => {
  const url = buildWhatsAppUrl();
  assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(decoded, DEFAULT_WHATSAPP_MESSAGE);
  assert.ok(url.includes('919182669546'));
});

test('buildPackageQuoteUrl includes the selected package name', () => {
  const starterUrl = buildPackageQuoteUrl('Starter');
  const decoded = decodeURIComponent(starterUrl.split('?text=')[1]);
  assert.ok(decoded.includes('Starter'));
  assert.ok(starterUrl.startsWith('https://wa.me/919182669546?text='));
});

test('buildContactEnquiryUrl and buildMailtoEnquiryUrl encode all customer submitted fields', () => {
  const payload = {
    customerName: 'Aarav Sharma',
    businessName: 'Spice Garden Kitchen',
    email: 'aarav@spicegarden.example',
    phone: '+91 9876543210',
    websiteType: 'Restaurant Website',
    projectDescription: 'Need a digital menu, photo gallery, and table booking enquiry form.',
  };

  const message = buildContactEnquiryMessage(payload);
  assert.ok(message.includes('Aarav Sharma'));
  assert.ok(message.includes('Spice Garden Kitchen'));
  assert.ok(message.includes('aarav@spicegarden.example'));
  assert.ok(message.includes('+91 9876543210'));
  assert.ok(message.includes('Restaurant Website'));

  const url = buildContactEnquiryUrl(payload);
  assert.ok(url.startsWith('https://wa.me/919182669546?text='));
  assert.equal(decodeURIComponent(url.split('?text=')[1]), message);

  const mailtoUrl = buildMailtoEnquiryUrl(payload);
  assert.equal(CONTACT_EMAIL, 'heychaitanya1@gmail.com');
  assert.ok(mailtoUrl.startsWith('mailto:heychaitanya1@gmail.com?subject='));
  assert.ok(mailtoUrl.includes('Spice%20Garden%20Kitchen'));
});
