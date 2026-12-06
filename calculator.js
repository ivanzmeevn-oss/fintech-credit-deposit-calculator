export function parseNumber(value, fieldName, options = {}) {
  const { min = 0, allowZero = false, integer = false } = options;
  const normalized = String(value ?? '').trim().replace(',', '.');

  if (normalized === '') {
    throw new Error(`${fieldName}: введите значение.`);
  }

  const number = Number(normalized);

  if (!Number.isFinite(number)) {
    throw new Error(`${fieldName}: значение должно быть числом.`);
  }

  if (integer && !Number.isInteger(number)) {
    throw new Error(`${fieldName}: значение должно быть целым числом.`);
  }

  if (allowZero ? number < min : number <= min) {
    throw new Error(
      allowZero
        ? `${fieldName}: значение не может быть меньше ${min}.`
        : `${fieldName}: значение должно быть больше ${min}.`
    );
  }

  return number;
}

export function calculateCredit(amountInput, rateInput, monthsInput) {
  const amount = parseNumber(amountInput, 'Сумма кредита');
  const annualRate = parseNumber(rateInput, 'Ставка', { min: 0, allowZero: true });
  const months = parseNumber(monthsInput, 'Срок', { min: 0, integer: true });

  if (annualRate > 100) {
    throw new Error('Ставка: значение не должно превышать 100%.');
  }

  if (months > 600) {
    throw new Error('Срок: значение не должно превышать 600 месяцев.');
  }

  const monthlyRate = annualRate / 100 / 12;
  const monthlyPayment = monthlyRate === 0
    ? amount / months
    : amount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));

  const totalPayment = monthlyPayment * months;
  const overpayment = totalPayment - amount;

  return { monthlyPayment, totalPayment, overpayment };
}

export function calculateDeposit(amountInput, rateInput, monthsInput, capitalization = true) {
  const amount = parseNumber(amountInput, 'Сумма вклада');
  const annualRate = parseNumber(rateInput, 'Ставка', { min: 0, allowZero: true });
  const months = parseNumber(monthsInput, 'Срок', { min: 0, integer: true });

  if (annualRate > 100) {
    throw new Error('Ставка: значение не должно превышать 100%.');
  }

  if (months > 600) {
    throw new Error('Срок: значение не должно превышать 600 месяцев.');
  }

  const monthlyRate = annualRate / 100 / 12;
  const finalAmount = capitalization
    ? amount * Math.pow(1 + monthlyRate, months)
    : amount * (1 + annualRate / 100 * months / 12);

  return {
    finalAmount,
    investedAmount: amount,
    income: finalAmount - amount
  };
}

const moneyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function formatMoney(value) {
  return moneyFormatter.format(value);
}
