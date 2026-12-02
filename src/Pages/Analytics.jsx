import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from "recharts";

function Analytics({
  transactions,
  selectedMonth,
  setSelectedMonth,
  months,
  monthOptions
}) {

const filteredTransactions = transactions.filter((transaction) => {
  return (
    selectedMonth === "all" ||
    transaction.date.startsWith(selectedMonth)
  );
});

  // Expense data by category
  const expenseByCategory = [
    ...new Set(
      filteredTransactions
        .filter((transaction) => transaction.type === "Expense")
        .map((transaction) =>
          transaction.category === "Other"
            ? transaction.customCategory
            : transaction.category
        )
    ),
  ].map((category) => ({
    category,
    amount: filteredTransactions
      .filter((transaction) => {
        const displayCategory =
          transaction.category === "Other"
            ? transaction.customCategory
            : transaction.category;

        return (
          transaction.type === "Expense" &&
          displayCategory === category
        );
      })
      .reduce(
        (total, transaction) => total + transaction.amount,
        0
      ),
  }));

  // Income vs Expense
  const incomeExpenseData = [
    {
      name: "Income",
      amount: filteredTransactions
        .filter((transaction) => transaction.type === "Income")
        .reduce(
          (total, transaction) => total + transaction.amount,
          0
        ),
    },
    {
      name: "Expense",
      amount: filteredTransactions
        .filter((transaction) => transaction.type === "Expense")
        .reduce(
          (total, transaction) => total + transaction.amount,
          0
        ),
    },
  ];

  const hasExpenses = filteredTransactions.some(
    (transaction) => transaction.type === "Expense"
  );

  const hasIncomeOrExpense = incomeExpenseData.some(
    (item) => item.amount > 0
  );

  const totalIncome = incomeExpenseData[0].amount;
  const totalExpense = incomeExpenseData[1].amount;

  const totalSaving = filteredTransactions
  .filter((transaction) => transaction.type === "Saving")
  .reduce((total, transaction) => total + transaction.amount, 0);

const totalInvestment = filteredTransactions
  .filter((transaction) => transaction.type === "Investment")
  .reduce((total, transaction) => total + transaction.amount, 0);

  const formatAmount = (amount) => {
    return Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 0,
    });
  };

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#EC4899",
    "#14B8A6",
    "#F97316",
  ];

  return (
    <main className="w-full px-6 py-8 sm:px-10 lg:px-14 xl:px-16">
      <div className="w-full">

        {/* Header */}
        <div className="border-b border-slate-200 pb-6">
          <p className="text-sm font-semibold text-blue-600">
            Financial Insights
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            Analytics
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Understand your spending and financial patterns.
          </p>

          <div className="mt-5">
  <select
    value={selectedMonth}
    onChange={(e) => setSelectedMonth(e.target.value)}
    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
  >
    <option value="all">All Months</option>

    {monthOptions.map((month) => (
      <option key={month.value} value={month.value}>
        {month.label}
      </option>
    ))}
  </select>
</div>
        </div>

        {/* No Transactions */}
        {transactions.length === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl">
              📊
            </div>

            <h2 className="mt-5 text-lg font-semibold text-slate-800">
              No financial data yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Add some transactions to start seeing your financial
              analytics and spending patterns.
            </p>
          </div>
        )}

        {transactions.length > 0 && (
          <>
            {/* Overview Cards */}
            <section className="mt-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">

                {/* Transactions */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Total Transactions
                      </p>

                      <p className="mt-3 text-2xl font-bold text-slate-800">
                        {filteredTransactions.length}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-lg">
                      💳
                    </div>
                  </div>
                </div>

                {/* Income */}
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-emerald-700">
                        Total Income
                      </p>

                      <p className="mt-3 text-2xl font-bold text-slate-800">
                        ₹{formatAmount(totalIncome)}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                      ↑
                    </div>
                  </div>
                </div>

                {/* Expense */}
                <div className="rounded-2xl border border-red-100 bg-red-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-red-700">
                        Total Expense
                      </p>

                      <p className="mt-3 text-2xl font-bold text-slate-800">
                        ₹{formatAmount(totalExpense)}
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
                      ↓
                    </div>
                  </div>
</div>

{/* Saving */}
<div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
  <div className="flex items-start justify-between">
    <div>
      <p className="text-sm font-medium text-blue-700">
        Total Saving
      </p>

      <p className="mt-3 text-2xl font-bold text-slate-800">
        ₹{formatAmount(totalSaving)}
      </p>
    </div>

    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
      💰
    </div>
  </div>
</div>

{/* Investment */}
<div className="rounded-2xl border border-purple-100 bg-purple-50/70 p-5 transition duration-300 hover:-translate-y-1 hover:shadow-md">
  <div className="flex items-start justify-between">
    <div>
      <p className="text-sm font-medium text-purple-700">
        Total Investment
      </p>

      <p className="mt-3 text-2xl font-bold text-slate-800">
        ₹{formatAmount(totalInvestment)}
      </p>
    </div>

    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg shadow-sm">
      📈
    </div>
  </div>
</div>
              </div>
            </section>

            {/* Expense Analytics */}
            <section className="mt-10">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-800">
                  Expense Analytics
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  See how your expenses are distributed across categories.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

                {/* Expense Category List */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        Expense by Category
                      </h3>

                      <p className="mt-1 text-xs text-slate-400">
                        Total spending grouped by category
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-lg">
                      💸
                    </div>
                  </div>

                  {hasExpenses ? (
                    <div className="mt-6 space-y-3">
                      {expenseByCategory.map((item, index) => (
                        <div
                          key={item.category}
                          className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition duration-200 hover:border-slate-200 hover:bg-slate-50"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="h-3 w-3 rounded-full"
                              style={{
                                backgroundColor:
                                  COLORS[index % COLORS.length],
                              }}
                            />

                            <span className="text-sm font-medium text-slate-700">
                              {item.category}
                            </span>
                          </div>

                          <span className="text-sm font-bold text-slate-800">
                            ₹{formatAmount(item.amount)}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center">
                      <p className="text-sm text-slate-500">
                        No expense transactions yet.
                      </p>
                    </div>
                  )}
                </div>

                {/* Expense Pie Chart */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">
                      Spending Distribution
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Percentage of total expenses
                    </p>
                  </div>

                  {hasExpenses ? (
                    <div className="mt-4 h-[340px]">
                      <ResponsiveContainer
                        width="100%"
                        height="100%"
                      >
                        <PieChart>
                          <Pie
                            data={expenseByCategory}
                            dataKey="amount"
                            nameKey="category"
                            cx="50%"
                            cy="50%"
                            outerRadius={110}
                            innerRadius={55}
                            paddingAngle={2}
                            label={({ name, percent }) =>
                              `${name} ${(percent * 100).toFixed(0)}%`
                            }
                          >
                            {expenseByCategory.map(
                              (entry, index) => (
                                <Cell
                                  key={`cell-${index}`}
                                  fill={
                                    COLORS[
                                      index % COLORS.length
                                    ]
                                  }
                                />
                              )
                            )}
                          </Pie>

                          <Tooltip
                            formatter={(value) =>
                              `₹${formatAmount(value)}`
                            }
                          />

                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="flex h-[340px] items-center justify-center text-center">
                      <p className="text-sm text-slate-500">
                        Add an expense transaction to see the chart.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            </section>

            {/* Income vs Expense */}
            {hasIncomeOrExpense && (
              <section className="mt-10 pb-10">
                <div className="mb-4">
                  <h2 className="text-xl font-bold text-slate-800">
                    Income vs Expense
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Compare your total income with your total spending.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="h-[340px]">
                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >
                      <BarChart
                        data={incomeExpenseData}
                        margin={{
                          top: 10,
                          right: 20,
                          left: 10,
                          bottom: 10,
                        }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                          tickFormatter={(value) =>
                            `₹${value}`
                          }
                        />

                        <Tooltip
                          formatter={(value) => [
                            `₹${formatAmount(value)}`,
                            "Amount",
                          ]}
                        />

                        <Bar
                          dataKey="amount"
                          fill="#3B82F6"
                          radius={[8, 8, 0, 0]}
                          maxBarSize={90}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default Analytics;