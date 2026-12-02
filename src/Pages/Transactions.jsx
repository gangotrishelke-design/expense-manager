import TransactionFilters from "../components/TransactionFilters";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

function Transactions({ 
  transactions,
  title,
  setTitle,
  amount,
  setAmount,
  type,
  setType,
  category,
  setCategory,
  customCategory,
  setCustomCategory,
  handleSubmit,
  editId,
  handleCancelEdit,
  categories,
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
  filteredTransactions,
  expandedId,
  setExpandedId,
  handleEdit,
  deleteTransaction,
  selectedDate,
  setSelectedDate
}) {

  return (
    <div>

        <TransactionForm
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
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
       <TransactionFilters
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
       categories={categories}
      />
    <TransactionList
       transactions={filteredTransactions}
       expandedId={expandedId}
       setExpandedId={setExpandedId}
       handleEdit={handleEdit}
       deleteTransaction={deleteTransaction}
    />
    </div>
   
  );
}

export default Transactions;