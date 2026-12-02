import { Link } from "react-router-dom";

function Dashboard({
  transactions,
  totalMonthlyIncome,
  totalMonthlyExpense,
  totalMonthlySaving,
  totalMonthlyInvestment,
  monthlyBalance,
  selectedMonth,
  setSelectedMonth,
  budgetPlan,
  totalPlanned,
  remainingAmount,
  monthlyIncome,
  formatAmount,
  getCategorySpent,
  monthOptions,
  budgetCategoryMap
}) {
  const getAmountColor = (type) => {
    if (type === "Income") {
      return "text-emerald-600";
    } else if (type === "Expense") {
      return "text-red-600";
    } else if (type === "Saving") {
      return "text-blue-600";
    } else if (type === "Investment") {
      return "text-purple-600";
    } else {
      return "text-slate-600";
    }
  };

  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

    const budgetStatusCategories = [
  ...budgetPlan.map((budget) => budget.category),
];

const transactionToBudgetMap = Object.fromEntries(
  Object.entries(budgetCategoryMap).map(
    ([budgetCategory, transactionCategory]) => [
      transactionCategory,
      budgetCategory,
    ]
  )
);

const expenseCategories = transactions
  .filter(
    (transaction) =>
      transaction.type === "Expense" &&
      transaction.date.startsWith(selectedMonth)
  )
  .map((transaction) =>
    transaction.category === "Other"
      ? transaction.customCategory
      : transaction.category
  );

const allBudgetStatusCategories = [
  ...new Set([
    ...budgetStatusCategories,
    ...expenseCategories.map(
      (category) => transactionToBudgetMap[category] || category
    ),
  ]),
];

  return (
    <main className="w-full px-6 py-8 sm:px-10 lg:px-14 xl:px-16">
      <div className="w-full">

        {/* Header */}
        <div className="flex flex-col gap-5 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">
              Financial Overview
            </p>

            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor your income, spending, budget, and financial progress.
            </p>
          </div>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100 sm:w-auto"
          >
            <option value="all">All Months</option>

            {monthOptions.map((month) => (
             <option key={month.value} value={month.value}>
                {month.label}
             </option>
            ))}
          </select>
        </div>

        {/* Monthly Summary */}
        <section className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Monthly Summary
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your financial activity for the selected period.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

            {/* Income */}
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/80 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-100/50">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-emerald-700">
                    Monthly Income
                  </p>

                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-800">
                    ₹{formatAmount(totalMonthlyIncome)}
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                  ↑
                </span>
              </div>
            </div>

            {/* Expense */}
            <div className="rounded-2xl border border-red-100 bg-red-50/80 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-red-100/50">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-red-700">
                    Monthly Expense
                  </p>

                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-800">
                    ₹{formatAmount(totalMonthlyExpense)}
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                  ↓
                </span>
              </div>
            </div>

            {/* Saving */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/80 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100/50">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-700">
                    Monthly Saving
                  </p>

                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-800">
                    ₹{formatAmount(totalMonthlySaving)}
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                  💰
                </span>
              </div>
            </div>

            {/* Investment */}
            <div className="rounded-2xl border border-purple-100 bg-purple-50/80 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-100/50">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-purple-700">
                    Monthly Investment
                  </p>

                  <p className="mt-3 text-2xl font-bold tracking-tight text-slate-800">
                    ₹{formatAmount(totalMonthlyInvestment)}
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                  📈
                </span>
              </div>
            </div>

            {/* Balance */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Monthly Balance
                  </p>

                  <p
                    className={`mt-3 text-2xl font-bold tracking-tight ${
                      monthlyBalance >= 0
                        ? "text-slate-800"
                        : "text-red-600"
                    }`}
                  >
                    ₹{formatAmount(monthlyBalance)}
                  </p>
                </div>

                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-lg">
                  💳
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* Budget Overview */}
        <section className="mt-10">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Budget Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                See how your monthly budget is planned.
              </p>
            </div>

            {budgetPlan.length > 0 && (
              <Link
                to="/budget"
                className="hidden text-sm font-semibold text-blue-600 transition hover:text-blue-700 sm:block"
              >
                View Budget →
              </Link>
            )}
          </div>

          {budgetPlan.length === 0 ? (
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold text-slate-800">
                  No budget created yet
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Create a monthly budget to start planning your income.
                </p>
              </div>

              <Link
                to="/budget"
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
              >
                Create Budget →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              {/* Monthly Income */}
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                <p className="text-sm font-medium text-emerald-700">
                  Monthly Income
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-800">
                  ₹{formatAmount(monthlyIncome)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Income available for planning
                </p>
              </div>

              {/* Planned */}
              <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
                <p className="text-sm font-medium text-blue-700">
                  Total Planned
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-800">
                  ₹{formatAmount(totalPlanned)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Amount assigned across categories
                </p>
              </div>

              {/* Remaining */}
              <div className="rounded-2xl border border-orange-100 bg-orange-50 p-5">
                <p className="text-sm font-medium text-orange-700">
                  Remaining
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-800">
                  ₹{formatAmount(remainingAmount)}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Amount not assigned to a budget
                </p>
              </div>

            </div>
          )}
        </section>

        {/* Budget Status */}
        {budgetPlan.length > 0 && (
          <section className="mt-10">
            <div className="mb-4">
              <h2 className="text-xl font-bold text-slate-800">
                Budget Status
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Track your spending against each budget category.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="space-y-6">
                {allBudgetStatusCategories.map((category) => {
                  const budget = budgetPlan.find(
                       (item) => item.category === category
                    );

                  const actualSpent = getCategorySpent(category);

                  const usagePercentage =
                    !budget || budget.amount === 0
                        ? null
                     : (actualSpent / budget.amount) * 100;

                  return (
                    <div key={category}>
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {category}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                              {budget
                               ? `₹${formatAmount(actualSpent)} spent of ₹${formatAmount(
                              budget.amount
                              )}`
                            : `₹${formatAmount(actualSpent)} spent · No budget set`}
                          </p>
                        </div>

                        <span
                          className={`text-sm font-bold ${
                            usagePercentage >= 100
                              ? "text-red-600"
                              : usagePercentage >= 85
                              ? "text-orange-600"
                              : "text-emerald-600"
                          }`}
                        >
                          {usagePercentage !== null
                            ? `${usagePercentage.toFixed(0)}%`
                            : "No budget"}
                        </span>
                      </div>

                      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            usagePercentage >= 100
                              ? "bg-red-500"
                              : usagePercentage >= 85
                              ? "bg-orange-500"
                              : "bg-emerald-500"
                          }`}
                          style={{
                            width: `${
                           usagePercentage === null
                                 ? 0
                            : Math.min(usagePercentage, 100)
                             }%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* Recent Transactions */}
        <section className="mt-10 pb-10">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Recent Transactions
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your latest financial activity.
              </p>
            </div>

            <Link
              to="/transactions"
              className="text-sm font-semibold text-blue-600 transition hover:text-blue-700"
            >
              View All →
            </Link>
          </div>

          {transactions.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl">
                💳
              </div>

              <h3 className="mt-4 font-semibold text-slate-800">
                No transactions yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Add your first transaction to start tracking your finances.
              </p>

              <Link
                to="/transactions"
                className="mt-5 inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md"
              >
                Add Transaction →
              </Link>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {recentTransactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className={`flex items-center justify-between gap-4 p-5 transition duration-200 hover:bg-slate-50 ${
                    index !== recentTransactions.length - 1
                      ? "border-b border-slate-100"
                      : ""
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${
                        transaction.type === "Income"
                          ? "bg-emerald-100 text-emerald-600"
                          : transaction.type === "Expense"
                          ? "bg-red-100 text-red-600"
                          : transaction.type === "Saving"
                          ? "bg-blue-100 text-blue-600"
                          : "bg-purple-100 text-purple-600"
                      }`}
                    >
                      {transaction.type === "Income"
                        ? "↑"
                        : transaction.type === "Expense"
                        ? "↓"
                        : transaction.type === "Saving"
                        ? "💰"
                        : "📈"}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold text-slate-800">
                        {transaction.title}
                      </p>

                      <div className="mt-1 flex items-center gap-2">
                        <span
                          className={`text-xs font-semibold ${getAmountColor(
                            transaction.type
                          )}`}
                        >
                          {transaction.type}
                        </span>

                        <span className="text-xs text-slate-400">
                          •
                        </span>

                        <span className="text-xs text-slate-400">
                          {transaction.date}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p
                    className={`shrink-0 text-sm font-bold sm:text-base ${getAmountColor(
                      transaction.type
                    )}`}
                  >
                    ₹{formatAmount(transaction.amount)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  );
}

export default Dashboard;