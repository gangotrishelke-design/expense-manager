import { useState, useEffect } from 'react'
import './App.css'
import {Routes,Route} from 'react-router-dom'
import Navbar from './components/Navbar';
import Home from './Pages/Home';
import Dashboard from './Pages/Dashboard';
import Transactions from './Pages/Transactions';
import Budget from './Pages/Budget';
import Analytics from './Pages/Analytics';
import Goals from './Pages/Goals';

function App() {

  const[title, setTitle] = useState("");
  const[amount, setAmount] = useState("");
  const[type, setType] = useState("");
  const[category, setCategory] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [editId, setEditId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [fromDate, setFromDate] = useState(""); 
  const [toDate, setToDate] = useState("");
  const [sort, setSort] = useState("");
  const [showBudgetPlanner, setShowBudgetPlanner] = useState(false);
  const [newBudgetCategory, setNewBudgetCategory] = useState("");
  const [budgetNotification, setBudgetNotification] = useState(null);

  const today = new Date();
  const date = today.toISOString().slice(0, 10);

  const [selectedDate, setSelectedDate] = useState(date);

  const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];

const currentYear = new Date().getFullYear();

const monthOptions = months.map((month, index) => ({
  value: `${currentYear}-${String(index + 1).padStart(2, "0")}`,
  label: `${month} ${currentYear}`
}));

const [selectedMonth, setSelectedMonth] = useState(() => {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");

  return `${year}-${month}`;
});

const [monthlyIncome, setMonthlyIncome] = useState(() => {
  const savedBudget = localStorage.getItem("budgetData");

  if (savedBudget) {
    return JSON.parse(savedBudget).monthlyIncome || "";
  }

  return "";
});

const [budgetPlan, setBudgetPlan] = useState(() => {
  const savedBudget = localStorage.getItem("budgetData");

  if (savedBudget) {
    return JSON.parse(savedBudget).budgetPlan || [];
  }

  return [];
});

const [budgetType, setBudgetType] = useState(() => {
  const savedBudget = localStorage.getItem("budgetData");

  if (savedBudget) {
    return JSON.parse(savedBudget).budgetType || "";
  }

  return "";
});

  const categories = {
    Income : ["Salary","Freelance", "Bonus","Other"],
    Expense: ["Groceries","Rent","Education","Travel","Hospital","Bills","Shopping","Other"],
    Saving: ["Emergency Fund", "Goal Saving", "Other"],
    Investment: ["Mutual Fund","SIP","Stocks","Other"]
  }

  const sortOptions = [
  "Newest First",
  "Oldest First",
  "Amount: High → Low",
  "Amount: Low → High"
];

const [customBudget, setCustomBudget] = useState(() => {
  const savedBudget = localStorage.getItem("budgetData");

  if (savedBudget) {
    return (
      JSON.parse(savedBudget).customBudget || {
        Housing: "",
        Groceries: "",
        Bills: "",
        Travel: "",
        Personal: "",
        Savings: "",
        Investment: "",
        Buffer: ""
      }
    );
  }

  return {
    Housing: "",
    Groceries: "",
    Bills: "",
    Travel: "",
    Personal: "",
    Savings: "",
    Investment: "",
    Buffer: ""
  };
});

const [budgetCategories, setBudgetCategories] = useState(() => {
  const savedBudget = localStorage.getItem("budgetData");

  if (savedBudget) {
    return (
      JSON.parse(savedBudget).budgetCategories || [
        "Housing",
        "Groceries",
        "Bills",
        "Travel",
        "Personal",
        "Savings",
        "Investment",
        "Buffer"
      ]
    );
  }

  return [
    "Housing",
    "Groceries",
    "Bills",
    "Travel",
    "Personal",
    "Savings",
    "Investment",
    "Buffer"
  ];
});

const [transactions, setTransactions] = useState(() => {
  const savedTransactions = localStorage.getItem("transactions");

  if (savedTransactions) {
    return JSON.parse(savedTransactions);
  }

  return [];
});

useEffect(() => {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}, [transactions]);

useEffect(() => {
  localStorage.setItem(
    "budgetData",
    JSON.stringify({
      monthlyIncome,
      budgetPlan,
      budgetType,
      customBudget,
      budgetCategories
    })
  );
}, [
  monthlyIncome,
  budgetPlan,
  budgetType,
  customBudget,
  budgetCategories
]);

  const addTransactions = () =>{

if (!title.trim()) {
  alert("Please enter a title.");
  return;
}

if (!amount || Number(amount) <= 0) {
  alert("Please enter a valid amount.");
  return;
}

if (!type) {
  alert("Please select a transaction type.");
  return;
}

if (!category) {
  alert("Please select a category.");
  return;
}

if (category === "Other" && !customCategory.trim()) {
  alert("Please enter a custom category.");
  return;
}

if (!selectedDate) {
  alert("Please select a date.");
  return;
}

         const newTransactions = { 
           id: Date.now(),
           title,
           amount: Number(amount),
           type,
           category,
           customCategory,
           date: selectedDate
        }
        setTransactions(prev => [...prev, newTransactions ])

        if (type === "Expense") {

    const budgetCategory =
    Object.keys(budgetCategoryMap).find(
      (key) => budgetCategoryMap[key] === category
    ) || category;

  const budget = budgetPlan.find(
    (item) => item.category === budgetCategory
  );

   if (budget) {

    const previousSpent = getCategorySpent(budgetCategory);

    const newSpent = previousSpent + Number(amount);

     const usagePercentage = (newSpent / budget.amount) * 100;

     if (usagePercentage >= 85) {
    setBudgetNotification({
      category: budgetCategory,
      percentage: usagePercentage,
      spent: newSpent,
      budget: budget.amount
    });

     setTimeout(() => {
       setBudgetNotification(null);
      }, 5000);
   }
}
}
  }

  const deleteTransaction = (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this transaction?"
  );

  if (!confirmDelete) {
    return;
  }

  setTransactions(
    transactions.filter((transaction) => transaction.id !== id)
  );
};

  const incomeTransactions = transactions.filter(
  (transaction) => transaction.type === "Income"
);

