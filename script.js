const balanceElement = document.getElementById('balance');
const incomeElement = document.getElementById('income-amount');
const expenseAmountElement = document.getElementById('expenses-amount');
const transactionListElement = document.getElementById('transaction-list');
const transactionFormElement = document.getElementById('transaction-form');
const descriptionElement = document.getElementById('description');
const amountElement = document.getElementById('amount');

let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

transactionFormElement.addEventListener('submit', addTransaction);

//initialize app
updateTransactionList();
updateSummary();

function addTransaction(e) {
    e.preventDefault();
    const description = descriptionElement.value.trim();
    const amount = parseFloat(amountElement.value);
    if (description === '' || isNaN(amount)) return;
transactions.push({
        id: generateID(),
        description,
        amount
})
localStorage.setItem('transactions', JSON.stringify(transactions));

updateTransactionList()
updateSummary()
transactionFormElement.reset();
}

function updateTransactionList() {
    transactionListElement.innerHTML = '';

    const sortedTransactions = [...transactions].reverse();

    sortedTransactions.forEach(transaction => {
        const transactionElement = createTransactionElement(transaction);
        transactionListElement.appendChild(transactionElement);
    });
}

function createTransactionElement(transaction) {
    const li = document.createElement('li');

    li.id = `transaction-${transaction.id}`;
    li.classList.add(
        'transaction',
        transaction.amount > 0 ? 'income' : 'expense'
    );

    const desc = document.createElement('span');
    desc.textContent = transaction.description;

    const value = document.createElement('span');
    value.textContent = formatCurrency(transaction.amount);

    const btn = document.createElement('button');
    btn.classList.add('delete-btn');
    btn.textContent = 'x';
    btn.addEventListener('click', () => removeTransaction(transaction.id));

    value.appendChild(btn);
    li.append(desc, value);

    return li;
}

function updateSummary(){
    const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0);
    const income = transactions
        .filter(transaction => transaction.amount > 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0);
    const expenses = transactions
        .filter(transaction => transaction.amount < 0)
        .reduce((acc, transaction) => acc + transaction.amount, 0);
    balanceElement.textContent = `$${balance.toFixed(2)}`;
    incomeElement.textContent = `$${income.toFixed(2)}`;
    expenseAmountElement.textContent = `$${Math.abs(expenses).toFixed(2)}`;
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}

function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    localStorage.setItem('transactions', JSON.stringify(transactions));
    updateTransactionList();
    updateSummary();
}

function generateID() {
    return crypto.randomUUID();
}

updateTransactionList();
updateSummary();
