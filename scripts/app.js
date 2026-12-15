const headingElement = document.getElementById("heading");
headingElement.textContent = "Expense Tracker Dashboard";

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expensesElement = document.getElementById("expenses");

const inputTitle = document.getElementById("title");
const titleError = document.getElementById("titleError");
const inputAmount = document.getElementById("amount");
const amountError = document.getElementById("amountError");
const inputForm = document.getElementById("type");

const transactionList = document.getElementById("transactionList");
const transactionCount = document.getElementById("transactionCount");
const transactionForm = document.getElementById("transactionForm");

let transactions = [];

function saveToLocalStorage(){
  localStorage.setItem('transactions' , JSON.stringify(transactions));
}

function loadFromLocalStorage(){
  const savedData = localStorage.getItem('transactions');
  if(savedData===null){
    return [];
  }

  return JSON.parse(savedData);

}

transactions = loadFromLocalStorage();

function calculateBalance(income, expense) {
  return income - expense;
}

function formatMoney(amount) {
  return `$${amount.toFixed(2)}`;
}

function calculateTotals() {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((transaction) => {
    if (transaction.type === "income") {
      totalIncome += transaction.amount;
    } else {
      totalExpense += transaction.amount;
    }
  });

  const balance = calculateBalance(totalIncome, totalExpense);

  balanceElement.textContent = formatMoney(balance);
  incomeElement.textContent = formatMoney(totalIncome);
  expensesElement.textContent = formatMoney(totalExpense);
}

function displayTransaction() {
  transactionCount.textContent =
    `${transactions.length} ${transactions.length === 1 ? "entry" : "entries"}`;

  if (transactions.length === 0) {
    transactionList.innerHTML =
      '<p class="empty-state">No transactions yet. Add your first transaction.</p>';
    return;
  }

  transactionList.innerHTML = "";

  transactions.forEach((transaction) => {
    const item = document.createElement("div");
    item.className = `transaction-item ${transaction.type}`;
    item.dataset.id = transaction.id;

    const details = document.createElement("div");
    details.className = "transaction-details";

    const title = document.createElement("p");
    title.className = "transaction-title";
    title.textContent = transaction.title;

    const type = document.createElement("span");
    type.className = "transaction-type";
    type.textContent = transaction.type === "income" ? "Income" : "Expense";

    const amount = document.createElement("p");
    amount.className = "transaction-amount";
    const sign = transaction.type === "income" ? "+" : "−";
    amount.textContent = `${sign}${formatMoney(transaction.amount)}`;

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${transaction.title}`);

    details.append(title, type);
    item.append(details, amount, deleteButton);
    transactionList.append(item);
  });
}

function clearErrors() {
  titleError.textContent = "";
  amountError.textContent = "";
  inputTitle.classList.remove("input-error");
  inputAmount.classList.remove("input-error");
}

transactionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();

  const title = inputTitle.value.trim();
  const rawAmount = inputAmount.value.trim();
  const amount = Number(rawAmount);
  const type = inputForm.value;

  if (title === "") {
    titleError.textContent = "Please enter a title.";
    inputTitle.classList.add("input-error");
    inputTitle.focus();
    return;
  }

  if (rawAmount === "" || !Number.isFinite(amount) || amount <= 0) {
    amountError.textContent = "Please enter an amount greater than zero.";
    inputAmount.classList.add("input-error");
    inputAmount.focus();
    return;
  }

  const transaction = {
    id: Date.now(),
    title,
    amount,
    type
  };

  transactions.push(transaction);

  saveToLocalStorage();

  displayTransaction();
  calculateTotals();

  transactionForm.reset();
  clearErrors();
  inputTitle.focus();
});

inputTitle.addEventListener("input", () => {
  titleError.textContent = "";
  inputTitle.classList.remove("input-error");
});

inputAmount.addEventListener("input", () => {
  amountError.textContent = "";
  inputAmount.classList.remove("input-error");
});

transactionList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete-btn")) {
    const transactionElement = event.target.closest(".transaction-item");
    const transactionId = Number(transactionElement.dataset.id);

    const transactionIndex = transactions.findIndex((transaction) => {
      return transaction.id === transactionId;
    });

    if (transactionIndex !== -1) {
      transactions.splice(transactionIndex, 1);

      saveToLocalStorage();
      displayTransaction();
      calculateTotals();

    
    }
  }
});


displayTransaction();
calculateTotals();