const totalIncome = incomeTransactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);

const expenseTransactions = transactions.filter(
   (transaction) => transaction.type === 'Expense'
)

const totalExpense = expenseTransactions.reduce((total, transaction)=>{
   return total + transaction.amount;
},0)

const savingTransations = transactions.filter(
 (transaction) => transaction.type === "Saving" )

 const totalSaving = savingTransations.reduce((total, transaction) =>{
  return total + transaction.amount;
 },0)

 const investmentTransactions = transactions.filter(
  (transaction) => transaction.type === 'Investment'
 )

 const totalInvestment = investmentTransactions.reduce((total, transaction) =>{
  return total + transaction.amount;
 },0)

   const totalPlanned = budgetPlan.reduce(
    (total, item) => total + item.amount,
    0
  );

  const remainingAmount = Number(monthlyIncome) - totalPlanned;

  const monthlyTransactions = transactions.filter((transaction) => {
  return (
    selectedMonth === "all" ||
    transaction.date.startsWith(selectedMonth)
  );
});

const monthlyIncomeTransactions = monthlyTransactions.filter((transaction) => {
  return transaction.type === "Income";
});

const totalMonthlyIncome = monthlyIncomeTransactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);

const monthlyExpenseTransactions = monthlyTransactions.filter((transaction) => {
  return transaction.type === "Expense";
});

const totalMonthlyExpense = monthlyExpenseTransactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);

const monthlySavingTransactions = monthlyTransactions.filter((transaction) => {
  return transaction.type === "Saving";
});

const totalMonthlySaving = monthlySavingTransactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);

const monthlyInvestmentTransactions = monthlyTransactions.filter((transaction) => {
  return transaction.type === "Investment";
});

const totalMonthlyInvestment = monthlyInvestmentTransactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);

const monthlyBalance =
  totalMonthlyIncome -
  totalMonthlyExpense -
  totalMonthlySaving -
  totalMonthlyInvestment;

 const filteredTransactions = transactions.filter((transaction) => {
   return transaction.title.toLowerCase().includes( search.toLowerCase())
                                &&
          (typeFilter === "all" || transaction.type === typeFilter) 
                                &&
          (categoryFilter === "all" || transaction.category === categoryFilter)
                                &&
          (fromDate === "" || transaction.date >= fromDate)
                                &&
          (toDate === "" || transaction.date <= toDate);

});

  const sortedTransactions = [...filteredTransactions];

  if (sort === "Newest First") {
  sortedTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));
} else if (sort === "Oldest First") {
  sortedTransactions.sort((a, b) => new Date(a.date) - new Date(b.date));
} else if (sort === "Amount: High → Low") {
  sortedTransactions.sort((a, b) => b.amount - a.amount);
} else if (sort === "Amount: Low → High") {
  sortedTransactions.sort((a, b) => a.amount - b.amount);
}

