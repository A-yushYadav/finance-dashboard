import { useState, useCallback } from "react";
import TransactionFilterBar from "../components/TransactionFilterBar";
import TransactionTable from "../components/TransactionTable";
import TransactionSummaryCards from "../components/TransactionSummaryCards";

const Transactions = ({ searchQuery = "" }) => {
  const [filters, setFilters] = useState({
    date: "Last 30 Days",
    method: "All Methods",
    category: "All Categories",
  });

  // Holds the currently filtered transactions so the export button can use them
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  const handleFilteredChange = useCallback((transactions) => {
    setFilteredTransactions(transactions);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <TransactionFilterBar
        filters={filters}
        setFilters={setFilters}
        transactions={filteredTransactions}
      />
      <TransactionTable
        filters={filters}
        searchQuery={searchQuery}
        onFilteredChange={handleFilteredChange}
      />
      <TransactionSummaryCards />
    </div>
  );
};

export default Transactions;
