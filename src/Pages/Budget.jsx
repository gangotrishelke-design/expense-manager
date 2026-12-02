function Budget({
  showBudgetPlanner,
  setShowBudgetPlanner,
  monthlyIncome,
  setMonthlyIncome,
  budgetType,
  setBudgetType,
  budgetPlan,
  customBudget,
  setCustomBudget,
  newBudgetCategory,
  setNewBudgetCategory,
  budgetCategories,
  addBudgetCategory,
  createBudgetPlan,
  createCustomBudget,
  formatAmount,
  totalPlanned,
  remainingAmount
}) {
  return (
    <div>
      <div className="mt-6">

          <button 
          onClick={() => setShowBudgetPlanner((prev) => !prev)}
           className="rounded-xl bg-gradient-to-r from-blue-600 to-emerald-500 px-5 py-3 font-semibold text-white shadow-md transition hover:shadow-lg"
          >
            💰 Budget Planner
          </button>
          
         {showBudgetPlanner && (
  <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

    {/* Choose Budget Type */}
    <div className="mb-6">
      <p className="mb-3 text-sm font-semibold text-slate-700">
        How would you like to plan your budget?
      </p>

      <div className="grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">

        <button
          onClick={() => {
            setBudgetType("suggested");
            setBudgetPlan([]);
          }}
            className={`rounded-xl border p-4 text-left transition${
          budgetType === "suggested"
        ? "border-blue-600 bg-blue-600 text-white shadow-sm"
        : "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
    }`}
        >
         <div className="mb-1 text-base font-semibold text-slate-800">
               ✨ Suggested Budget
        </div>
        </button>

        <button
          onClick={() => {
            setBudgetType("custom");
            setBudgetPlan([]);
          }}
          className={`rounded-xl border px-5 py-3 text-sm font-semibold transition ${
      budgetType === "custom"
        ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
       }`}
        >
           <div className="mb-1 text-base font-semibold text-slate-800">
                 ✏️ Custom Budget
           </div>
        </button>

      </div>
    </div>

    {/* Monthly Income */}
    {budgetType !== "" && (
    <div className="mb-5">
      <label
        className="mb-2 block text-sm font-medium text-slate-700"
      >
        Monthly Income
      </label>

      <div className="relative max-w-md">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
          ₹
        </span>

        <input
          type="number"
          value={monthlyIncome}
          onChange={(e) => setMonthlyIncome(e.target.value)}
          placeholder="Enter monthly income"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-8 pr-4 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
      </div>
    </div>
)}

    {/* Suggested Budget Button */}
    {budgetType === "suggested" && (
      <div className="max-w-2xl">

      <button
        onClick={() => {
          createBudgetPlan();
        }}
        className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
      >
        Create Suggested Budget
      </button>
        </div>
    )}


    {/* Custom Budget */}
    {budgetType === "custom" && (
      <div>
        <p className="mb-4 text-sm font-semibold text-slate-700">
          Enter your own budget
        </p>

        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
         {budgetCategories.map((category) => (
          <div 
          key={category}
           className="rounded-2xl border border-slate-200 bg-white/60 p-4 transition hover:border-emerald-200"
          >
             <label className="mb-2 block text-sm font-medium text-slate-700">
            {category}
          </label>

           <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
              ₹
            </span>

            <input
              type="number"
              value={customBudget[category]}
              onChange={(e) =>
                 setCustomBudget((prev) => ({
                    ...prev,
                   [category]: e.target.value
                 }))
              }
              placeholder="0"
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-8 pr-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
            />
            </div>
          </div>
        ))}
    </div>

    <div className="mt-4 rounded-2xl border border-dashed border-emerald-200 bg-emerald-50/40 p-4">
  <p className="mb-3 text-sm font-semibold text-slate-700">
    Add another category
  </p>

  <div className="flex flex-col gap-3 sm:flex-row">
    <input
      type="text"
      value={newBudgetCategory}
      onChange={(e) => setNewBudgetCategory(e.target.value)}
      placeholder="e.g. Medical"
      className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
    />

    <button
      onClick={addBudgetCategory}
      className="rounded-xl border border-emerald-600 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
    >
      + Add Category
    </button>
  </div>
</div>


        <button 
        onClick={createCustomBudget}
        className="mt-5 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md"
        >
          Create Custom Budget
        </button>
      </div>
    )}

    {/* Budget Result */}
    {budgetPlan.length > 0 && (
      <div>

        <div className="mb-4">
      <h3 className="text-lg font-bold text-slate-800">
        Your Budget Plan
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Here is how your monthly income is planned across different categories.
      </p>
    </div> 

     <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {budgetPlan.map((item) => (
          <div 
          key={item.category}
          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white/70 px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="text-sm font-medium text-slate-600">
              {item.category}
            </span>

             <div className="flex items-center gap-2">
            <span className="text-base font-bold text-slate-800">
             ₹{formatAmount(item.amount)}
            </span>
             {item.percentage && (
             <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600">
               {item.percentage}%
             </span>
            )}
            </div>
          </div>
        ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
           <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
           <p className="text-sm font-medium text-slate-500">
          Total Planned
        </p>
        <p className="mt-1 text-xl font-bold text-blue-700">
          ₹{formatAmount(totalPlanned)}
        </p>
        </div>

        <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
          <p className="text-sm font-medium text-slate-500">
          Remaining
        </p>

        <p className="mt-1 text-xl font-bold text-emerald-700">
          ₹{formatAmount(remainingAmount)}
        </p>
        </div>
        </div>
      </div>
    )}

  </div>
)}
        </div>
    </div>
  );
}

export default Budget;