const handleEdit = (transaction) => {
  setEditId(transaction.id)  
  setTitle(transaction.title);
  setAmount(transaction.amount);
  setType(transaction.type);
  setCategory(transaction.category);
  setCustomCategory(transaction.customCategory);
   setSelectedDate(transaction.date);
}

 const handleSubmit = (e) => {
  e.preventDefault();

  if (Number(amount) <= 0) {
  alert("Amount must be greater than 0");
  return;
}

if (category === "Other" && customCategory.trim() === "") {
  alert("Please enter a custom category");
  return;
}

  if (editId) {

    const updatedTransactions = transactions.map((transaction) => {

      if (transaction.id === editId) {
        return {
          id: transaction.id,
          title: title,
          amount: Number(amount),
          category: category,
          type: type,
          customCategory: customCategory,
          date: selectedDate
        };
      } else {
        return transaction;
      }

    });

    setTransactions(updatedTransactions);

  } else {

    addTransactions();

  }

  // reset values
  setTitle("");
  setAmount("");
  setCategory("");
  setCustomCategory("");
  setType("");
  setEditId(null);
  setSelectedDate(date);
};

const handleCancelEdit = () => {
  setTitle("");
  setAmount("");
  setCategory("");
  setCustomCategory("");
  setType("");
  setEditId(null);
  setSelectedDate(date);
}

const createBudgetPlan =()=>{

      if(monthlyIncome === "" || Number(monthlyIncome) <= 0){
        alert("Please enter a valid monthly income");
        return;
      }

      const hasNegativeAmount = Object.values(customBudget).some(
          (value) => Number(value) < 0
        );

       if (hasNegativeAmount) {
         alert("Budget amounts cannot be negative.");
         return;
        }

      const income = Number (monthlyIncome);
      const housing = income * 0.30;
      const groceries = income * 0.10;
      const bills = income * 0.10;
      const travel = income * 0.05;
      const personal = income * 0.05;
      const savings = income * 0.15;
      const investment = income * 0.15;
      const buffer = income * 0.10; 
      
      const plan = [
    { category: "Housing", amount: housing, percentage: 30 },
  { category: "Groceries", amount: groceries, percentage: 10 },
  { category: "Bills", amount: bills, percentage: 10 },
  { category: "Travel", amount: travel, percentage: 5 },
  { category: "Personal / Shopping", amount: personal, percentage: 5 },
  { category: "Savings", amount: savings, percentage: 15 },
  { category: "Investment", amount: investment, percentage: 15 },
  { category: "Buffer / Other", amount: buffer, percentage: 10 }
  ];

  setBudgetPlan(plan);
}

const createCustomBudget = () => {

 if (monthlyIncome === "" || Number(monthlyIncome) <= 0) {
    alert("Please enter a valid monthly income");
    return;
  }

  const hasNegativeAmount = Object.values(customBudget).some(
    (value) => Number(value) < 0
  );

  if (hasNegativeAmount) {
    alert("Budget amounts cannot be negative.");
    return;
  }

const customTotal = budgetCategories.reduce(
  (total, category) => total + Number(customBudget[category] || 0),
  0
);

  if(customTotal > Number(monthlyIncome)){
    alert("Your planned budget exceeds your monthly income.");
    return;
  }
     const plan = budgetCategories.map((category) => ({
  category: category,
  amount: Number(customBudget[category] || 0)
}));
    
  setBudgetPlan(plan);
};

const formatAmount = (amount) => {
  return Number(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 0
  });
};

const addBudgetCategory = () => {
  const categoryName = newBudgetCategory.trim();

  if (categoryName === "") {
    alert("Please enter a category name.");
    return;
  }

  if (budgetCategories.includes(categoryName)) {
    alert("This category already exists.");
    return;
  }

  setBudgetCategories((prev) => [
    ...prev,
    categoryName
  ]);

  setCustomBudget((prev) => ({
    ...prev,
    [categoryName]: ""
  }));

  setNewBudgetCategory("");
};

const budgetCategoryMap = {
  Housing: "Rent",
  "Personal / Shopping": "Shopping",
  "Buffer / Other": "Other",
  "Savings": "Saving"
};


