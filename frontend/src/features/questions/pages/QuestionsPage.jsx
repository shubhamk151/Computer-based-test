import { useEffect } from "react";
import toast from "react-hot-toast";
import { Plus } from "lucide-react";
import { useQuestionManagement } from "../hooks/useQuestionManagement";
import QuestionFormModal from "../components/QuestionFormModal";
import DeleteQuestionModal from "../components/DeleteQuestionModal";
import QuestionsTable from "../components/QuestionsTable";
import QuestionPagination from "../components/QuestionPagination";

export default function QuestionsPage() {
  const {
    page,
    searchTerm,
    difficultyFilter,
    typeFilter,
    isFormOpen,
    editingId,
    isDeleteDrawerOpen,
    deleteQuestionTitle,
    questions,
    totalPages,
    isLoading,
    isMutating,
    setPage,
    setDifficultyFilter,
    setTypeFilter,
    handleSearchChange,
    handleOpenForm,
    handleCloseForm,
    onSubmit,
    handleDeleteClick,
    handleConfirmDelete,
    handleCloseDeleteDrawer,
    createMutation,
    updateMutation,
    deleteMutation,
  } = useQuestionManagement();

  // Toast notifications
  useEffect(() => {
    if (createMutation.isSuccess) {
      toast.success("Question created successfully!");
    }
  }, [createMutation.isSuccess]);

  useEffect(() => {
    if (updateMutation.isSuccess) {
      toast.success("Question updated successfully!");
    }
  }, [updateMutation.isSuccess]);

  useEffect(() => {
    if (deleteMutation.isSuccess) {
      toast.success("Question deleted successfully!");
    }
  }, [deleteMutation.isSuccess]);

  useEffect(() => {
    if (createMutation.isError) {
      toast.error(
        createMutation.error?.message ||
          "Failed to create question. Please try again.",
      );
    }
  }, [createMutation.isError, createMutation.error]);

  useEffect(() => {
    if (updateMutation.isError) {
      toast.error(
        updateMutation.error?.message ||
          "Failed to update question. Please try again.",
      );
    }
  }, [updateMutation.isError, updateMutation.error]);

  useEffect(() => {
    if (deleteMutation.isError) {
      toast.error(
        deleteMutation.error?.message ||
          "Failed to delete question. Please try again.",
      );
    }
  }, [deleteMutation.isError, deleteMutation.error]);

  if (isLoading && !questions.length) {
    return (
      <div className="p-6 flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading questions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header with Title */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Questions</h1>
        <p className="text-gray-600 mt-2">
          Manage exam questions and set up question banks
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
          </div>

          {/* Difficulty Filter */}
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
          >
            <option value="">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
          >
            <option value="">All Types</option>
            <option value="single_correct">Single Correct</option>
            <option value="multiple_correct">Multiple Correct</option>
            <option value="true_false">True/False</option>
          </select>

          {/* New Question Button */}
          <button
            onClick={() => handleOpenForm()}
            disabled={isMutating}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          >
            <Plus size={20} />
            New Question
          </button>
        </div>
      </div>

      {/* Questions Table */}
      <QuestionsTable
        questions={questions}
        isLoading={isLoading}
        onDelete={handleDeleteClick}
        isMutating={isMutating}
      />

      {/* Pagination */}
      <QuestionPagination
        totalPages={totalPages}
        currentPage={page}
        onPageChange={setPage}
        isMutating={isMutating}
      />

      {/* Form Modal */}
      <QuestionFormModal
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={onSubmit}
        editingId={editingId}
        isMutating={isMutating}
        initialData={questions.find((q) => q.id === editingId)}
      />

      {/* Delete Confirmation Modal */}
      <DeleteQuestionModal
        isOpen={isDeleteDrawerOpen}
        onClose={handleCloseDeleteDrawer}
        onConfirm={handleConfirmDelete}
        questionTitle={deleteQuestionTitle}
        isDeleting={deleteMutation.isPending}
      />
    </div>
  );
}
