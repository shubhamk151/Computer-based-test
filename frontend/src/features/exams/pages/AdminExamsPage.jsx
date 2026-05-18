import { useEffect } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { useExamManagement } from "../hooks/useExamManagement";
import ExamFormModal from "../components/ExamFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import ExamsTable from "../components/ExamsTable";
import Pagination from "../components/Pagination";

export default function AdminExamsPage() {
  const {
    page,
    searchTerm,
    isFormOpen,
    editingId,
    isDeleteDrawerOpen,
    deleteExamTitle,
    exams,
    totalPages,
    isLoading,
    isMutating,
    setPage,
    handleSearchChange,
    handleOpenForm,
    handleCloseForm,
    onSubmit,
    handleConfirmDelete,
    handleCloseDeleteDrawer,
    createMutation,
    updateMutation,
    deleteMutation,
  } = useExamManagement();

  // Show toast notifications on mutation success/error
  useEffect(() => {
    if (createMutation.isSuccess) {
      toast.success("Exam created successfully!");
    }
  }, [createMutation.isSuccess]);

  useEffect(() => {
    if (updateMutation.isSuccess) {
      toast.success("Exam updated successfully!");
    }
  }, [updateMutation.isSuccess]);

  useEffect(() => {
    if (deleteMutation.isSuccess) {
      toast.success("Exam deleted successfully!");
    }
  }, [deleteMutation.isSuccess]);

  useEffect(() => {
    if (createMutation.isError) {
      toast.error(
        createMutation.error?.message ||
          "Failed to create exam. Please try again.",
      );
    }
  }, [createMutation.isError, createMutation.error]);

  useEffect(() => {
    if (updateMutation.isError) {
      toast.error(
        updateMutation.error?.message ||
          "Failed to update exam. Please try again.",
      );
    }
  }, [updateMutation.isError, updateMutation.error]);

  useEffect(() => {
    if (deleteMutation.isError) {
      toast.error(
        deleteMutation.error?.message ||
          "Failed to delete exam. Please try again.",
      );
    }
  }, [deleteMutation.isError, deleteMutation.error]);

  if (isLoading && !exams.length) {
    return (
      <div className="p-6 flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading exams...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header with Search and New Button */}
      <div className="flex justify-between items-center mb-6 gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search exams..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
          />
        </div>
        <button
          onClick={() => handleOpenForm()}
          disabled={isMutating}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          <Plus size={20} />
          New Exam
        </button>
      </div>

      {/* Exams Table */}
      <ExamsTable exams={exams} isLoading={isLoading} />

      {/* Pagination */}
      <Pagination
        totalPages={totalPages}
        currentPage={page}
        onPageChange={setPage}
        isMutating={isMutating}
      />

      {/* Form Modal */}
      <ExamFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={onSubmit}
        editingId={editingId}
        isMutating={isMutating}
        initialData={exams.find((e) => e.id === editingId)}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteDrawerOpen}
        onClose={handleCloseDeleteDrawer}
        onConfirm={handleConfirmDelete}
        examTitle={deleteExamTitle}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
