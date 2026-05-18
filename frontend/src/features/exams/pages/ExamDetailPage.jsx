import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  useDeleteExam,
  useGetExamById,
  useUpdateExam,
  useUpdateExamQuestion,
  useDeleteExamQuestion,
  useGetEnrollmentsByExamId,
  useUnenrollUser,
  useCreateExamQuestion,
} from "../hooks";
import { useAuthStore } from "../../../store/authStore";
import ExamFormModal from "../components/ExamFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";
import QuestionFormModal from "../components/QuestionFormModal";
import ExamHeader from "../components/ExamHeader";
import ExamInfo from "../components/ExamInfo";
import ExamStats from "../components/ExamStats";
import TabsNavigation from "../components/TabsNavigation";
import QuestionsTab from "../components/QuestionsTab";
import EnrollmentsTab from "../components/EnrollmentsTab";
import UnenrollConfirmationModal from "../components/UnenrollConfirmationModal";
import QuestionDeleteConfirmationModal from "../components/QuestionDeleteConfirmationModal";

export default function ExamDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const examId = parseInt(id);
  const { user } = useAuthStore();

  // State declarations first
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingQuestionId, setEditingQuestionId] = useState(null);
  const [deleteQuestionId, setDeleteQuestionId] = useState(null);
  const [isQuestionFormOpen, setIsQuestionFormOpen] = useState(false);
  const [questionFormMode, setQuestionFormMode] = useState("create"); // 'create' or 'edit'
  const [isDeleteQuestionConfirmOpen, setIsDeleteQuestionConfirmOpen] =
    useState(false);
  const [unenrollConfirmUserId, setUnenrollConfirmUserId] = useState(null);
  const [activeTab, setActiveTab] = useState("questions");

  // Then hooks
  const { data, isLoading, error } = useGetExamById(parseInt(id));
  const { data: enrollmentsData, isLoading: enrollmentsLoading } =
    useGetEnrollmentsByExamId(
      examId,
      1,
      10,
      activeTab === "enrollments" &&
        !!(user && (user.role === "admin" || user.role === "super admin")),
    );
  const updateMutation = useUpdateExam();
  const deleteMutation = useDeleteExam();
  const createQuestionMutation = useCreateExamQuestion();
  const updateQuestionMutation = useUpdateExamQuestion();
  const deleteQuestionMutation = useDeleteExamQuestion();
  const unenrollMutation = useUnenrollUser();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading exam details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">Error loading exam details</div>
      </div>
    );
  }

  const exam = data?.exam || data;
  const isMutating = updateMutation.isPending || deleteMutation.isPending;

  const handleEditSubmit = async (formData) => {
    await updateMutation.mutateAsync({
      id: examId,
      data: {
        ...formData,
        duration: parseInt(formData.duration, 10),
        totalMarks: parseFloat(formData.totalMarks),
        passingMarks: parseFloat(formData.passingMarks),
        allowedAttempts: parseInt(formData.allowedAttempts, 10),
        totalQuestions: parseInt(formData.totalQuestions, 10),
        categoryId: formData.categoryId
          ? parseInt(formData.categoryId, 10)
          : null,
        startTime: formData.startTime
          ? new Date(formData.startTime).toISOString()
          : null,
        endTime: formData.endTime
          ? new Date(formData.endTime).toISOString()
          : null,
      },
    });
    setIsEditOpen(false);
  };

  const handleDeleteConfirm = async () => {
    await deleteMutation.mutateAsync(examId);
    setIsDeleteOpen(false);
    navigate("/admin/exams");
  };

  const handleOpenCreateQuestionForm = () => {
    setQuestionFormMode("create");
    setEditingQuestionId(null);
    setIsQuestionFormOpen(true);
  };

  const handleOpenEditQuestionForm = (question) => {
    setQuestionFormMode("edit");
    setEditingQuestionId(question.id);
    setIsQuestionFormOpen(true);
  };

  const handleQuestionFormSubmit = async (formData) => {
    try {
      if (questionFormMode === "create") {
        await createQuestionMutation.mutateAsync({
          examId,
          data: formData,
        });
        toast.success("Question created successfully!");
      } else {
        await updateQuestionMutation.mutateAsync({
          examId,
          questionId: editingQuestionId,
          data: formData,
        });
        toast.success("Question updated successfully!");
      }
      setIsQuestionFormOpen(false);
      setEditingQuestionId(null);
      setQuestionFormMode("create");
    } catch (error) {
      const errorMsg =
        error.response?.data?.message ||
        error.message ||
        `Failed to ${questionFormMode} question`;
      toast.error(errorMsg);
    }
  };

  const handleDeleteQuestion = async () => {
    await deleteQuestionMutation.mutateAsync({
      examId,
      questionId: deleteQuestionId,
    });
    setIsDeleteQuestionConfirmOpen(false);
    setDeleteQuestionId(null);
    toast.success("Question deleted successfully!");
  };

  const handleUnenrollUser = async (userId) => {
    await unenrollMutation.mutateAsync({
      examId,
      userId,
    });
    setUnenrollConfirmUserId(null);
  };

  if (!exam) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Exam not found</div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800";
      case "draft":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "published":
        return "Published";
      case "draft":
        return "Draft";
      case "completed":
        return "Completed";
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 md:p-8">
      {/* Header */}
      <ExamHeader
        exam={exam}
        onEdit={() => setIsEditOpen(true)}
        onDelete={() => setIsDeleteOpen(true)}
        onBack={() => navigate("/admin/exams")}
      />

      {/* Main Content */}
      <div className="max-w-5xl mx-auto">
        {/* Exam Info */}
        <ExamInfo
          exam={exam}
          getStatusColor={getStatusColor}
          getStatusIcon={getStatusIcon}
        />

        {/* Exam Statistics */}
        <ExamStats exam={exam} />

        {/* Tabs */}
        <TabsNavigation
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isAdmin={
            user && (user.role === "admin" || user.role === "super admin")
          }
        >
          {/* Questions Tab */}
          {activeTab === "questions" && (
            <QuestionsTab
              exam={exam}
              onAddQuestion={handleOpenCreateQuestionForm}
              onEditQuestion={handleOpenEditQuestionForm}
              onDeleteQuestion={(questionId) => {
                setDeleteQuestionId(questionId);
                setIsDeleteQuestionConfirmOpen(true);
              }}
            />
          )}

          {/* Enrollments Tab */}
          {activeTab === "enrollments" &&
            user &&
            (user.role === "admin" || user.role === "super admin") && (
              <EnrollmentsTab
                enrollmentsData={enrollmentsData}
                enrollmentsLoading={enrollmentsLoading}
                onUnenroll={(userId) => setUnenrollConfirmUserId(userId)}
              />
            )}
        </TabsNavigation>
      </div>

      {/* Modals */}
      <ExamFormModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSubmit={handleEditSubmit}
        editingId={exam.id}
        isMutating={isMutating}
        initialData={exam}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDeleteConfirm}
        examTitle={exam.title}
        isDeleting={deleteMutation.isPending}
      />

      <UnenrollConfirmationModal
        isOpen={unenrollConfirmUserId !== null}
        onClose={() => setUnenrollConfirmUserId(null)}
        onConfirm={() => handleUnenrollUser(unenrollConfirmUserId)}
        isLoading={unenrollMutation.isPending}
      />

      <QuestionDeleteConfirmationModal
        isOpen={isDeleteQuestionConfirmOpen}
        onClose={() => {
          setIsDeleteQuestionConfirmOpen(false);
          setDeleteQuestionId(null);
        }}
        onConfirm={handleDeleteQuestion}
        isLoading={deleteQuestionMutation.isPending}
      />

      <QuestionFormModal
        isOpen={isQuestionFormOpen}
        onClose={() => {
          setIsQuestionFormOpen(false);
          setEditingQuestionId(null);
          setQuestionFormMode("create");
        }}
        onSubmit={handleQuestionFormSubmit}
        isLoading={
          createQuestionMutation.isPending || updateQuestionMutation.isPending
        }
        mode={questionFormMode}
        initialData={
          questionFormMode === "edit"
            ? exam.questions?.find((q) => q.id === editingQuestionId)
            : null
        }
      />
    </div>
  );
}
