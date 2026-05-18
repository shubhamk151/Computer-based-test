import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  BookOpen,
  Target,
  CheckCircle,
  Edit,
  Trash2,
} from "lucide-react";
import { useDeleteExam, useGetExamById, useUpdateExam } from "../hooks";
import ExamFormModal from "../components/ExamFormModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

export default function ExamDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const examId = parseInt(id);
  const { data, isLoading, error } = useGetExamById(parseInt(id));
  const updateMutation = useUpdateExam();
  const deleteMutation = useDeleteExam();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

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
      },
    });
    setIsEditOpen(false);
  };

  const handleDeleteConfirm = async () => {
    await deleteMutation.mutateAsync(examId);
    setIsDeleteOpen(false);
    navigate("/admin/exams");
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
    <div className="min-h-screen  from-slate-50 to-slate-100md:p-8">
      {/* Header with back button */}
      <div className=" flex items-center justify-between p-2">
        <button
          onClick={() => navigate("/admin/exams")}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Exams</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto">
        {/* Exam Title and Status */}
        <div className="bg-white rounded-lg shadow-lg p-2 md:p-8 mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {exam.title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                <span className="px-3 py-1 rounded bg-gray-100 text-gray-700 font-medium">
                  Exam ID: {exam.id}
                </span>
                <p className="text-lg">{exam.subject}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <span
                className={`px-4 py-2 rounded-full font-semibold capitalize ${getStatusColor(
                  exam.status,
                )}`}
              >
                {getStatusIcon(exam.status)}
              </span>
              {exam.isActive && (
                <span className="px-4 py-2 rounded-full font-semibold bg-blue-100 text-blue-800">
                  Active
                </span>
              )}
            </div>
          </div>

          {exam.description && (
            <p className="text-gray-700 text-base leading-relaxed">
              {exam.description}
            </p>
          )}
        </div>

        {/* Exam Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Duration */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="text-blue-600" size={24} />
              <span className="text-gray-600 font-medium">Duration</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {exam.duration || 0}
            </p>
            <p className="text-sm text-gray-500 mt-1">minutes</p>
          </div>

          {/* Total Marks */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="text-green-600" size={24} />
              <span className="text-gray-600 font-medium">Total Marks</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {exam.totalMarks || 0}
            </p>
          </div>

          {/* Passing Marks */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <Target className="text-purple-600" size={24} />
              <span className="text-gray-600 font-medium">Passing Marks</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {exam.passingMarks || 0}
            </p>
          </div>

          {/* Questions Count */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="text-orange-600" size={24} />
              <span className="text-gray-600 font-medium">Questions</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {exam.questionCount || 0}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Actions</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setIsEditOpen(true)}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Edit size={18} />
              Edit Exam
            </button>
            <button
              onClick={() => setIsDeleteOpen(true)}
              className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              <Trash2 size={18} />
              Delete Exam
            </button>
            <button
              onClick={() => navigate(`/admin/exams/${exam.id}/questions`)}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Manage Questions
            </button>
            <button
              onClick={() => navigate(`/admin/exams/${exam.id}/preview`)}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
            >
              Preview
            </button>
          </div>
        </div>
      </div>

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
    </div>
  );
}
