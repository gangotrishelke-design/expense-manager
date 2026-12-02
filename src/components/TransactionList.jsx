function TransactionList({
  transactions,
  expandedId,
  setExpandedId,
  handleEdit,
  deleteTransaction
}) {
  return (
    <div>
      <div className="mt-10 mb-4">
        <h2 className="text-2xl font-bold tracking-tight text-gray-800">
          Transactions
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Your recent financial activity
        </p>
      </div>

      {transactions.map((transaction) => (
        <div
          key={transaction.id}
          className="mb-4 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
        >
          <div
            className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4"
            onClick={() =>
              setExpandedId(
                expandedId === transaction.id ? null : transaction.id
              )
            }
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold
                ${
                  transaction.type === "Income"
                    ? "bg-emerald-100 text-emerald-700"
                    : transaction.type === "Expense"
                    ? "bg-red-100 text-red-700"
                    : transaction.type === "Saving"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-purple-100 text-purple-700"
                }`}
              >
                {transaction.title.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-800">
                  {transaction.title}
                </p>

                <p className="text-xs text-gray-500">
                  {transaction.type}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-5">
              <p className="font-bold text-gray-800">
                ₹{transaction.amount}
              </p>

              <p className="hidden text-sm text-gray-400 sm:block">
                {transaction.date}
              </p>

              <span className="text-gray-400">
                {expandedId === transaction.id ? "▲" : "▼"}
              </span>
            </div>
          </div>

          <div
            className={`grid transition-all duration-300 ease-in-out ${
              expandedId === transaction.id
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              {expandedId === transaction.id && (
                <div className="border-t border-gray-100 bg-gray-50 px-5 py-4">
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        Amount
                      </p>
                      <p className="mt-1 font-semibold text-gray-800">
                        ₹{transaction.amount}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        Type
                      </p>
                      <p className="mt-1 font-semibold text-gray-800">
                        {transaction.type}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        Category
                      </p>
                      <p className="mt-1 font-semibold text-gray-800">
                        {transaction.category === "Other"
                          ? transaction.customCategory
                          : transaction.category}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-gray-500">
                        Date
                      </p>
                      <p className="mt-1 font-semibold text-gray-800">
                        {transaction.date}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex gap-3 border-t border-gray-200 pt-4">
                    <button
                      className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-100 hover:shadow-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(transaction);
                        setExpandedId(null);
                      }}
                    >
                      Edit Transaction
                    </button>

                    <button
                      className="rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-100 hover:shadow-sm"
                      onClick={() => deleteTransaction(transaction.id)}
                    >
                      Delete Transaction
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;