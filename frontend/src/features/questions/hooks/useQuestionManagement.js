import { useState, useRef, useEffect } from "react";
import debounce from "debounce";
import {
  useGetAllQuestions,
  useCreateQuestion,
  useUpdateQuestion,
  useDeleteQuestion,
} from "./index";

export function useQuestionManagement() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isDeleteDrawerOpen, setIsDeleteDrawerOpen] = useState(false);
  const [deleteQuestionId, setDeleteQuestionId] = useState(null);
  const [deleteQuestionTitle, setDeleteQuestionTitle] = useState("");
  const debouncedSearchRef = useRef(null);

  // Debounced search
  useEffect(() => {
    debouncedSearchRef.current = debounce((value) => {
      setDebouncedSearchTerm(value);
    }, 500);

    return () => {
      if (debouncedSearchRef.current) {
        debouncedSearchRef.current.clear();
      }
    };
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (debouncedSearchRef.current) {
      debouncedSearchRef.current(value);
    }
  };

  // Queries and mutations
  const { data: queryData, isLoading } = useGetAllQuestions(
    page,
    10,
    difficultyFilter,
    typeFilter,
    debouncedSearchTerm,
  );

  const questions = queryData?.questions || [];
  const totalPages = Math.ceil((queryData?.meta?.total || 0) / 10);

  const createMutation = useCreateQuestion();
  const updateMutation = useUpdateQuestion();
  const deleteMutation = useDeleteQuestion();

  const isMutating =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  const handleOpenForm = (exam = null) => {
    if (exam) {
      setEditingId(exam.id);
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
  };

  const handleDeleteClick = (questionId, questionTitle) => {
    setDeleteQuestionId(questionId);
    setDeleteQuestionTitle(questionTitle);
    setIsDeleteDrawerOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (deleteQuestionId) {
      await deleteMutation.mutateAsync(deleteQuestionId);
      handleCloseDeleteDrawer();
    }
  };

  const handleCloseDeleteDrawer = () => {
    setIsDeleteDrawerOpen(false);
    setDeleteQuestionId(null);
    setDeleteQuestionTitle("");
  };

  const onSubmit = async (formData) => {
    const questionData = {
      ...formData,
      marks: parseFloat(formData.marks) || 1,
      negative_marks: parseFloat(formData.negative_marks) || 0,
    };

    if (editingId) {
      await updateMutation.mutateAsync({
        id: editingId,
        data: questionData,
      });
    } else {
      await createMutation.mutateAsync(questionData);
    }
    handleCloseForm();
  };

  return {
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
  };
}
