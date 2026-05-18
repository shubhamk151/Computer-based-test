import { useState, useRef, useEffect } from "react";
import debounce from "debounce";
import {
  useGetAllExams,
  useCreateExam,
  useUpdateExam,
  useDeleteExam,
} from "./index";

export function useExamManagement() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isDeleteDrawerOpen, setIsDeleteDrawerOpen] = useState(false);
  const [deleteExamId, setDeleteExamId] = useState(null);
  const [deleteExamTitle, setDeleteExamTitle] = useState("");
  const debouncedSearchRef = useRef(null);

  // Create debounced search function
  useEffect(() => {
    debouncedSearchRef.current = debounce((value) => {
      setDebouncedSearchTerm(value);
      setPage(1);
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

  const { data: examsData, isLoading } = useGetAllExams(
    page,
    10,
    "",
    debouncedSearchTerm,
  );
  const createMutation = useCreateExam();
  const updateMutation = useUpdateExam();
  const deleteMutation = useDeleteExam();

  const exams = examsData?.exams || [];
  const totalPages = examsData?.meta?.totalPages || 1;

  const handleOpenForm = (exam = null) => {
    if (exam) {
      setEditingId(exam.id);
    } else {
      setEditingId(null);
    }
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
  };

  const onSubmit = async (formData) => {
    try {
      const submitData = {
        ...formData,
        duration: parseInt(formData.duration),
        totalMarks: parseInt(formData.totalMarks),
        passingMarks: parseInt(formData.passingMarks),
      };

      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          data: submitData,
        });
      } else {
        await createMutation.mutateAsync(submitData);
      }
      handleCloseForm();
    } catch (error) {
      console.error("Error saving exam:", error);
    }
  };

  const handleDeleteClick = (id, title) => {
    setDeleteExamId(id);
    setDeleteExamTitle(title);
    setIsDeleteDrawerOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteMutation.mutateAsync(deleteExamId);
      setIsDeleteDrawerOpen(false);
      setDeleteExamId(null);
      setDeleteExamTitle("");
    } catch (error) {
      console.error("Error deleting exam:", error);
    }
  };

  const handleCloseDeleteDrawer = () => {
    setIsDeleteDrawerOpen(false);
    setDeleteExamId(null);
    setDeleteExamTitle("");
  };

  const isMutating =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  return {
    // State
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

    // Handlers
    setPage,
    handleSearchChange,
    handleOpenForm,
    handleCloseForm,
    onSubmit,
    handleDeleteClick,
    handleConfirmDelete,
    handleCloseDeleteDrawer,

    // Mutations
    createMutation,
    updateMutation,
    deleteMutation,
  };
}
