

const heading = document.getElementById("heading");
heading.textContent = "Expense Tracker Dashboard";

const balance = document.getElementById('balance');
balance.textContent = '$5000';

const income =document.getElementById("income");
income.textContent = '$10000';

const expense =document.getElementById('expenses');
expense.textContent = '$5000';


document.getElementById('addTransaction').addEventListener('click', () =>{
  console.log('clicked');
  
});


function calculateBalance(income , expense) {
  return  income - expense;

}

const result = calculateBalance(10000,7000);
console.log(result);

