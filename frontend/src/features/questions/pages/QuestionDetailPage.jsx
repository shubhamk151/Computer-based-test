import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import { useGetQuestionById } from "../hooks";

export default function QuestionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error } = useGetQuestionById(parseInt(id));

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Loading question details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-600">
          Error loading question details
        </div>
      </div>
    );
  }

  const question = data?.question || data;

  if (!question) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-gray-600">Question not found</div>
      </div>
    );
  }

  const getDifficultyColor = (level) => {
    switch (level) {
      case "easy":
        return "bg-green-100 text-green-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "hard":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case "single_correct":
        return "Single Correct";
      case "multiple_correct":
        return "Multiple Correct";
      case "true_false":
        return "True/False";
      default:
        return type;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4 md:p-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate("/admin/questions")}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors mb-6"
        >
          <ArrowLeft size={20} />
          <span>Back to Questions</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        {/* Question Title and Meta */}
        <div className="bg-white rounded-lg shadow-lg p-6 md:p-8 mb-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {question.title}
          </h1>

          <div className="flex flex-wrap gap-3 mb-6">
            <span
              className={`px-4 py-2 rounded-full font-semibold text-sm ${getDifficultyColor(
                question.difficulty_level,
              )}`}
            >
              {question.difficulty_level}
            </span>
            <span className="px-4 py-2 rounded-full font-semibold text-sm bg-blue-100 text-blue-800">
              {getTypeLabel(question.type)}
            </span>
          </div>
        </div>

        {/* Question Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Marks */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Marks
            </p>
            <p className="text-3xl font-bold text-gray-900">{question.marks}</p>
          </div>

          {/* Negative Marks */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Negative Marks
            </p>
            <p className="text-3xl font-bold text-gray-900">
              {question.negative_marks}
            </p>
          </div>

          {/* Topic ID */}
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Topic ID
            </p>
            <p className="text-3xl font-bold text-gray-900">
              {question.topic_id}
            </p>
          </div>
        </div>

        {/* Explanation */}
        {question.explanation && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Explanation
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {question.explanation}
            </p>
          </div>
        )}

        {/* Question Details */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Question ID
              </p>
              <p className="text-gray-900">{question.id}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Type
              </p>
              <p className="text-gray-900">{getTypeLabel(question.type)}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Difficulty Level
              </p>
              <p className="text-gray-900 capitalize">
                {question.difficulty_level}
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Topic ID
              </p>
              <p className="text-gray-900">{question.topic_id}</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Actions</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate(`/admin/questions/${question.id}/edit`)}
              className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Edit size={18} />
              Edit Question
            </button>
            <button
              onClick={() =>
                navigate(`/admin/questions/${question.id}/options`)
              }
              className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Manage Options
            </button>
            <button
              onClick={() => navigate(`/admin/questions/${question.id}/delete`)}
              className="flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
            >
              <Trash2 size={18} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
