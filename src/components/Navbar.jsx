import { NavLink } from "react-router-dom";

export default function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Transactions", path: "/transactions" },
    { name: "Budget", path: "/budget" },
    { name: "Analytics", path: "/analytics" },
    { name: "Goals", path: "/goals" },
  ];

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="flex h-[72px] items-center px-6 sm:px-10 lg:px-14 xl:px-16">

        {/* Brand */}
        <NavLink
          to="/"
          className="flex shrink-0 items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg shadow-sm">
            💰
          </div>

          <div>
            <h1 className="text-lg font-bold leading-none text-slate-800">
              ExpenseMan
            </h1>

            <p className="mt-1 text-[10px] font-medium uppercase tracking-widest text-slate-400">
              Expense Manager
            </p>
          </div>
        </NavLink>

        {/* Navigation */}
        <div className="ml-12 flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "text-blue-600"
                    : "text-slate-500 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}

                  {isActive && (
                    <span className="absolute bottom-[-19px] left-1/2 h-[3px] w-6 -translate-x-1/2 rounded-full bg-blue-600" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">

          {/* Quick Add */}
          <NavLink
            to="/transactions"
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
          >
            <span className="text-base">+</span>
            Add Transaction
          </NavLink>

          {/* Dashboard */}
          <NavLink
            to="/dashboard"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md"
          >
            Dashboard
            <span>→</span>
          </NavLink>
          </div>

      </div>
    </nav>
  );
}