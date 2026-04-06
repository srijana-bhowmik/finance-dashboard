let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function addTransaction() {
  const date = document.getElementById("date").value;
  const category = document.getElementById("category").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const typeValue = document.getElementById("type").value;
  const type = typeValue ? typeValue.toLowerCase() : "";

  if (!date || !category || isNaN(amount) || !type) {
    alert("Please fill all fields correctly");
    return;
  }

  transactions.push({ date, category, amount, type });
  saveData();

  // redirect
  window.location.href = "index.html";
}

document
  .getElementById("addTransaction")
  .addEventListener("click", addTransaction);


if(localStorage.getItem("darkMode") === "enabled"){
  document.body.classList.add("dark");
}
