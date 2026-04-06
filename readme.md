# Finance Dashboard UI

## Overview

This project is a simple and interactive **Finance Dashboard** built using frontend technologies. It allows users to track financial activity, view transactions, and understand spending patterns through visual insights.

The goal of this project is to demonstrate UI design, component structuring, state handling, and responsiveness.

---

##  Features

###  Dashboard Overview

* Displays **Total Balance, Income, and Expenses**
* **Pie Chart** for category-wise expense breakdown
* **Line Chart** for transaction trends over time

###  Transactions Section

* View all transactions with:

  * Date
  * Category
  * Amount
  * Type (Income/Expense)
* Features:

  *  Search by category
  *  Filter by type
  *  Sorted by latest date

###  Role-Based UI

* **Viewer**: Can only view data
* **Admin**: Can add transactions
* Role selection is stored using localStorage

### + Add Transaction

* Add new transactions with validation
* Data persists using **localStorage**
* Redirects back to dashboard after adding

###  Insights

* Displays **highest spending category**
* Handles empty state gracefully

###  Dark Mode

* Toggle dark mode on main dashboard
* Preference persists across pages using localStorage

### Responsive Design

* Works across desktop and mobile screens
* Flexible layout using CSS
* Charts resize based on screen width

---

##  Tech Stack

* HTML
* CSS
* JavaScript
* Chart.js

---

##  Project Structure

```
├── index.html      # Main dashboard
├── file.html       # Add transaction page
├── script.js       # Dashboard logic
├── add.js          # Add transaction logic
├── style.css       # Styling
```

---

##  How to Run

1. Download or clone the repository
2. Open `index.html` in your browser
3. Start using the dashboard

---

##  Data Handling

* Uses **localStorage** for storing:

  * Transactions
  * User role
  * Dark mode preference

---

##  Optional Enhancements Implemented

* Dark mode 🌙
* Data persistence 💾
* Responsive UI 📱

---

##  Notes

This project is built for evaluation purposes and focuses on frontend design and functionality rather than backend integration.

---