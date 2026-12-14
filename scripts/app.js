
const headingElement = document.getElementById("heading");
headingElement.textContent = "Expense Tracker Dashboard";

const balanceElement = document.getElementById('balance');
const incomeElement =document.getElementById("income");
const expensesElement =document.getElementById('expenses');


const inputTitle = document.getElementById('title');
const titleError = document.getElementById('titleError');
const inputAmount = document.getElementById('amount');
const amountError = document.getElementById('amountError');

const inputForm = document.getElementById('type');

const transactionList = document.getElementById('transactionList');
const transactions = [];


// calculate balance 

function calculateBalance(income , expense){
  return income - expense;
}


// calculate income , expense and balance

function calculateTotals() {

let totalIncome = 0;
let totalExpense = 0;


 transactions.forEach((transaction) =>{
  if(transaction.type === 'income' ){
    totalIncome += transaction.amount;

  }else {
    totalExpense += transaction.amount;
  }


 });


const balance = calculateBalance(totalIncome , totalExpense);

balanceElement.textContent = balance;
incomeElement.textContent = totalIncome;
expensesElement.textContent = totalExpense;



}




// display all transaction 

function displayTransaction(){

    let listHTML = ``;
      
      transactions.forEach((transaction) => {
                let sign;
          if(transaction.type === 'income'){
            sign = '+';
          }else {
            sign = '-';
          }

        listHTML += `
        
        <div class="transaction-item"  data-id="${transaction.id}">
         ${transaction.title} 
        ${sign}${transaction.amount}

         <button class="delete-btn">Delete</button>

        </div>   
        `;

      });
        

transactionList.innerHTML = listHTML;

}


// form submission

const transacationForm = document.getElementById('transactionForm');
transacationForm.addEventListener('submit', (event) =>{
  event.preventDefault();

const title = inputTitle.value;
const amount = Number(inputAmount.value);
const type = inputForm.value;

titleError.textContent = '';
amountError.textContent = '';

if(title.trim() === ''){
 titleError.textContent = 'please enter a title';
  return;
}
else if(amount <= 0){
  amountError.textContent = 'please enter amount';
  return;
}
else if(isNaN(amount)){
  amountError.textContent = 'please enter a valid number';
  return;
}

const transaction = {
   // object property shorthand 
   id: Date.now(),
   title,
   amount,
   type
    // title: title,
    // amount: amount,
    // type: type
};

transactions.push(transaction);
console.log(transactions);

displayTransaction();
calculateTotals();

transacationForm.reset();
  
});

inputTitle.addEventListener('input', () =>{
  titleError.textContent = '';
})

inputAmount.addEventListener('input', () => {

    amountError.textContent = '';

});

// delete event listener

transactionList.addEventListener('click', (event) => {

  if(event.target.classList.contains('delete-btn')){
    const transactionElement = event.target.parentElement;
    const transactionId = Number(transactionElement.dataset.id);

    const transactionIndex = transactions.findIndex((transaction) => {
    return transaction.id === transactionId;

}); 

   transactions.splice(transactionIndex, 1);
    displayTransaction();
    calculateTotals();

  }

});




