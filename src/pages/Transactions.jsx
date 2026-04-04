import TransactionFilterBar from "../components/TransactionFilterBar";
import TransactionTable from "../components/TransactionTable";
import TransactionPagination from "../components/TransactionPagination";
import TransactionSummaryCards from "../components/TransactionSummaryCards";

const Transactions = () => {
  return (
    <div className="flex flex-col gap-3">
      <TransactionFilterBar />
      <TransactionTable />
      <TransactionPagination totalTransactions={124} perPage={5} />
      <TransactionSummaryCards />
    </div>
  );
};

export default Transactions;