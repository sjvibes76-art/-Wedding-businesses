import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBudgetBreakdown,
  calculateChecklistProgress,
  checkDateAvailabilityStatus,
  estimateGuestAttendance,
  formatUSD,
  formatUSPhone,
  validateInquiryForm,
} from './planningLogic';

test('formatUSD formats US currency cleanly without decimals', () => {
  assert.equal(formatUSD(45000), '$45,000');
  assert.equal(formatUSD(0), '$0');
  assert.equal(formatUSD(-200), '$0');
});

test('formatUSPhone formats 10-digit US numbers progressively', () => {
  assert.equal(formatUSPhone('5551234567'), '(555) 123-4567');
  assert.equal(formatUSPhone('555123'), '(555) 123');
  assert.equal(formatUSPhone('55'), '(55');
});

test('calculateBudgetBreakdown sums exactly to totalBudget and computes per-guest average', () => {
  const result = calculateBudgetBreakdown(60000, 150, false);
  const sum = result.categories.reduce((acc, c) => acc + c.amount, 0);
  assert.equal(sum, 60000);
  assert.equal(result.perGuestAverage, 400);
  assert.equal(result.categories.length, 7);

  const tented = calculateBudgetBreakdown(75000, 150, true);
  const tentSum = tented.categories.reduce((acc, c) => acc + c.amount, 0);
  assert.equal(tentSum, 75000);
  assert.equal(tented.categories.length, 8);
});

test('estimateGuestAttendance adjusts for out-of-town travel share and calculates tables', () => {
  const mostlyLocal = estimateGuestAttendance(160, 20, 5);
  const destination = estimateGuestAttendance(160, 80, 5);

  assert.ok(mostlyLocal.expectedAttending > destination.expectedAttending);
  assert.equal(mostlyLocal.banquetTablesOf8, Math.ceil(mostlyLocal.expectedAttending / 8));
  assert.equal(mostlyLocal.roundTablesOf10, Math.ceil(mostlyLocal.expectedAttending / 10));
});

test('calculateChecklistProgress computes accurate completion percentage', () => {
  const ids = ['t1', 't2', 't3', 't4'];
  assert.deepEqual(calculateChecklistProgress(ids, ['t1', 't3']), {
    total: 4,
    completed: 2,
    remaining: 2,
    percent: 50,
  });
  assert.equal(calculateChecklistProgress([], []).percent, 0);
});

test('validateInquiryForm catches missing/invalid fields and accepts valid US inquiries', () => {
  const invalid = validateInquiryForm({
    names: '',
    email: 'not-an-email',
    phone: '123',
    weddingDate: '',
    locationOrVenue: '',
    guestCount: '0',
    budgetRange: '$40,000 – $65,000',
    servicesNeeded: [],
    referralSource: 'Instagram',
    message: '',
  });
  assert.ok(invalid.names);
  assert.ok(invalid.email);
  assert.ok(invalid.phone);
  assert.ok(invalid.weddingDate);
  assert.ok(invalid.guestCount);
  assert.ok(invalid.servicesNeeded);

  const valid = validateInquiryForm({
    names: 'Claire & Benjamin',
    email: 'claire@example.com',
    phone: '(555) 123-4567',
    weddingDate: '2026-10-18',
    locationOrVenue: 'Austin, TX',
    guestCount: '150',
    budgetRange: '$65,000 – $95,000',
    servicesNeeded: ['Full-Service Planning & Design'],
    referralSource: 'The Knot',
    message: 'Excited to chat!',
  });
  assert.deepEqual(valid, {});
});

test('checkDateAvailabilityStatus returns available or limited status for valid dates', () => {
  assert.equal(checkDateAvailabilityStatus('').status, 'empty');
  assert.equal(checkDateAvailabilityStatus('2026-10-18').status, 'limited');
  assert.equal(checkDateAvailabilityStatus('2026-07-11').status, 'available');
});
