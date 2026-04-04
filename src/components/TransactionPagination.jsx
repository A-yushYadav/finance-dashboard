import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TransactionPagination = ({ totalTransactions = 124, perPage = 5 }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(totalTransactions / perPage);

  const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

  const start = (currentPage - 1) * perPage + 1;
  const end = Math.min(currentPage * perPage, totalTransactions);

  // Build page numbers to show: always show first, last, current and neighbours
  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    if (currentPage > 3) pages.push("...");
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
      pages.push(i);
    }
    if (currentPage < totalPages - 2) pages.push("...");
    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm px-6 py-4 flex items-center justify-between">

      {/* Left: count */}
      <p className="text-sm text-gray-400">
        Showing{" "}
        <span className="text-gray-700 font-medium">{start}–{end}</span>
        {" "}of{" "}
        <span className="text-gray-700 font-medium">{totalTransactions}</span>
        {" "}transactions
      </p>

      {/* Right: page controls */}
      <div className="flex items-center gap-1">

        {/* Prev */}
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft size={16} />
        </button>

        {/* Page numbers with ellipsis */}
        {getPageNumbers().map((page, index) =>
          page === "..." ? (
            <span key={`dots-${index}`} className="w-8 h-8 flex items-center justify-center text-sm text-gray-400">
              ...
            </span>
          ) : (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                page === currentPage
                  ? "bg-blue-600 text-white"
                  : "border border-gray-200 text-gray-500 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          )
        )}

        {/* Next */}
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight size={16} />
        </button>

      </div>

    </div>
  );
};

export default TransactionPagination;