const getCategorySpent = (category) => {
  const transactionCategory = budgetCategoryMap[category] || category;

  let transactionType = "Expense";

  if (category === "Savings") {
    transactionType = "Saving";
  } else if (category === "Investment") {
    transactionType = "Investment";
  }

  return transactions
    .filter((transaction) => {
      const actualCategory =
        transaction.category === "Other"
          ? transaction.customCategory
          : transaction.category;

      return (
        transaction.type === transactionType &&
        actualCategory === transactionCategory &&
        transaction.date.startsWith(selectedMonth)
      );
    })
    .reduce((total, transaction) => {
      return total + Number(transaction.amount || 0);
    }, 0);
};
  return (
    <>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
           
           <Navbar />
{budgetNotification && (
  <div className="fixed right-6 top-6 z-50 w-80 rounded-2xl border border-orange-200 bg-orange-50 p-4 shadow-lg">

    <div className="flex items-start justify-between">
      <p className="font-semibold text-gray-800">
         {budgetNotification.percentage >= 100
           ? "🔴 Over Budget"
           : "🟠 Budget Warning"}
      </p>

      <button
        onClick={() => setBudgetNotification(null)}
        className="text-lg text-gray-400 transition hover:text-gray-700"
      >
        ×
      </button>
    </div>

    <p className="mt-1 text-sm text-gray-600">
      {budgetNotification.percentage >= 100
  ? `Your ${budgetNotification.category} budget is over budget.`
  : `Your ${budgetNotification.category} budget is ${budgetNotification.percentage.toFixed(0)}% used.`}
    </p>

    <p className="mt-1 text-sm text-gray-600">
      ₹{formatAmount(budgetNotification.spent)} of ₹
      {formatAmount(budgetNotification.budget)} spent.
    </p>

  </div>
)}
           <Routes>
              <Route path="/" element={<Home />} />
               <Route
                path="/dashboard"
                element={
            <Dashboard
              transactions={transactions}
              totalMonthlyIncome={totalMonthlyIncome}
              totalMonthlyExpense={totalMonthlyExpense}
              totalMonthlySaving={totalMonthlySaving}
              totalMonthlyInvestment={totalMonthlyInvestment}
              monthlyBalance={monthlyBalance}
              selectedMonth={selectedMonth}
              setSelectedMonth={setSelectedMonth}
              budgetPlan={budgetPlan}
              totalPlanned={totalPlanned}
              remainingAmount={remainingAmount}
              monthlyIncome={monthlyIncome}
              formatAmount={formatAmount}
              getCategorySpent={getCategorySpent}
               monthOptions={monthOptions}
               budgetCategoryMap={budgetCategoryMap}
          />
     }
/>
               <Route
                 path="/transactions"
                element={<Transactions
                     transactions={transactions}
                     title={title}
      setTitle={setTitle}
      amount={amount}
      setAmount={setAmount}
      type={type}
      setType={setType}
      category={category}
      setCategory={setCategory}
      customCategory={customCategory}
      setCustomCategory={setCustomCategory}
      handleSubmit={handleSubmit}
      editId={editId}
      handleCancelEdit={handleCancelEdit}
      categories={categories}
      search={search}
      setSearch={setSearch}
      typeFilter={typeFilter}
      setTypeFilter={setTypeFilter}
      categoryFilter={categoryFilter}
      setCategoryFilter={setCategoryFilter}
      fromDate={fromDate}
      setFromDate={setFromDate}
      toDate={toDate}
      setToDate={setToDate}
      sort={sort}
      setSort={setSort}
      sortOptions={sortOptions}
      filteredTransactions={sortedTransactions}
      expandedId={expandedId}
      setExpandedId={setExpandedId}
      handleEdit={handleEdit}
      deleteTransaction={deleteTransaction}
      selectedMonth={selectedMonth}
      selectedDate={selectedDate}
      setSelectedDate={setSelectedDate}
      />}
      />
      <Route
         path="/budget"
        element={<Budget
      showBudgetPlanner={showBudgetPlanner}
      setShowBudgetPlanner={setShowBudgetPlanner}
      monthlyIncome={monthlyIncome}
      setMonthlyIncome={setMonthlyIncome}
      budgetType={budgetType}
      setBudgetType={setBudgetType}
      budgetPlan={budgetPlan}
      customBudget={customBudget}
      setCustomBudget={setCustomBudget}
      newBudgetCategory={newBudgetCategory}
      setNewBudgetCategory={setNewBudgetCategory}
      budgetCategories={budgetCategories}
      addBudgetCategory={addBudgetCategory}
      createBudgetPlan={createBudgetPlan}
      createCustomBudget={createCustomBudget}
      formatAmount={formatAmount}
      totalPlanned={totalPlanned}
      remainingAmount={remainingAmount}
       monthOptions={monthOptions}
    />}
    />

    <Route
  path="/analytics"
  element={
    <Analytics
      transactions={transactions}
      selectedMonth={selectedMonth}
      setSelectedMonth={setSelectedMonth}
      monthOptions={monthOptions}
    />
  }
/>

   <Route
    path="/goals"
    element={<Goals />}
   />

  </Routes>
        </div>
    </>
  )
}

export default App
