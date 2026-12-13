

const headingElement = document.getElementById("heading");
headingElement.textContent = "Expense Tracker Dashboard";

const balanceElement = document.getElementById('balance');
balanceElement.textContent = '$5000';

const incomeElement =document.getElementById("income");
incomeElement.textContent = '$10000';

const expensesElement =document.getElementById('expenses');
expensesElement.textContent = '$4000';


document.getElementById('addTransaction').addEventListener('click', () =>{
  console.log('clicked');
  
});


let totalIncome = 10000;
let totalExpense = 4000;


function calculateBalance(income , expense) {
  return  income - expense;

}

const result = calculateBalance(totalIncome , totalExpense);

balanceElement.textContent = result;


