let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function summary(data){
    let balance = 0;
    let income = 0;
    let expense = 0;

    for(let i=0; i<data.length; i++){
        if(data[i].type === 'income'){
            income += data[i].amount;
        } else {
            expense += data[i].amount;
        }
    }

    balance = income - expense;
    document.getElementById('balance').innerText = `Balance: ₹${balance}`;
    document.getElementById('income').innerText = `Income: ₹${income}`;
    document.getElementById('expense').innerText = `Expense: ₹${expense}`;
}

document.getElementById('income').style.color = "green";
document.getElementById('expense').style.color = "red";

function displayTransactions(data) {
  const table = document.getElementById("tableBody");
  if (data.length === 0) {
  table.innerHTML = `<tr><td colspan="4">No transactions found</td></tr>`;
  return;
}
  let rows = "";
    for(let i=0; i<data.length; i++){
        rows += `
        <tr>
            <td>${data[i].date}</td>
            <td>${data[i].category}</td>
            <td>₹${data[i].amount}</td>
            <td>${data[i].type}</td>
        </tr>
        `;
    }
    table.innerHTML = rows;
}


function update(data){
  displayTransactions(data);
  summary(data);
  PieChart(data);
  LineChart(data);
  Insights(data);
}

function filterstransactions() {
  const search = document.getElementById("search").value.toLowerCase();
  const filter = document.getElementById("filter").value;
let filteredData = transactions.slice(); 

for(let i=0; i<filteredData.length; i++){
  if(!filteredData[i].category.toLowerCase().includes(search)){
      filteredData.splice(i, 1);
      i--;
  }
}

  if (filter !== "all") {
    filteredData = filteredData.filter(t => t.type === filter);
  }
  filteredData.sort((a, b) => new Date(b.date) - new Date(a.date));
  update(filteredData);
}

document.getElementById("search").addEventListener("input", filterstransactions);
document.getElementById("filter").addEventListener("change", filterstransactions);

let pieChartInstance;
let lineChartInstance;
function PieChart(data) {
    if(pieChartInstance){
        pieChartInstance.destroy();
    }

    if(data.length === 0){
        document.getElementById("pieChart").style.display = "none";
        return;
    }
    document.getElementById("pieChart").style.display = "block";

    let category = {};

    for(let i=0; i<data.length; i++){
        if(data[i].type === "expense"){
            category[data[i].category] = (category[data[i].category] || 0) + data[i].amount;
        }
    } 

    const labels = Object.keys(category);
    const values = Object.values(category);

    pieChartInstance = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{ data: values }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true 
        }
    });
}

function LineChart(data) {
    if(lineChartInstance){
        lineChartInstance.destroy();
    }   

    if(data.length === 0){
        document.getElementById("lineChart").style.display = "none";
        return;
    }
    document.getElementById("lineChart").style.display = "block";

    const labels = data.map(t => t.date);
    const values = data.map(t => t.amount);

    lineChartInstance = new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
            labels: labels,
            datasets: [{
                label: "Amount",
                data: values
            }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: true 
        }
    });
}

if (document.getElementById("balance")) {
  update(transactions);
}

function Insights(data) {
  let category = {};
  for (let i = 0; i < data.length; i++) {
    let t = data[i];
    if (t.type === "expense") {
      if (category[t.category]) {
        category[t.category] += t.amount;
      } else {
        category[t.category] = t.amount;
      }
    }
  }
  let maxCategory = "";
  let maxAmount = 0;
  for (let key in category) {
    if (category[key] > maxAmount) {
      maxAmount = category[key];
      maxCategory = key;
    }
  }
  if(maxAmount === 0){
  document.getElementById("insight").innerText = "No expenses yet";
  return;
}
  document.getElementById("insight").innerText = `Highest Expense Category: ${maxCategory} (₹${maxAmount})`;
}

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

//  Role-based access control
const roleSelect = document.getElementById("role");  
const addBtn = document.getElementById("goToAddPage");
addBtn.addEventListener("click", () => {
  window.location.href = "file.html";
});
// const form = document.querySelector(".form");
// addBtn.addEventListener("click", () => {
//   form.style.display = "block";
// });
// document
//   .getElementById("submitTransaction")
//   .addEventListener("click", addTransaction);
function applyRole() {
  const savedRole = localStorage.getItem("role") || "viewer";
  roleSelect.value = savedRole;

  if (savedRole === "admin") {
    addBtn.style.display = "block";
  } else {
    addBtn.style.display = "none";
  }
}
function setRole() {
  const selectedRole = roleSelect.value;
  localStorage.setItem("role", selectedRole);
  applyRole();
}
applyRole();
roleSelect.addEventListener("change", setRole);

// function goToAddPage() {
//   window.location.href = "add.html";
// }

addBtn.addEventListener("click", goToAddPage);

if (document.getElementById("balance")) {
  update(transactions);
}


const checkbox = document.getElementById("checkbox");

// persist darkmode

checkbox.addEventListener("change", () => {
  if (checkbox.checked) {
    document.body.classList.add("dark");
    localStorage.setItem("darkMode", "enabled");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("darkMode", "disabled");
  }
});
