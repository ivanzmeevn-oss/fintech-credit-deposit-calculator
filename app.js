import { calculateCredit, calculateDeposit, formatMoney } from './calculator.js';

const form = document.getElementById('calcForm');
const tabs = document.querySelectorAll('.tab');
const amountInput = document.getElementById('amount');
const rateInput = document.getElementById('rate');
const monthsInput = document.getElementById('months');
const capitalizationInput = document.getElementById('capitalization');
const capitalizationField = document.getElementById('capitalizationField');
const amountLabel = document.getElementById('amountLabel');
const message = document.getElementById('message');
const result = document.getElementById('result');
const mainResultLabel = document.getElementById('mainResultLabel');
const mainResult = document.getElementById('mainResult');
const totalLabel = document.getElementById('totalLabel');
const totalResult = document.getElementById('totalResult');
const extraLabel = document.getElementById('extraLabel');
const extraResult = document.getElementById('extraResult');

let mode = 'credit';

function setMode(nextMode) {
  mode = nextMode;

  tabs.forEach((tab) => {
    const isActive = tab.dataset.mode === mode;
    tab.classList.toggle('active', isActive);
    tab.setAttribute('aria-selected', String(isActive));
  });

  const isCredit = mode === 'credit';
  amountLabel.textContent = isCredit ? 'Сумма кредита, ₽' : 'Сумма вклада, ₽';
  amountInput.placeholder = isCredit ? 'Например, 500000' : 'Например, 100000';
  capitalizationField.hidden = isCredit;

  mainResultLabel.textContent = isCredit ? 'Ежемесячный платёж' : 'Итоговая сумма';
  totalLabel.textContent = isCredit ? 'Общая сумма выплат' : 'Вложенная сумма';
  extraLabel.textContent = isCredit ? 'Переплата' : 'Доход';

  message.hidden = true;
  result.hidden = true;
}

function showError(text) {
  result.hidden = true;
  message.textContent = text;
  message.hidden = false;
}

function showResult(data) {
  message.hidden = true;
  mainResult.textContent = formatMoney(data.main);
  totalResult.textContent = formatMoney(data.total);
  extraResult.textContent = formatMoney(data.extra);
  result.hidden = false;
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setMode(tab.dataset.mode));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    if (mode === 'credit') {
      const data = calculateCredit(amountInput.value, rateInput.value, monthsInput.value);
      showResult({
        main: data.monthlyPayment,
        total: data.totalPayment,
        extra: data.overpayment
      });
    } else {
      const data = calculateDeposit(
        amountInput.value,
        rateInput.value,
        monthsInput.value,
        capitalizationInput.checked
      );
      showResult({
        main: data.finalAmount,
        total: data.investedAmount,
        extra: data.income
      });
    }
  } catch (error) {
    showError(error.message);
  }
});

setMode('credit');
