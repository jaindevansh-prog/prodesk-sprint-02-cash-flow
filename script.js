const salaryInput = document.getElementById("salary");
const expenseNameInput = document.getElementById("expenseName");
const expenseAmountInput = document.getElementById("expenseAmount");
const addBtn = document.getElementById("addBtn");

const salaryValue = document.getElementById("salaryValue");
const expenseValue = document.getElementById("expenseValue");
const balanceValue = document.getElementById("balanceValue");

const expenseList = document.getElementById("expenseList");
const errorMsg = document.getElementById("errorMsg");

let totalExpenses = 0;
let expenses = [];
let chart;

addBtn.addEventListener("click", function () {

    let salary = Number(salaryInput.value);
    let expenseName = expenseNameInput.value;
    let expenseAmount = Number(expenseAmountInput.value);

    if (
        salary <= 0 ||
        expenseName === "" ||
        expenseAmount <= 0
    ) {
        errorMsg.innerText = "Please enter valid values";
        return;
    }

    errorMsg.innerText = "";

    totalExpenses += expenseAmount;

    let balance = salary - totalExpenses;

    salaryValue.innerText = salary;
    expenseValue.innerText = totalExpenses;
    balanceValue.innerText = balance;

    let li = document.createElement("li");

let deleteBtn = document.createElement("button");

li.innerHTML = "<span>" + expenseName + " - ₹" + expenseAmount + "</span>";
deleteBtn.innerText = "Delete";
deleteBtn.classList.add("delete-btn");


deleteBtn.addEventListener("click", function () {

    totalExpenses -= expenseAmount;

    expenseValue.innerText = totalExpenses;

    balanceValue.innerText = salary - totalExpenses;

    li.remove();

    expenses = expenses.filter(function(exp){
    return !(exp.name === expenseName &&
             exp.amount === expenseAmount);
});

    saveData();
    updateChart();
});

li.appendChild(deleteBtn);

expenseList.appendChild(li);

    expenses.push({
    name: expenseName,
    amount: expenseAmount
});

saveData();
updateChart();

    expenseNameInput.value = "";
    expenseAmountInput.value = "";
});
function saveData() {
    localStorage.setItem("salary", salaryInput.value);
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

window.onload = function () {

    let savedSalary = localStorage.getItem("salary");
    let savedExpenses = JSON.parse(localStorage.getItem("expenses"));

    if(savedSalary){
        salaryValue.innerText = savedSalary;
        salaryInput.value = savedSalary;
    }

    if(savedExpenses){

        expenses = savedExpenses;

        let total = 0;

        expenses.forEach(function(item){

            total += item.amount;

            let li = document.createElement("li");

li.innerHTML = "<span>" + item.name + " - ₹" + item.amount + "</span>";

let deleteBtn = document.createElement("button");
deleteBtn.innerText = "Delete";
deleteBtn.classList.add("delete-btn");

deleteBtn.addEventListener("click", function () {

    totalExpenses -= item.amount;

    expenseValue.innerText = totalExpenses;

    balanceValue.innerText =
        Number(salaryInput.value) - totalExpenses;

    li.remove();

    expenses = expenses.filter(function(exp){
        return !(exp.name === item.name && exp.amount === item.amount);
    });

    saveData();
    updateChart();
});

li.appendChild(deleteBtn);

expenseList.appendChild(li);

        });

        expenseValue.innerText = total;
        balanceValue.innerText = savedSalary - total;

        totalExpenses = total;
        updateChart();

    }
};
function updateChart() {

    let salary = Number(salaryInput.value);

    let labels = ["Expenses", "Remaining Balance"];

    let data = [
        totalExpenses,
        salary - totalExpenses
  ];
    if(chart){
        chart.destroy();
    }

    let ctx = document.getElementById("expenseChart").getContext("2d");

    chart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: labels,
        datasets: [{
            data: data
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

}