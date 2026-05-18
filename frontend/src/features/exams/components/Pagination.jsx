export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
  isMutating,
}) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2 mt-6">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          disabled={isMutating}
          className={`px-3 py-1 rounded transition disabled:opacity-50 ${
            currentPage === p
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
