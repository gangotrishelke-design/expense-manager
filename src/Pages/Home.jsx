import { Link } from "react-router-dom";
export default function Home(){
    return(
        <div className="min-h-[calc(100vh-80px)] px-6 py-10 sm:px-10 lg:px-16 xl:px-20">
      
      <section className="grid min-h-[calc(100vh-160px)] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        
        {/* Hero Content */}
        <div className="max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Personal Finance Tracker
          </p>

          <h1 className="text-4xl font-bold leading-tight text-slate-800 sm:text-5xl lg:text-6xl">
            Take control of your
            <span className="block text-blue-600">
              money.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Track your income and expenses, manage your budget,
            and understand where your money goes — all in one simple place.
          </p>

          <div className="mt-8">
            <Link
              to="/dashboard"
              className="inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-lg"
            >
              Go to Dashboard →
            </Link>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative">
  <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-2xl backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:shadow-blue-200/50 sm:p-8">

    {/* Header */}
    <div className="mb-6 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">
          Your finances
        </p>

        <h2 className="mt-1 text-2xl font-bold text-slate-800">
          Financial Overview
        </h2>
      </div>

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-xl">
        💰
      </div>
    </div>

    {/* Available Balance */}
    <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 p-5 text-white shadow-lg">
      <p className="text-sm font-medium text-blue-100">
        Available Balance
      </p>

      <p className="mt-2 text-3xl font-bold">
        ₹45,000
      </p>

      <p className="mt-1 text-sm text-blue-100">
        Current available amount
      </p>
    </div>

    {/* Financial Summary */}
    <div className="mt-5 space-y-3">

      {/* Income */}
      <div className="flex items-center justify-between rounded-2xl bg-emerald-50 p-4 transition duration-300 hover:translate-x-1">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-lg">
            ↑
          </div>

          <div>
            <p className="text-sm font-medium text-slate-500">
              Income
            </p>

            <p className="font-semibold text-slate-800">
              ₹60,000
            </p>
          </div>
        </div>

        <span className="text-sm font-semibold text-emerald-600">
          +12%
        </span>
      </div>

      {/* Expenses */}
      <div className="flex items-center justify-between rounded-2xl bg-red-50 p-4 transition duration-300 hover:translate-x-1">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-lg">
            ↓
          </div>

          <div>
            <p className="text-sm font-medium text-slate-500">
              Expenses
            </p>

            <p className="font-semibold text-slate-800">
              ₹12,000
            </p>
          </div>
        </div>

        <span className="text-sm font-semibold text-red-600">
          -8%
        </span>
      </div>

      {/* Savings */}
      <div className="flex items-center justify-between rounded-2xl bg-blue-50 p-4 transition duration-300 hover:translate-x-1">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-lg">
            💰
          </div>

          <div>
            <p className="text-sm font-medium text-slate-500">
              Savings
            </p>

            <p className="font-semibold text-slate-800">
              ₹3,000
            </p>
          </div>
        </div>

        <span className="text-sm font-semibold text-blue-600">
          +5%
        </span>
      </div>

    </div>

    {/* Bottom Indicator */}
    <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-5">
      <p className="text-sm text-slate-500">
        Financial health
      </p>

      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
        On Track
      </span>
    </div>

  </div>
</div>

</section>

<section className="px-6 py-20 sm:px-10 lg:px-14 xl:px-16">
  {/* Section Heading */}
  <div className="max-w-3xl">
    <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
      Everything in one place
    </p>

    <h2 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
      Everything you need to
      <span className="text-blue-600"> manage your money</span>
    </h2>

    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
      Track your finances, plan your budget, and understand your
      spending in one place.
    </p>
  </div>

  {/* Feature Cards */}
  <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

    {/* Track Transactions */}
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl transition-transform duration-300 group-hover:scale-110">
        💳
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-800">
        Track Transactions
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        Add and organize your income, expenses, savings, and investments
        with ease.
      </p>
    </div>

    {/* Manage Budget */}
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-xl transition-transform duration-300 group-hover:scale-110">
        📊
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-800">
        Manage Your Budget
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        Set category-wise budgets and keep track of your spending before
        it gets out of control.
      </p>
    </div>

    {/* Analytics */}
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl transition-transform duration-300 group-hover:scale-110">
        📈
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-800">
        Understand Your Spending
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        Use analytics and charts to understand your spending patterns
        and financial habits.
      </p>
    </div>

    {/* Goals */}
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-100/50">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-xl transition-transform duration-300 group-hover:scale-110">
        🎯
      </div>

      <h3 className="mt-5 text-lg font-bold text-slate-800">
        Set Financial Goals
      </h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">
        Plan your savings goals and keep track of your progress toward
        the things that matter.
      </p>
    </div>

  </div>
</section>

<section className="px-6 py-20 sm:px-10 lg:px-14 xl:px-16">
  {/* Section Heading */}
  <div className="max-w-3xl">
    <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
      How it works
    </p>

    <h2 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
      Manage your finances in
      <span className="text-blue-600"> three simple steps</span>
    </h2>

    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
      ExpenseMan makes it simple to track your money, plan your spending,
      and understand your financial progress.
    </p>
  </div>

  {/* Steps */}
  <div className="mt-14 grid gap-8 lg:grid-cols-3">

    {/* Step 1 */}
    <div className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm">
          01
        </div>

        <span className="text-4xl font-bold text-slate-100 transition-colors duration-300 group-hover:text-blue-100">
          01
        </span>
      </div>

      <h3 className="mt-7 text-xl font-bold text-slate-800">
        Add your transactions
      </h3>

      <p className="mt-3 leading-7 text-slate-500">
        Record your income, expenses, savings, and investments to keep
        everything organized in one place.
      </p>
    </div>

    {/* Step 2 */}
    <div className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-100/50">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white shadow-sm">
          02
        </div>

        <span className="text-4xl font-bold text-slate-100 transition-colors duration-300 group-hover:text-emerald-100">
          02
        </span>
      </div>

      <h3 className="mt-7 text-xl font-bold text-slate-800">
        Set your budget
      </h3>

      <p className="mt-3 leading-7 text-slate-500">
        Create category-wise budgets and monitor your spending to stay
        aware of where your money is going.
      </p>
    </div>

    {/* Step 3 */}
    <div className="group relative rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-100/50">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-600 text-sm font-bold text-white shadow-sm">
          03
        </div>

        <span className="text-4xl font-bold text-slate-100 transition-colors duration-300 group-hover:text-purple-100">
          03
        </span>
      </div>

      <h3 className="mt-7 text-xl font-bold text-slate-800">
        Understand your finances
      </h3>

      <p className="mt-3 leading-7 text-slate-500">
        Use charts and analytics to understand your spending patterns
        and track your overall financial progress.
      </p>
    </div>

  </div>
</section>
    </div>
    );
}