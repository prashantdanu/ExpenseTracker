





const headingElement = document.getElementById("heading");
headingElement.textContent = "Expense Tracker Dashboard";

const balanceElement = document.getElementById('balance');
balanceElement.textContent = '$5000';

const incomeElement =document.getElementById("income");
incomeElement.textContent = '$10000';

const expensesElement =document.getElementById('expenses');
expensesElement.textContent = '$4000';


let totalIncome = 10000;
let totalExpense = 4000;


function calculateBalance(income , expense) {
  return  income - expense;

}

const result = calculateBalance(totalIncome , totalExpense);

balanceElement.textContent = result;


const inputTitle = document.getElementById('title');
const inputAmount = document.getElementById('amount');
const inputForm = document.getElementById('type');

const transactionList = document.getElementById('transactionList');

const transactions = [];


const transacationForm = document.getElementById('transactionForm');
transacationForm.addEventListener('submit', (event) =>{
  event.preventDefault();

const title = inputTitle.value;
const amount = Number(inputAmount.value);
const type = inputForm.value;

const transaction = {
   // object property shorthand 
   title,
   amount,
   type
    // title: title,
    // amount: amount,
    // type: type
}

transactions.push(transaction);
console.log(transactions);


let listHTML = ``;
 
transactions.forEach((transaction) => {

  let sign;
  if(transaction.type === 'income'){
    sign = '+';
  }else {
    sign = '-';
  }

  listHTML += `
  
  <div id="transactionList">    
  ${transaction.title} 
  ${sign}${transaction.amount}
  </div>`;
  
});

document.getElementById('transactionList').innerHTML = listHTML;


  
});



