import { useState, useMemo } from "react";
import TransactionFilterBar from "../components/TransactionFilterBar";
import TransactionTable from "../components/TransactionTable";
import TransactionPagination from "../components/TransactionPagination";
import TransactionSummaryCards from "../components/TransactionSummaryCards";

const Transactions = () => {
  const [filters, setFilters] = useState({
    date: "Last 30 Days",
    method: "All Methods",
    category: "All Categories",
  });

  return (
    <div className="flex flex-col gap-3">
      <TransactionFilterBar filters={filters} setFilters={setFilters} />
      <TransactionTable filters={filters} />
      <TransactionSummaryCards />
    </div>
  );
};

export default Transactions;
