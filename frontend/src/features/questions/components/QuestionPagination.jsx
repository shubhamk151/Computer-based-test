export default function QuestionPagination({
  totalPages,
  currentPage,
  onPageChange,
  isMutating,
}) {
  return (
    <div className="mt-6 flex justify-center gap-2">
      {[...Array(totalPages)].map((_, idx) => {
        const pageNum = idx + 1;
        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            disabled={isMutating}
            className={`px-4 py-2 rounded-lg font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${
              currentPage === pageNum
                ? "bg-red-600 text-white"
                : "bg-gray-200 text-gray-900 hover:bg-gray-300"
            }`}
          >
            {pageNum}
          </button>
        );
      })}
    </div>
  );
}
