import { useNavigate } from "react-router-dom";
import { Trash2 } from "lucide-react";
import QuestionTableSkeleton from "./QuestionTableSkeleton";

export default function QuestionsTable({
  questions,
  isLoading,
  onDelete,
  isMutating,
}) {
  const navigate = useNavigate();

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
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="w-full">
        <thead className="bg-gray-100 border-b">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Title
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Type
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Difficulty
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Marks
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Negative Marks
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
              Topic ID
            </th>
            <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <QuestionTableSkeleton />
          ) : questions.length > 0 ? (
            questions.map((question) => (
              <tr
                key={question.id}
                className={`border-b hover:bg-gray-50 transition ${
                  question.id < 0 ? "opacity-60" : ""
                }`}
              >
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => navigate(`/admin/questions/${question.id}`)}
                    className="text-blue-600 hover:text-blue-800 hover:underline font-medium transition max-w-xs truncate"
                  >
                    {question.title}
                  </button>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800">
                    {getTypeLabel(question.type)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(
                      question.difficulty_level,
                    )}`}
                  >
                    {question.difficulty_level}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {question.marks}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {question.negative_marks}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {question.topic_id}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onDelete(question.id, question.title)}
                    disabled={isMutating || question.id < 0}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                No questions found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
