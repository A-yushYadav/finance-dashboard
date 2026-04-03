import TransactionFilterBar from "../components/TransactionFilterBar";
import TransactionTable from "../components/TransactionTable";

const Transactions = () => {
  return (
    <div className="space-y-6">

      {/* Filter Bar */}
      <TransactionFilterBar />

      {/* Transaction Table */}
      <TransactionTable />

      {/* Placeholder for pagination */}
      <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center justify-center text-gray-300 text-sm">
        Pagination coming in Step 3...
      </div>

    </div>
  );
};

export default Transactions;