const billAmount = document.getElementById('billAmount');
const tipPercent = document.getElementById('tipPercent');
const numPeople = document.getElementById('numPeople');
const calculateBtn = document.getElementById('calculateBtn');
const resetBtn = document.getElementById('resetBtn');
const message = document.getElementById('message');
const tipAmount = document.getElementById('tipAmount');
const totalPerPerson = document.getElementById('totalPerPerson');
const totalBill = document.getElementById('totalBill');

function calculate() {
    const bill = parseFloat(billAmount.value);
    const tip = parseFloat(tipPercent.value);
    const people = parseInt(numPeople.value);

    if (isNaN(bill) || bill <= 0) {
        message.textContent = 'Please enter a valid bill amount!';
        return;
    }

    if (isNaN(tip) || tip < 0) {
        message.textContent = 'Please enter a valid tip percentage!';
        return;
    }

    if (isNaN(people) || people < 1)  {
        message.textContent = 'Please enter at least 1 person!';
        return;
    }

    message.textContent = '';

    const tipTotal = bill * (tip / 100);
    const grandTotal = bill + tipTotal;
    const perPerson = grandTotal / people;

    tipAmount.textContent = '$' + tipTotal.toFixed(2);
    totalBill.textContent = '$' + grandTotal.toFixed(2);
    totalPerPerson.textContent = '$' + perPerson.toFixed(2);
    }
function reset() {
    billAmount.value = '';
    tipPercent.value = '';
    numPeople.value = '';
    message.textContent = '';
    tipAmount.textContent = '$0.00';
    totalBill.textContent = '$0.00';
    totalPerPerson.textContent = '$0.00';
}

calculateBtn.addEventListener('click', calculate);
resetBtn.addEventListener('click', reset);