function TransactionFilters({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  categoryFilter,
  setCategoryFilter,
  fromDate,
  setFromDate,
  toDate,
  setToDate,
  sort,
  setSort,
  sortOptions,
  categories
}) {
  return (
     <div>
        <div className='mt-10 mb-6 flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-md'>
           
            {/* Search type category date*/}
          <div className='flex flex-wrap items-end gap-4'>
            <input
            type='search'
            value={search}
            placeholder='search salary or something'
            onChange={(e) => {
             setTypeFilter(e.target.value);
            setCategoryFilter("all");
          }}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 md:flex-1"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 md:w-48"
          >
            <option value="all">All</option>
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
            <option value="Saving">Saving</option>
            <option value="Investment">Investment</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
           className= "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 md:w-48"
          >
          <option value="all">All</option>

         {typeFilter !== "all" &&
          categories[typeFilter].map((categoryName) => (
          <option key={categoryName} value={categoryName}>
              {categoryName}
          </option>
        ))}
          </select>
         
             <div className='grid grid-cols-1 md:grid-cols-2'>
            <div className='space-y-3'>
              <label className='text-sm font-medium text-gray-700'>From Date:</label>
               <input
                type="date"
                value={fromDate} 
                onChange={(e) => setFromDate(e.target.value)} 
                className='w-full rounded-xl border border-gray-200 bg-gray-50 mx-2 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 md:w-48'
               />
           </div>

           <div className='space-y-3'>
            <label className='text-sm font-medium text-gray-700'>To Date:</label>
           <input
             type="date"
             value={toDate} 
             onChange={(e) => setToDate(e.target.value)} 
             className='w-full rounded-xl border border-gray-200 bg-gray-50 mx-2 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 md:w-48'
            />
            </div>
          </div>
        </div> 


         <div className="flex flex-wrap items-center gap-3">

          {/* Sort And Cancel*/}
          <button
            type='button'
            onClick={() => {
               setSearch("");
               setTypeFilter("all");
               setCategoryFilter("all");
               setFromDate("");
               setToDate("");
               setSort("");}}
            className="rounded-xl border border-gray-200 bg-red-50 px-5 py-3 text-sm font-medium text-gray-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-md active:translate-y-0"
          >
            Clear
          </button>


             <select
            value={sort}
            onChange={(e)=>setSort(e.target.value)}
            className='w-full rounded-xl border border-gray-200 bg-gray-50 mx-2 px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 hover:border-gray-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 md:w-48'
          >
            {
              sortOptions.map((options)=>(
                <option key={options} value={options}>{options}</option>
              ))
            }
          </select>

          </div>
         </div>
     </div>
  );
}

export default TransactionFilters;