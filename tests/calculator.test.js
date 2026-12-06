import assert from 'node:assert/strict';
import {
  calculateCredit,
  calculateDeposit,
  parseNumber,
  formatMoney
} from '../calculator.js';

function close(actual, expected, tolerance = 0.01) {
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `Ожидалось ${expected}, получено ${actual}`
  );
}

const credit = calculateCredit(100000, 12, 12);
close(credit.monthlyPayment, 8884.88);
close(credit.totalPayment, 106618.55);
close(credit.overpayment, 6618.55);

const zeroRateCredit = calculateCredit(120000, 0, 12);
close(zeroRateCredit.monthlyPayment, 10000);
close(zeroRateCredit.totalPayment, 120000);
close(zeroRateCredit.overpayment, 0);

const depositWithCapitalization = calculateDeposit(100000, 10, 12, true);
close(depositWithCapitalization.finalAmount, 110471.31);
close(depositWithCapitalization.income, 10471.31);

const depositWithoutCapitalization = calculateDeposit(100000, 10, 12, false);
close(depositWithoutCapitalization.finalAmount, 110000);
close(depositWithoutCapitalization.income, 10000);

assert.equal(parseNumber('12,5', 'Ставка'), 12.5);
assert.throws(() => parseNumber('abc', 'Сумма'), /числом/);
assert.throws(() => calculateCredit(-1, 12, 12), /Сумма кредита/);
assert.throws(() => calculateCredit(100000, 12, 0), /Срок/);
assert.throws(() => calculateCredit(100000, 12, 12.5), /целым/);
assert.throws(() => calculateCredit(100000, 101, 12), /100%/);
assert.match(formatMoney(1000), /1\s?000/);

console.log('Все тесты пройдены.');
