import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidPhoneNumber, validateContactEnquiry } from './validation';

test('isValidPhoneNumber accepts valid international and local formats', () => {
  assert.equal(isValidPhoneNumber('+91 9182669546'), true);
  assert.equal(isValidPhoneNumber('9182669546'), true);
  assert.equal(isValidPhoneNumber('12345'), false);
  assert.equal(isValidPhoneNumber('abc-1234567'), false);
});

test('validateContactEnquiry catches all missing or invalid required fields', () => {
  const result = validateContactEnquiry({
    customerName: '',
    businessName: 'A',
    email: 'not-an-email',
    phone: '123',
    websiteType: '',
    projectDescription: 'Short',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.customerName);
  assert.ok(result.errors.businessName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.websiteType);
  assert.ok(result.errors.projectDescription);
});

test('validateContactEnquiry passes when all fields are valid', () => {
  const result = validateContactEnquiry({
    customerName: 'Riya Patel',
    businessName: 'Patel Dental Clinic',
    email: 'riya@clinic.example',
    phone: '+91 9820012345',
    websiteType: 'Business Website',
    projectDescription: 'Looking for a 5-page clinic website with appointment booking.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});
